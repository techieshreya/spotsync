// app/api/check-inside-polygon/route.ts

import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/app/db/db'; // Adjust based on your DB config
import {regionalCampuses, employeeLocations, employees} from '@/app/db/schema'; // Adjust to match your Drizzle ORM schema
import { eq } from 'drizzle-orm';

// Utility function to check if a point is inside a polygon (Ray-casting algorithm)
function isPointInPolygon(point: { lat: number; lng: number }, polygonCoords: { lat: number; lng: number }[]): boolean {
    let isInside = false;
    const { lat, lng } = point;

    for (let i = 0, j = polygonCoords.length - 1; i < polygonCoords.length; j = i++) {
        const xi = polygonCoords[i].lat, yi = polygonCoords[i].lng;
        const xj = polygonCoords[j].lat, yj = polygonCoords[j].lng;

        const intersect = ((yi > lng) !== (yj > lng)) && (lat < (xj - xi) * (lng - yi) / (yj - yi) + xi);
        if (intersect) isInside = !isInside;
    }

    return isInside;
}

// Export a POST handler
export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { point, regionalId, employeeId, timestamp } = body;

        if (!point || !employeeId || !timestamp) {
            return NextResponse.json({ message: 'Missing required fields' }, { status: 400 });
        }
        const read = await db.select().from(employees).where(eq(employees.employeeId, employeeId))
        // Fetch the polygon coordinates based on the regionalId from the database
        const polygonData = await db.select({
            coordinates: regionalCampuses.cordinates,
        })
            .from(regionalCampuses)
            .where(eq(regionalCampuses.id, read[0].regionalCampusId));

        if (!polygonData || polygonData.length === 0) {
            return NextResponse.json({ message: 'Polygon not found for this regionalId' }, { status: 404 });
        }

        const polygonCoords = polygonData[0].coordinates; // Assuming coordinates is an array of lat/lng pairs

        // Check if the point is inside the polygon using the Ray-casting algorithm
        const isInside = isPointInPolygon(point, polygonCoords as { lat: number; lng: number }[]);


        // Insert the data into employee_locations table with the result (status) and the timestamp
        await db.insert(employeeLocations).values({
            employeeId: read[0].id,
            location: point, // Save the point as the location
            timestamp: timestamp, // Use the timestamp provided by the user
            status: isInside // Save the result of the check as the status
        });

        return NextResponse.json({ isInside });
    } catch (error) {
        console.error('Error fetching polygon or saving employee location:', error);
        return NextResponse.json({ message: 'Error processing the request', error }, { status: 500 });
    }
}
