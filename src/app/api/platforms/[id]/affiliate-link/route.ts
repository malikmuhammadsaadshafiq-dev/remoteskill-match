import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const QuerySchema = z.object({
  userId: z.string().optional(),
});

// TODO: Replace with real database call
const platforms = [
  { id: "upwork-001", name: "Upwork", url: "https://www.upwork.com/signup", difficulty: "Experience Required", category: "Freelance", affiliateCode: "ref=remote_skill_match" },
  { id: "fiverr-001", name: "Fiverr", url: "https://www.fiverr.com/join", difficulty: "Easy Start", category: "Freelance", affiliateCode: "referral=rsm2024" },
  { id: "turing-001", name: "Turing", url: "https://turing.com/apply", difficulty: "Experience Required", category: "Remote Dev", affiliateCode: "utm_source=rsm" },
  { id: "wework-001", name: "We Work Remotely", url: "https://weworkremotely.com", difficulty: "Easy Start", category: "Job Board", affiliateCode: "via=rsm" },
];

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const platformId = params.id;
    if (!platformId || typeof platformId !== "string") {
      return NextResponse.json({ error: "Platform ID is required", code: "MISSING_PLATFORM_ID" }, { status: 400 });
    }

    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId") || undefined;
    
    const validation = QuerySchema.safeParse({ userId });
    if (!validation.success) {
      return NextResponse.json({ error: "Invalid userId format", code: "VALIDATION_ERROR" }, { status: 400 });
    }

    const platform = platforms.find(p => p.id === platformId);
    if (!platform) {
      return NextResponse.json({ error: "Platform not found", code: "PLATFORM_NOT_FOUND" }, { status: 404 });
    }

    const timestamp = Date.now();
    const entropy = Math.random().toString(36).substring(2, 8);
    const trackingId = `${platformId.slice(0, 4)}_${validation.data.userId?.slice(0, 6) || "anon"}_${timestamp.toString(36)}_${entropy}`;
    
    const separator = platform.url.includes("?") ? "&" : "?";
    const encodedAffiliate = encodeURIComponent(platform.affiliateCode);
    const redirectUrl = `${platform.url}${separator}${encodedAffiliate}&_track=${trackingId}`;

    return NextResponse.json({ redirectUrl, trackingId });
  } catch (error) {
    return NextResponse.json({ error: "Internal server error", code: "INTERNAL_ERROR" }, { status: 500 });
  }
}