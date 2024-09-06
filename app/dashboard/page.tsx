import OrgPush from "@/components/ClientComponents/OrgPush";
import {db} from "@/app/db/db";
import {organizations, users} from "@/app/db/schema";
import {currentUser} from "@clerk/nextjs/server";
import {eq} from "drizzle-orm";
import {Organization} from "@/lib/types";


export default async function Dashboard() {
    const user = await currentUser()
    const currentuserid = user?.id.toString();
    if (!currentuserid) {
        return null
    }
    const userId = await db.select().from(users).where(eq(users.userId, currentuserid))
    const orgdata : Organization[] = await db.select().from(organizations).where(eq(organizations.userId, userId[0].id))
    return (
        <div
            className="flex flex-1 items-center justify-center rounded-lg border border-dashed shadow-sm"
            x-chunk="dashboard-02-chunk-1"
        >
            <div className="flex flex-col items-center gap-1 text-center">
                <h3 className="text-2xl font-bold tracking-tight">
                    Please Select A Organization
                </h3>
                <p className="text-sm text-muted-foreground">
                    Start By Selecting A Organization
                </p>
                <OrgPush Org={orgdata}/>
            </div>
        </div>
    )
}