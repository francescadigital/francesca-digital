import { shareImage } from "@/lib/seo/brand-image";

// Use an ordinary route so Next doesn't generate social URLs from a local origin.
export const dynamic = "force-static";

export async function GET() {
  return shareImage();
}
