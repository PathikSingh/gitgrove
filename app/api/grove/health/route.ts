import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    ok: true,
    service: "gitgrove",
    timestamp: new Date().toISOString(),
  });
}
