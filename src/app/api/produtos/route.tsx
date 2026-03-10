import { NextResponse } from "next/server";
import { produtos } from "./data";

export async function GET() {
  return NextResponse.json(produtos);
}
