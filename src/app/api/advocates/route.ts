import db from "../../../db";
import { advocates } from "../../../db/schema";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const data = await db.select().from(advocates);
    return NextResponse.json({ data }, { status: 200 });
  } catch (error) {
    console.error("Error fetching advocates:", error);
    return NextResponse.json(
      { error: "Failed to load advocates" },
      { status: 500 }
    );
  }
}
