
import { z } from "zod";

export const Organization = z.object({
    name: z.string(),
    userId: z.number()
})
const coordinateSchema = z.object({
    lat: z.number(),
    lng: z.number(),
});
export const regionalData = z.object({
    name: z.string(),
    orgId: z.number(),
    cordinates: z.array(coordinateSchema),

})

export const EmployeeData = z.object({
    name: z.string(),
    employeeId: z.string(),
    regionalCampusId: z.number(),
    employeeSecret: z.string(),

})