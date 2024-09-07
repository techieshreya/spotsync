import {NextRequest, NextResponse} from "next/server";
import {db} from "@/app/db/db";
import {employees} from "@/app/db/schema";
import {eq} from "drizzle-orm";

export async function POST(req: NextRequest){
    const body = await req.json();
    const maindata = await db.select().from(employees).where(eq(employees.employeeId, body.employeeId));
    if ( maindata.length === 0){
        return new NextResponse(JSON.stringify({ message: "Employee not found" }), { status: 404 });
    }else {
        return new NextResponse(JSON.stringify({
            message: "Employee found",
            body: maindata[0]
        }), { status: 200 });
    }


}

export async function GET() {
    return new NextResponse(JSON.stringify({ message: "Hello World" }), { status: 200 });
}