import { NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";

export async function GET() {
  try {
    const db = await getDb();
    const jobs = await db.collection("jobs").find({}).sort({ createdAt: -1 }).toArray();
    return NextResponse.json(jobs);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch jobs" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const db = await getDb();
    
    const newJob = {
      ...body,
      createdAt: new Date().toISOString(),
    };

    const result = await db.collection("jobs").insertOne(newJob);
    return NextResponse.json({ ...newJob, _id: result.insertedId }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to create job" }, { status: 500 });
  }
}
