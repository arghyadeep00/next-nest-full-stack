// import { randomUUID } from "crypto";
// import { NextRequest, NextResponse } from "next/server";
// import { PrismaService as prisma } from "../../modules/prisma/prisma.service";

// import {
//   TokenUserPayload,
//   generateAccessToken,
//   generateRefreshToken,
//   getAccessTokenMaxAgeSeconds,
//   getRefreshTokenMaxAgeSeconds,
//   hashToken,
//   verifyAccessToken,
//   verifyRefreshToken,
// } from "./token";

// export const ACCESS_COOKIE_NAME = "access_token";
// export const REFRESH_COOKIE_NAME = "refresh_token";

// const ROTATION_GRACE_MS = 5000;

// export interface SessionTokensResult {
//   accessToken: string;
//   refreshToken: string;
//   user: TokenUserPayload;
//   familyUid: string;
//   sessionId?: number;
// }

// interface CachedRotation {
//   result: SessionTokensResult;
//   expiresAt: number;
// }

// const inFlightRefreshes = new Map<string, Promise<SessionTokensResult>>();
// const recentRotations = new Map<string, CachedRotation>();

// function pruneRecentRotations(now = Date.now()) {
//   for (const [key, entry] of recentRotations.entries()) {
//     if (entry.expiresAt <= now) {
//       recentRotations.delete(key);
//     }
//   }
// }

// function clearCachedFamily(familyUid: string) {
//   for (const [key, entry] of recentRotations.entries()) {
//     if (entry.result.familyUid === familyUid) {
//       recentRotations.delete(key);
//     }
//   }
// }

// export function setAuthCookies(
//   response: NextResponse,
//   accessToken: string,
//   refreshToken: string,
// ) {
//   const isProduction = process.env.NODE_ENV === "production";

//   response.cookies.set(ACCESS_COOKIE_NAME, accessToken, {
//     httpOnly: true,
//     secure: isProduction,
//     sameSite: "lax",
//     path: "/",
//     maxAge: getAccessTokenMaxAgeSeconds(),
//   });

//   response.cookies.set(REFRESH_COOKIE_NAME, refreshToken, {
//     httpOnly: true,
//     secure: isProduction,
//     sameSite: "lax",
//     path: "/",
//     maxAge: getRefreshTokenMaxAgeSeconds(),
//   });
// }

// export async function getAuthenticatedPlatformAdmin(request: NextRequest) {
//   try {
//     const token = request.cookies.get(ACCESS_COOKIE_NAME)?.value;

//     if (!token) {
//       return null;
//     }

//     const decoded = verifyAccessToken(token);

//     if (!decoded || !decoded.uid) {
//       return null;
//     }

//     const admin = await prisma.admin.findUnique({
//       where: {
//         uid: decoded.uid,
//       },
//     });

//     if (!admin) {
//       return null;
//     }

//     return admin;
//   } catch (error) {
//     console.error("Admin authentication error:", error);
//     return null;
//   }
// }

// export function clearAuthCookies(response: NextResponse) {
//   response.cookies.delete({ name: ACCESS_COOKIE_NAME, path: "/" });
//   response.cookies.delete({ name: REFRESH_COOKIE_NAME, path: "/" });
// }

// export async function createAdminSession(admin: {
//   id: number;
//   uid: string;
//   name: string;
//   email: string;
//   type: "ADMIN" | "SUPER_ADMIN";
// }): Promise<SessionTokensResult> {
//   const user: TokenUserPayload = {
//     uid: admin.uid,
//     user_name: admin.name,
//     email: admin.email,
//     role: admin.type,
//   };

//   const accessToken = generateAccessToken(user);
//   const refreshToken = generateRefreshToken(user);
//   const familyUid = randomUUID();
//   const expiresAt = new Date(
//     Date.now() + getRefreshTokenMaxAgeSeconds() * 1000,
//   );

//   const session = await prisma.admin_session.create({
//     data: {
//       uid: randomUUID(),
//       platform_admin_id: admin.id,
//       refresh_token_hash: hashToken(refreshToken),
//       family_uid: familyUid,
//       expires_at: expiresAt,
//       created_by: admin.id,
//       created_by_admin_type: admin.type,
//     },
//   });

//   return { accessToken, refreshToken, user, familyUid, sessionId: session.id };
// }

