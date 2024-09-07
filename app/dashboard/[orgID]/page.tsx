import { Users, BarChart, Calendar, Settings, Mail, PlusCircle } from 'lucide-react'
import { MapProvider } from "@/components/map/map-provider"
import { MapComponent } from "@/components/map/map"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Button } from "@/components/ui/button"
import Link from "next/link";
import {db} from "@/app/db/db";
import {regionalCampuses} from "@/app/db/schema";
import {eq} from "drizzle-orm";
import {getEmployeeAttendance} from "@/lib/Calculations";

type OrganizationPageProps = {
    orgID: string
}

export default async function OrganizationPage({params}: { params: OrganizationPageProps }) {
    const boxContents = await db.select().from(regionalCampuses).where(eq(regionalCampuses.organizationId, Number(params.orgID)))
    const employeeId = 1; // Replace with the actual employee ID
    const attendanceData = await getEmployeeAttendance(employeeId);
    console.log(attendanceData)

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
            <div className="bg-white absolute top-0 left-0">
                <h1>Employee Attendance</h1>
                {attendanceData.length === 0 ? (
                    <p>No attendance data available.</p>
                ) : (
                    <ul>
                        {attendanceData.map((entry, index) => (
                            <li key={index}>
                                <strong>Date:</strong> {entry.date} <br/>
                                <strong>First Entry:</strong> {entry.firstEntry} <br/>
                                <strong>Last Entry:</strong> {entry.lastEntry}
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </>
    )
}