import { db } from '@/app/db/db'; // Adjust based on your DB config
import { employeeLocations } from '@/app/db/schema';
import { eq, and } from 'drizzle-orm';

// Define types for attendance data
type AttendanceEntry = {
    date: string;
    firstEntry: string;
    lastEntry: string;
    duration: string;
};

// Utility function to calculate the time difference in hours and minutes
// Utility function to calculate the time difference in hours and minutes
function calculateDuration(firstEntry: string, lastEntry: string): string {
    // Split the time strings (format expected: "HH:MM:SS")
    const [firstHours, firstMinutes, firstSeconds] = firstEntry.split(':').map(Number);
    const [lastHours, lastMinutes, lastSeconds] = lastEntry.split(':').map(Number);

    // Convert both times to total minutes since start of the day
    const firstTotalMinutes = firstHours * 60 + firstMinutes;
    const lastTotalMinutes = lastHours * 60 + lastMinutes;

    // Calculate the difference, accounting for cases where last entry is past midnight
    let diffMinutes;
    if (lastTotalMinutes >= firstTotalMinutes) {
        diffMinutes = lastTotalMinutes - firstTotalMinutes;
    } else {
        // If last entry is before the first entry, assume it's the next day
        diffMinutes = (1440 - firstTotalMinutes) + lastTotalMinutes; // 1440 is the total minutes in a day
    }

    const hours = Math.floor(diffMinutes / 60);
    const minutes = diffMinutes % 60;

    return `${hours} hour(s) and ${minutes} minute(s)`;
}


// Function to fetch employee entries and return structured data
export async function getEmployeeAttendance(employeeId: number): Promise<AttendanceEntry[]> {
    // Fetch all records for a specific employee where status is true (present)
    const employeeEntries = await db.select({
        timestamp: employeeLocations.timestamp,
        status: employeeLocations.status,
    })
        .from(employeeLocations)
        .where(
            and(
                eq(employeeLocations.employeeId, employeeId),
                eq(employeeLocations.status, true) // Only fetch entries where the user was present
            )
        )
        .orderBy(employeeLocations.timestamp); // Order by timestamp to process entries in order

    if (employeeEntries.length === 0) {
        return []; // Return an empty array if no entries are found
    }

    // Group entries by date
    const entriesByDate: AttendanceEntry[] = [];

    let currentDate = "";
    let firstEntry = "";
    let lastEntry = "";

    employeeEntries.forEach((entry) => {
        const date = new Date(entry.timestamp).toISOString().split('T')[0]; // Extract the date from timestamp
        const time = new Date(entry.timestamp).toISOString().split('T')[1]; // Extract the time from timestamp

        if (date !== currentDate) {
            if (currentDate !== "") {
                // Calculate the duration for the previous date before moving to the next date
                const duration = calculateDuration(firstEntry, lastEntry);
                entriesByDate.push({ date: currentDate, firstEntry, lastEntry, duration });
            }
            // Initialize new date
            currentDate = date;
            firstEntry = time;
        }
        // Continuously update the last entry time
        lastEntry = time;
    });

    // Push the last date's first and last entry along with the duration
    const duration = calculateDuration(firstEntry, lastEntry);
    entriesByDate.push({ date: currentDate, firstEntry, lastEntry, duration });

    return entriesByDate;
}
