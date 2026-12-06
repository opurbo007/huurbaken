import { createHmac } from "node:crypto";

export function getClientIp(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const forwardedIp = forwardedFor?.split(",", 1)[0]?.trim();
  const realIp = request.headers.get("x-real-ip")?.trim();

  return forwardedIp || realIp || "unknown";
}

export function hashIpAddress(ipAddress: string, salt: string): string {
  return createHmac("sha256", salt).update(ipAddress).digest("hex");
}
