// import { createHash, randomUUID } from "crypto";
// import jwt, { JwtPayload, SignOptions } from "jsonwebtoken";

// export interface TokenUserPayload {
//   uid: string;
//   user_name: string;
//   email: string;
//   role: "ADMIN" | "SUPER_ADMIN";
// }

// export interface TokenPayload extends JwtPayload, TokenUserPayload {}

// function getJwtConfig() {
//   const accessSecret = process.env.JWT_ACCESS_TOKEN_SECRET;
//   const refreshSecret = process.env.JWT_REFRESH_TOKEN_SECRET;
//   const accessExpiry = process.env.ACCESS_TOKEN_EXPIRY;
//   const refreshExpiry = process.env.REFRESH_TOKEN_EXPIRY;

//   if (!accessSecret || !refreshSecret || !accessExpiry || !refreshExpiry) {
//     throw new Error("JWT environment variables are missing");
//   }

//   return {
//     accessSecret,
//     refreshSecret,
//     accessExpiry,
//     refreshExpiry,
//   };
// }

// export function parseExpiryToSeconds(expiry: string): number {
//   const trimmed = expiry.trim();
//   const match = /^(\d+)\s*([smhdw]?)$/i.exec(trimmed);

//   if (!match) {
//     throw new Error(`Invalid token expiry format: "${expiry}"`);
//   }

//   const value = Number(match[1]);
//   const unit = match[2].toLowerCase();

//   const multipliers: Record<string, number> = {
//     "": 1,
//     s: 1,
//     m: 60,
//     h: 60 * 60,
//     d: 60 * 60 * 24,
//     w: 60 * 60 * 24 * 7,
//   };

//   return value * multipliers[unit];
// }

// export function getAccessTokenMaxAgeSeconds(): number {
//   return parseExpiryToSeconds(getJwtConfig().accessExpiry);
// }

// export function getRefreshTokenMaxAgeSeconds(): number {
//   return parseExpiryToSeconds(getJwtConfig().refreshExpiry);
// }

// export function hashToken(token: string): string {
//   return createHash("sha256").update(token).digest("hex");
// }

// function buildClaims(payload: TokenUserPayload): TokenUserPayload {
//   return {
//     uid: payload.uid,
//     user_name: payload.user_name,
//     email: payload.email,
//     role: payload.role,
//   };
// }

// export const generateAccessToken = (payload: TokenUserPayload): string => {
//   const { accessSecret, accessExpiry } = getJwtConfig();

//   return jwt.sign(buildClaims(payload), accessSecret, {
//     algorithm: "HS256",
//     expiresIn: accessExpiry as SignOptions["expiresIn"],
//     jwtid: randomUUID(),
//   });
// };

// export const generateRefreshToken = (payload: TokenUserPayload): string => {
//   const { refreshSecret, refreshExpiry } = getJwtConfig();

//   return jwt.sign(buildClaims(payload), refreshSecret, {
//     algorithm: "HS256",
//     expiresIn: refreshExpiry as SignOptions["expiresIn"],
//     jwtid: randomUUID(),
//   });
// };

// export const verifyAccessToken = (token: string): TokenPayload | null => {
//   try {
//     const { accessSecret } = getJwtConfig();
//     const decoded = jwt.verify(token, accessSecret, {
//       algorithms: ["HS256"],
//     });

//     return decoded as TokenPayload;
//   } catch {
//     return null;
//   }
// };

// export const verifyRefreshToken = (token: string): TokenPayload => {
//   const { refreshSecret } = getJwtConfig();
//   const decoded = jwt.verify(token, refreshSecret, {
//     algorithms: ["HS256"],
//   });

//   return decoded as TokenPayload;
// };
