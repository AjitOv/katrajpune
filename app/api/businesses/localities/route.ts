import { NextResponse } from "next/server"
import { getAllApprovedBusinesses } from "@/lib/data/businesses"
import { localities } from "@/lib/seo"

export const dynamic = "force-dynamic"

export async function GET() {
  return NextResponse.json(localities(await getAllApprovedBusinesses()))
}
