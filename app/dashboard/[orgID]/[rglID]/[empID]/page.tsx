import { format } from 'date-fns'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { CalendarIcon, ClockIcon, TrophyIcon } from 'lucide-react'
import {getEmployeeAttendance} from "@/lib/Calculations";
import {db} from "@/app/db/db";
import {employees, organizations, regionalCampuses, users} from "@/app/db/schema";
import {eq} from "drizzle-orm";
import {currentUser} from "@clerk/nextjs/server";
import {Badge} from "@/components/ui/badge";

type AttendanceRecord = {
    date: string
    firstEntry: string
    lastEntry: string
    duration: string
}

const mockUser = {
    name: "Jane Doe",
    avatarUrl: "/placeholder.svg?height=80&width=80",
    score: 850
}

type params = {
    empID: number
}

export default async function UserPage({params}: { params: params }) {
    const user = await currentUser()
    const currentUserId = user?.id.toString()
    if (!currentUserId) {
        throw new Error("User not found")
    }
    const userId = await db.select().from(users).where(eq(users.userId, currentUserId))
    const verify = await db.select().from(employees).where(eq(employees.id, params.empID))
    const verify2 = await db.select().from(regionalCampuses).where(eq(regionalCampuses.id, verify[0].regionalCampusId))
    const verify3 = await db.select().from(organizations).where(eq(organizations.id, verify2[0].organizationId))
    const userdata  = await db.select().from(employees).where(eq(employees.id, params.empID))
    const mockAttendance = await getEmployeeAttendance(params.empID)
    if (verify3[0].userId !== userId[0].id) {
        throw new Error("User not authorized")
    }
    return (
        <div className="container mx-auto p-4 space-y-6">
            <Card>
                <CardHeader className="flex flex-row items-center space-x-4 pb-2">
                    <Avatar className="h-20 w-20">
                        <AvatarImage src={mockUser.avatarUrl} alt={mockUser.name}/>
                        <AvatarFallback>{mockUser.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                        <CardTitle className="text-2xl font-bold">{userdata[0].name}</CardTitle>
                        <p className="text-sm text-muted-foreground">User Profile</p>
                    </div>
                    <div>
                        <Badge>
                            {mockAttendance[1].isActive ? "Active" : "Inactive"}
                        </Badge>
                    </div>
                </CardHeader>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="text-xl font-semibold">Attendance Records</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Date</TableHead>
                                <TableHead>First Entry</TableHead>
                                <TableHead>Last Entry</TableHead>
                                <TableHead>Duration</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {mockAttendance.map((record) => (
                                <TableRow key={record.date}>
                                    <TableCell>
                                        <div className="flex items-center">
                                            <CalendarIcon className="mr-2 h-4 w-4 text-muted-foreground"/>
                                            {format(new Date(record.date), 'MMM dd, yyyy')}
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center">
                                            <ClockIcon className="mr-2 h-4 w-4 text-muted-foreground"/>
                                            {record.firstEntry}
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center">
                                            <ClockIcon className="mr-2 h-4 w-4 text-muted-foreground"/>
                                            {record.lastEntry}
                                        </div>
                                    </TableCell>
                                    <TableCell>{record.duration}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    )
}