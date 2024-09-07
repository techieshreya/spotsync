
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