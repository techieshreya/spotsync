import {Card} from "@/components/ui/card"
import {MapComponent} from "@/components/map/map";
import Image from "next/image";
import {ScrollArea} from "@/components/ui/scroll-area";
import {db} from "@/app/db/db";
import {employees, organizations, regionalCampuses, users} from "@/app/db/schema";
import {eq} from "drizzle-orm";
import {MapProvider} from "@/components/map/map-provider";
import Link from "next/link";
import {currentUser} from "@clerk/nextjs/server";
import EmpAddForm from "@/components/ClientComponents/EmployeeAdd";

type ClusterParam = {
    orgID: string
    rglID: string
}
export default async function RegionalCampusInfo({params}: { params: ClusterParam }) {
    const user = await currentUser()
    const currentUserId = user?.id.toString()
    if (!currentUserId) {
        throw new Error("User not found")
    }
    const userId = await db.select().from(users).where(eq(users.userId, currentUserId))
    const employeess = await db.select().from(employees).where(eq(employees.regionalCampusId, Number(params.rglID)))
    const regionInfo = await db.select().from(regionalCampuses).where(eq(regionalCampuses.id, Number(params.rglID)))
    const verify = await db.select().from(organizations).where(eq(organizations.id, regionInfo[0].organizationId))
    if (verify[0].userId !== userId[0].id) {
        throw new Error("User not authorized")
    }
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4 md:p-6">
            <div className="flex flex-col gap-6">
                <div className="grid gap-4">
                    <h2 className="text-2xl font-bold">{regionInfo[0].name}</h2>
                </div>
                <div className="h-[400px] w-full rounded-lg overflow-hidden">
                    <MapProvider>
                        <MapComponent
                            polygonCoords={regionInfo[0].cordinates as { lat: number; lng: number; }[]} height="30rem"/>
                    </MapProvider>
                </div>
            </div>
            <div className="flex flex-col gap-6">
                <div className="grid gap-4">
                    <div className="flex flex-row justify-between">
                        <h2 className="text-2xl font-bold">Our Team</h2>
                        <EmpAddForm regionalData={Number(params.rglID)}/>
                    </div>

                    <div className="grid gap-4">
                        <ScrollArea className="h-[500px] w-full rounded-md border p-4">
                            {employeess.map((data, index) => (

                                <Link href={
                                    `/dashboard/${params.orgID}/${params.rglID}/${data.id}`
                                } key={index}>
                                    <Card className="flex items-center gap-4 px-4 py-2 mb-4" key={index}>
                                        <Image
                                            src="/placeholder.svg"
                                            alt="Employee Avatar"
                                            width={32}
                                            height={32}
                                            className="rounded-full"
                                            style={{aspectRatio: "32/32", objectFit: "cover"}}
                                        />
                                        <div className="flex-1">
                                            <h3 className="text-lg font-semibold">{data.name}</h3>
                                            <p className="text-muted-foreground">Software Engineer</p>
                                        </div>
                                    </Card>
                                </Link>
                            ))}
                        </ScrollArea>
                    </div>
                </div>
            </div>
        </div>
    )
}