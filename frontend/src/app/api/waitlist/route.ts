import { NextResponse } from "next/server";
import { z } from "zod";
import { submitWaitlistEntry } from "@/lib/frappe";

const waitlistSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address.").max(180),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = waitlistSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const result = await submitWaitlistEntry(parsed.data);

    return NextResponse.json(
      { ok: true, mode: result.status },
      { status: 201 }
    );
  } catch (error) {
    console.error("[waitlist] Subscription failed:", error);
    return NextResponse.json(
      { error: "We could not save your email right now. Please try again." },
      { status: 500 }
    );
  }
}
