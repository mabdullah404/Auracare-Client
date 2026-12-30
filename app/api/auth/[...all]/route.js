import { NextResponse } from "next/server";
import { auth, ensureAuthMongoConnected } from "@/lib/auth";
import { toNextJsHandler } from "better-auth/next-js";

const handlers = toNextJsHandler(auth);

export async function GET(request) {
  try {
    await ensureAuthMongoConnected();
    return await handlers.GET(request);
  } catch (error) {
    console.error("❌ [BetterAuth GET] Error:", error);
    return NextResponse.json(
      {
        error: "AUTH_SERVER_ERROR",
        message: error?.message || "Authentication service unavailable.",
      },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    await ensureAuthMongoConnected();
    return await handlers.POST(request);
  } catch (error) {
    console.error("❌ [BetterAuth POST] Error:", error);
    return NextResponse.json(
      {
        error: "AUTH_SERVER_ERROR",
        message: error?.message || "Authentication service unavailable.",
      },
      { status: 500 }
    );
  }
}