// async function performRefreshRotation(
//   refreshToken: string,
//   tokenHash: string,
// ): Promise<SessionTokensResult> {
//   verifyRefreshToken(refreshToken);

//   const existingSession = await prisma.admin_session.findFirst({
//     where: { refresh_token_hash: tokenHash },
//     include: { platform_admin: true },
//   });

//   if (!existingSession) {
//     throw new Error("Session not found");
//   }

//   if (existingSession.revoked_at !== null) {
//     await prisma.admin_session.updateMany({
//       where: {
//         family_uid: existingSession.family_uid,
//         revoked_at: null,
//       },
//       data: { revoked_at: new Date() },
//     });
//     clearCachedFamily(existingSession.family_uid);
//     throw new Error("Refresh token reuse detected");
//   }

//   if (existingSession.expires_at <= new Date()) {
//     throw new Error("Session expired");
//   }

//   const admin = existingSession.platform_admin;
//   if (!admin || admin.deleted_at !== null || admin.status !== "ACTIVE") {
//     await prisma.admin_session.updateMany({
//       where: {
//         family_uid: existingSession.family_uid,
//         revoked_at: null,
//       },
//       data: { revoked_at: new Date() },
//     });
//     throw new Error("Admin account is inactive");
//   }

//   const user: TokenUserPayload = {
//     uid: admin.uid,
//     user_name: admin.name,
//     email: admin.email,
//     role: admin.type,
//   };

//   const newAccessToken = generateAccessToken(user);
//   const newRefreshToken = generateRefreshToken(user);
//   const newRefreshHash = hashToken(newRefreshToken);
//   const newExpiresAt = new Date(
//     Date.now() + getRefreshTokenMaxAgeSeconds() * 1000,
//   );

//   await prisma.$transaction(async (tx) => {
//     const newSession = await tx.admin_session.create({
//       data: {
//         uid: randomUUID(),
//         platform_admin_id: existingSession.platform_admin_id,
//         refresh_token_hash: newRefreshHash,
//         family_uid: existingSession.family_uid,
//         expires_at: newExpiresAt,
//         created_by: existingSession.platform_admin_id,
//         created_by_user_type: admin.type,
//       },
//     });

//     const revoked = await tx.admin_session.updateMany({
//       where: {
//         id: existingSession.id,
//         revoked_at: null,
//       },
//       data: {
//         revoked_at: new Date(),
//         replaced_by_session_id: newSession.id,
//       },
//     });

//     if (revoked.count !== 1) {
//       throw new Error("Refresh token already used");
//     }
//   });

//   const result: SessionTokensResult = {
//     accessToken: newAccessToken,
//     refreshToken: newRefreshToken,
//     user,
//     familyUid: existingSession.family_uid,
//   };

//   recentRotations.set(tokenHash, {
//     result,
//     expiresAt: Date.now() + ROTATION_GRACE_MS,
//   });

//   return result;
// }

// export async function rotateRefreshSession(
//   refreshToken: string,
// ): Promise<SessionTokensResult> {
//   const now = Date.now();
//   pruneRecentRotations(now);

//   const tokenHash = hashToken(refreshToken);

//   const cached = recentRotations.get(tokenHash);
//   if (cached && cached.expiresAt > now) {
//     return cached.result;
//   }

//   const pending = inFlightRefreshes.get(tokenHash);
//   if (pending) {
//     return pending;
//   }

//   const rotationPromise = performRefreshRotation(
//     refreshToken,
//     tokenHash,
//   ).finally(() => {
//     inFlightRefreshes.delete(tokenHash);
//   });

//   inFlightRefreshes.set(tokenHash, rotationPromise);
//   return rotationPromise;
// }

// export async function revokeSessionByRefreshToken(refreshToken: string) {
//   const tokenHash = hashToken(refreshToken);
//   recentRotations.delete(tokenHash);

//   const session = await prisma.admin_session.findFirst({
//     where: { refresh_token_hash: tokenHash },
//     select: { family_uid: true },
//   });

//   if (session) {
//     clearCachedFamily(session.family_uid);
//   }

//   await prisma.admin_session.updateMany({
//     where: {
//       refresh_token_hash: tokenHash,
//       revoked_at: null,
//     },
//     data: {
//       revoked_at: new Date(),
//     },
//   });
// }
