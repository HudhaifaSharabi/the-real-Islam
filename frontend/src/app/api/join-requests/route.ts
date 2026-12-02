import { NextResponse } from "next/server";
import { z } from "zod";
import { submitGroupJoinRequest } from "@/lib/frappe";

const requestSchema = z.object({
  displayName: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(180),
  topic: z.string().trim().min(2).max(160),
  question: z.string().trim().max(600).optional(),
});

/**
 * Next.js BFF Route Handler:
 * Validates the visitor's private group access request and forwards it
 * securely to the Frappe Backend (`Group Join Request` DocType).
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = requestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Please check your submitted details and try again.",
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const result = await submitGroupJoinRequest(parsed.data);

    return NextResponse.json(
      {
        ok: true,
        mode: result.status,
        referenceId: result.referenceId,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[join-requests] Submission failed:", error);
    return NextResponse.json(
      { error: "Unable to process your request right now. Please try again." },
      { status: 500 }
    );
  }
}
