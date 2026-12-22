"use strict";
// import { NextRequest, NextResponse } from "next/server";
// import { PrismaService as prisma } from "../../modules/prisma/prisma.service";
// import { ACCESS_COOKIE_NAME } from "./session";
// import { TokenPayload, verifyAccessToken } from "./token";
// export interface AuthenticatedUser extends TokenPayload {
//   id: number;
// }
// type RouteContext = { params: Promise<Record<string, string>> };
// type HandlerFunction = (
//   req: NextRequest,
//   context: RouteContext,
//   user?: AuthenticatedUser,
// ) => Promise<NextResponse>;
// interface HandlerOptions {
//   requireAuth?: boolean;
// }
// export function createApiHandler(
//   handler: HandlerFunction,
//   options: HandlerOptions = {},
// ) {
//   return async (req: NextRequest, context: RouteContext) => {
//     try {
//       let authenticatedUser: AuthenticatedUser | undefined;
//       // 1. Centralized Auth Check (supports Bearer header and HttpOnly cookie)
//       if (options.requireAuth) {
//         const authHeader = req.headers.get("authorization");
//         const bearerToken = authHeader?.startsWith("Bearer ")
//           ? authHeader.slice(7).trim()
//           : null;
//         const cookieToken = req.cookies.get(ACCESS_COOKIE_NAME)?.value;
//         const token = bearerToken || cookieToken;
//         if (!token) {
//           return NextResponse.json(
//             { success: false, message: "Unauthorized: Missing token" },
//             { status: 401 },
//           );
//         }
//         const decoded = verifyAccessToken(token);
//         if (!decoded) {
//           return NextResponse.json(
//             { success: false, message: "Invalid or expired token" },
//             { status: 401 },
//           );
//         }
//         const admin = await prisma.admin.findUnique({
//           where: { uid: decoded.uid },
//           select: { id: true, status: true, deleted_at: true, type: true },
//         });
//         if (!admin || admin.deleted_at !== null || admin.status !== "ACTIVE") {
//           return NextResponse.json(
//             { success: false, message: "Unauthorized: Account inactive" },
//             { status: 401 },
//           );
//         }
//         authenticatedUser = {
//           ...decoded,
//           id: admin.id,
//           role: admin.type,
//         };
//       }
//       // 2. Execute the actual route logic
//       return await handler(req, context, authenticatedUser);
//     } catch (error: unknown) {
//       // 3. Centralized Error Handling
//       if (
//         error instanceof Error &&
//         (error.name === "JsonWebTokenError" || error.name === "TokenExpiredError")
//       ) {
//         return NextResponse.json(
//           { success: false, message: "Invalid or expired token" },
//           { status: 401 },
//         );
//       }
//       if (error instanceof SyntaxError) {
//         return NextResponse.json(
//           { success: false, message: "Invalid JSON payload" },
//           { status: 400 },
//         );
//       }
//       console.error("API Error:", error);
//       const message =
//         error instanceof Error ? error.message : "Internal Server Error";
//       return NextResponse.json(
//         { success: false, message },
//         { status: 500 },
//       );
//     }
//   };
// }
