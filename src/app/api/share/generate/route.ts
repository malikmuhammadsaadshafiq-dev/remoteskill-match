import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import crypto from "crypto";

const requestSchema = z.object({
  matchResults: z.record(z.any()),
  userProfile: z.record(z.any())
});

// TODO: replace with database persistence
const shareTokens: Array<{
  token: string;
  resultsData: object;
  createdAt: string;
  expiresAt: string;
  viewCount: number;
}> = [];

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const validation = requestSchema.safeParse(body);
    
    if (!validation.success) {
      return NextResponse.json(
        { error: "Invalid input: matchResults and userProfile required as objects", code: "VALIDATION_ERROR" },
        { status: 400 }
      );
    }

    const { matchResults, userProfile } = validation.data;
    
    const entropy = crypto.randomBytes(16).toString("hex");
    const timestamp = Date.now().toString();
    const token = crypto.createHash("sha256").update(entropy + timestamp).digest("hex").slice(0, 32);
    
    const createdAt = new Date().toISOString();
    const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();
    
    // TODO: replace with DB write
    shareTokens.push({
      token,
      resultsData: { matchResults, userProfile, createdAt },
      createdAt,
      expiresAt,
      viewCount: 0
    });
    
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://remoteskill.match";
    const shareUrl = `${baseUrl}/share/${token}`;
    
    return NextResponse.json({ shareUrl, token, expiresAt }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to generate share link", code: "INTERNAL_ERROR" },
      { status: 500 }
    );
  }
}