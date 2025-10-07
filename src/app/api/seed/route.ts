import db from "../../../db";
import { advocates } from "../../../db/schema";
import { advocateData } from "../../../db/seed/advocates";
import { NextResponse } from "next/server";

export async function POST() {
  try {
    if (process.env.NODE_ENV === "production") {
      return NextResponse.json({ error: "Forbidden in production" }, { status: 403 });
    }

    const values = advocateData.map((a) => ({
      ...a,
      phoneNumber: String(a.phoneNumber),
    }));

    const inserted = await db
      .insert(advocates)
      .values(values)
      .onConflictDoNothing({ target: advocates.id })
      .returning();

    return NextResponse.json({ insertedCount: inserted.length }, { status: 201 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Seeding failed" }, { status: 500 });
  }
}
