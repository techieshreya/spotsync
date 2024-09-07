import OrgPush from "@/components/ClientComponents/OrgPush";
import {db} from "@/app/db/db";
import {organizations, users} from "@/app/db/schema";
import {currentUser} from "@clerk/nextjs/server";
import {eq} from "drizzle-orm";
import {Organization} from "@/lib/types";
import OrgAddForm from "@/components/ClientComponents/OrgAdd";


export default async function Dashboard() {
    const user = await currentUser()
    const currentuserid = user?.id.toString();
    if (!currentuserid) {
        return null
    }
    const userId = await db.select().from(users).where(eq(users.userId, currentuserid))
    console.log(userId)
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
                <div className="border-2 border-dashed w-full border-black/50 flex flex-1 px-2 py-2 gap-4">
                    <OrgPush Org={orgdata}/>
                    <OrgAddForm userId={userId[0].id} />
                </div>
                </div>
            </div>
            )
            }