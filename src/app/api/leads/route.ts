import { NextResponse } from "next/server";
import { saveLead, validateLeadInput } from "@/lib/leads";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { data, error } = validateLeadInput(body);

    if (error || !data) {
      return NextResponse.json({ error: error ?? "Invalid input." }, { status: 400 });
    }

    const lead = await saveLead(data);

    return NextResponse.json({
      ok: true,
      id: lead.id,
      message:
        "Thank you. Your property details were received and will be reviewed. This submission is not binding.",
    });
  } catch {
    return NextResponse.json(
      { error: "Something went wrong while saving your submission. Please try again." },
      { status: 500 },
    );
  }
}
