import { type Request } from "express";

  /** Extract Clerk user ID from a Bearer JWT without external deps */
  export function getClerkId(req: Request): string | null {
    const auth = req.headers.authorization;
    if (!auth?.startsWith("Bearer ")) return null;
    try {
      const parts = auth.slice(7).split(".");
      if (parts.length < 2) return null;
      const payload = JSON.parse(Buffer.from(parts[1], "base64url").toString("utf8"));
      return payload.sub || payload.user_id || null;
    } catch {
      return null;
    }
  }
  