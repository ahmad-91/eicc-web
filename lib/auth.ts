import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { createHash, timingSafeEqual } from "crypto";
import { NextRequest } from "next/server";
import { prisma } from "./db";

function getJwtSecret() {
  const secret = process.env.JWT_SECRET;
  if (secret && secret.length >= 16) return secret;
  if (process.env.NODE_ENV === "production") {
    throw new Error("JWT_SECRET must be set to a strong value in production");
  }
  return "dev-jwt-secret-change-me";
}

const TOKEN_TTL = "7d";
const RESET_TOKEN_TTL_MS = 60 * 60 * 1000; // 1 hour

export type AuthUser = {
  id: number;
  name: string;
  email: string;
  avatar: string | null;
  isAdmin: boolean;
  status: string;
  recoveryEmail: string | null;
};

export function signToken(user: { id: number; email: string; isAdmin: boolean }) {
  return jwt.sign(
    { sub: user.id, email: user.email, isAdmin: user.isAdmin },
    getJwtSecret(),
    { expiresIn: TOKEN_TTL }
  );
}

export function verifyToken(token: string): { sub: number; email: string; isAdmin: boolean } | null {
  try {
    const payload = jwt.verify(token, getJwtSecret()) as unknown as {
      sub: number | string;
      email: string;
      isAdmin: boolean;
    };
    return {
      sub: Number(payload.sub),
      email: payload.email,
      isAdmin: Boolean(payload.isAdmin),
    };
  } catch {
    return null;
  }
}

export async function hashPassword(password: string) {
  return bcrypt.hash(password, 12);
}

export async function comparePassword(password: string, hash: string) {
  return bcrypt.compare(password, hash);
}

export function hashResetToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

export function resetTokensMatch(storedHash: string, rawToken: string) {
  const hashed = hashResetToken(rawToken);
  try {
    const a = Buffer.from(storedHash, "hex");
    const b = Buffer.from(hashed, "hex");
    if (a.length !== b.length) return false;
    return timingSafeEqual(a, b);
  } catch {
    return storedHash === hashed;
  }
}

export function isResetTokenExpired(createdAt: Date | null | undefined) {
  if (!createdAt) return true;
  return Date.now() - new Date(createdAt).getTime() > RESET_TOKEN_TTL_MS;
}

export async function requireAdmin(req: NextRequest): Promise<AuthUser | Response> {
  const header = req.headers.get("authorization") || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  if (!token) {
    return Response.json({ message: "غير مصرح" }, { status: 401 });
  }

  const payload = verifyToken(token);
  if (!payload?.sub) {
    return Response.json({ message: "جلسة غير صالحة" }, { status: 401 });
  }

  const user = await prisma.user.findUnique({ where: { id: Number(payload.sub) } });
  if (!user) {
    return Response.json({ message: "المستخدم غير موجود" }, { status: 401 });
  }
  if (!user.isAdmin) {
    return Response.json(
      { message: "غير مصرح لك بالدخول — هذه الصفحة للمدراء فقط" },
      { status: 403 }
    );
  }
  if (user.status === "inactive") {
    return Response.json({ message: "حسابك موقوف — تواصل مع المدير" }, { status: 403 });
  }

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    avatar: user.avatar,
    isAdmin: user.isAdmin,
    status: user.status,
    recoveryEmail: user.recoveryEmail,
  };
}

export function isAuthUser(value: AuthUser | Response): value is AuthUser {
  return !(value instanceof Response);
}
