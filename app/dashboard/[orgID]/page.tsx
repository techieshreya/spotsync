import { Users, BarChart, Calendar, Settings, Mail, PlusCircle } from 'lucide-react'
import { MapProvider } from "@/components/map/map-provider"
import { MapComponent } from "@/components/map/map"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Button } from "@/components/ui/button"
import Link from "next/link";
import {db} from "@/app/db/db";
import {organizations, regionalCampuses, users} from "@/app/db/schema";
import {eq} from "drizzle-orm";
import {getEmployeeAttendance} from "@/lib/Calculations";
import {currentUser} from "@clerk/nextjs/server";

type OrganizationPageProps = {
    orgID: string
}

export default async function OrganizationPage({params}: { params: OrganizationPageProps }) {
    const user = await currentUser();
    const currentUserId = user?.id.toString();

    if (!currentUserId) {
        throw new Error("User not found");
    }

    // Fetch user and organization data
    const verify = await db.select().from(users).where(eq(users.userId, currentUserId));
    if (verify.length === 0) {
        throw new Error("User not found in database");
    }
    console.log( "param",Number(params.orgID))
    const orgdata = await db.select().from(organizations).where(eq(organizations.id, Number(params.orgID)));
    if (orgdata.length === 0) {
        throw new Error("Organization not found");
    }

    // Ensure that the user is authorized
    if (orgdata[0].userId !== verify[0].id) {
        throw new Error("User not authorized");
    }

    // Fetch regional campuses data
    const boxContents = await db.select().from(regionalCampuses).where(eq(regionalCampuses.organizationId, Number(params.orgID)));

    if (orgdata[0].userId !== verify[0].id) {
        throw new Error("User not authorized")
    }

    return (
        <>
            <div className="flex-1 container mx-auto bg-background">
                <div className="mb-6 flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-foreground">Organization: {params.orgID}</h1>
                    <Link href={`/dashboard/${params.orgID}/add`}>

                        <Button className="flex items-center gap-2">
                            <PlusCircle className="w-4 h-4"/>
                            Add New
                        </Button>
                    </Link>
                </div>
                <ScrollArea className="h-[calc(100vh-11 rem)] w-full rounded-lg border bg-background shadow-sm">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
                        {boxContents.map((box, index) => (
                            <Link href={`/dashboard/${params.orgID}/${box.id}`} key={index}>
                                <div key={index}
                                     className="bg-background border rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow">
                                    <div className="flex items-center justify-between mb-3">
                                        <h2 className="font-bold text-lg text-foreground capitalize">{box.name}</h2>
                                        <Users className="w-5 h-5 text-foreground"/>
                                    </div>
                                    <p className="text-foreground mb-4">Regional Campus</p>
                                    <div className="h-32 w-full rounded-md overflow-hidden">

                                        <MapProvider>
                                            <MapComponent
                                                polygonCoords={box.cordinates as { lat: number; lng: number; }[]}
                                                height="8rem"/>
                                        </MapProvider>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </ScrollArea>
            </div>
        </>
    )
}