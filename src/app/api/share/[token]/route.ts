import { NextRequest, NextResponse } from "next/server";

interface ShareToken {
  token: string;
  resultsData: object;
  createdAt: string;
  expiresAt: string;
  viewCount: number;
}

// TODO: Replace with actual database query
const mockShareTokens: ShareToken[] = [
  {
    token: "abc123xyz",
    resultsData: { matches: [{ jobCategoryId: "virt-assistant-001", matchScore: 95, rank: 1, jobTitle: "Virtual Assistant" }], assessmentId: "assess-001" },
    createdAt: "2024-01-15T10:00:00Z",
    expiresAt: "2025-12-31T23:59:59Z",
    viewCount: 42
  },
  {
    token: "demo-456",
    resultsData: { matches: [{ jobCategoryId: "content-writer-002", matchScore: 88, rank: 1, jobTitle: "Content Writer" }], skillGaps: ["SEO Advanced"] },
    createdAt: "2024-02-01T14:30:00Z",
    expiresAt: "2025-06-30T23:59:59Z",
    viewCount: 15
  },
  {
    token: "share-789",
    resultsData: { matches: [{ jobCategoryId: "customer-support-003", matchScore: 92, rank: 1, jobTitle: "Remote Customer Support" }], platforms: ["Upwork", "Fiverr"] },
    createdAt: "2024-03-10T09:15:00Z",
    expiresAt: "2024-12-31T23:59:59Z",
    viewCount: 3
  }
];

export async function GET(
  request: NextRequest,
  { params }: { params: { token: string } }
) {
  const { token } = params;
  
  if (!token || typeof token !== "string" || token.length < 3) {
    return NextResponse.json({ error: "Invalid or missing token", code: "VALIDATION_ERROR" }, { status: 400 });
  }

  const record = mockShareTokens.find(t => t.token === token);
  
  if (!record) {
    return NextResponse.json({ error: "Share link not found", code: "NOT_FOUND" }, { status: 404 });
  }

  if (new Date() > new Date(record.expiresAt)) {
    return NextResponse.json({ error: "Share link has expired", code: "EXPIRED" }, { status: 410 });
  }

  record.viewCount++;
  // TODO: Persist view count increment to database

  return NextResponse.json({
    results: record.resultsData,
    createdAt: record.createdAt
  });
}