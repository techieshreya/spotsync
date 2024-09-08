import { db } from '@/app/db/db'; // Adjust based on your DB config
import { employeeLocations } from '@/app/db/schema';
import { eq, and } from 'drizzle-orm';

// Define types for attendance data
type AttendanceEntry = {
    date: string;
    firstEntry: string;
    lastEntry: string;
    duration: string;
    isActive: boolean; // Represents whether the user is active or inactive at the end of the day
};

// Utility function to calculate the time difference in hours and minutes
function calculateDuration(firstEntry: string, lastEntry: string): { duration: string, totalMinutes: number } {
    const [firstHours, firstMinutes] = firstEntry.split(':').map(Number);
    const [lastHours, lastMinutes] = lastEntry.split(':').map(Number);

    const firstTotalMinutes = firstHours * 60 + firstMinutes;
    const lastTotalMinutes = lastHours * 60 + lastMinutes;

    let diffMinutes;
    if (lastTotalMinutes >= firstTotalMinutes) {
        diffMinutes = lastTotalMinutes - firstTotalMinutes;
    } else {
        diffMinutes = (1440 - firstTotalMinutes) + lastTotalMinutes; // Handle crossing midnight
    }

    const hours = Math.floor(diffMinutes / 60);
    const minutes = diffMinutes % 60;

    return {
        duration: `${hours} hour(s) and ${minutes} minute(s)`,
        totalMinutes: diffMinutes,
    };
}

// Function to adjust the first and last entries to be within 9 AM and 5 PM bounds
function adjustEntryTimes(firstEntry: string, lastEntry: string): { adjustedFirstEntry: string, adjustedLastEntry: string } {
    const morningCutoff = '09:00:00'; // 9 AM
    const eveningCutoff = '17:00:00'; // 5 PM

    if (firstEntry < morningCutoff) {
        firstEntry = morningCutoff;
    }

    if (lastEntry > eveningCutoff) {
        lastEntry = eveningCutoff;
    }

    return { adjustedFirstEntry: firstEntry, adjustedLastEntry: lastEntry };
}

// Function to determine if the user is active
function determineIsActive(lastEntry: string, status: boolean): boolean {
    const eveningCutoff = '17:00:00'; // 5 PM cutoff for the end of the day
    // If the last entry is before 5 PM and the status is true, user is active
    return (lastEntry <= eveningCutoff && status);
}

// Function to fetch employee entries and return structured data
export async function getEmployeeAttendance(employeeId: number): Promise<AttendanceEntry[]> {
    const employeeEntries = await db.select({
        timestamp: employeeLocations.timestamp,
        status: employeeLocations.status, // This is the active/inactive status from the database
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
        return []; // No entries found
    }

    const entriesByDate: AttendanceEntry[] = [];
    let currentDate = "";
    let firstEntry = "";
    let lastEntry = "";
    let lastStatus = false; // Tracks the last active/inactive status of the user

    employeeEntries.forEach((entry) => {
        const date = new Date(entry.timestamp).toISOString().split('T')[0]; // Extract date from timestamp
        const time = new Date(entry.timestamp).toISOString().split('T')[1]; // Extract time from timestamp

        if (date !== currentDate) {
            if (currentDate !== "") {
                const { adjustedFirstEntry, adjustedLastEntry } = adjustEntryTimes(firstEntry, lastEntry);
                const { duration, totalMinutes } = calculateDuration(adjustedFirstEntry, adjustedLastEntry);
                const isActive = determineIsActive(lastEntry, lastStatus); // Determine active status

                entriesByDate.push({ date: currentDate, firstEntry: adjustedFirstEntry, lastEntry: adjustedLastEntry, duration, isActive });
            }

            // Initialize for new date
            currentDate = date;
            firstEntry = time;
        }

        // Continuously update the last entry time and last status
        lastEntry = time;
        lastStatus = entry.status; // Update status (true for active, false for inactive)
    });

    // Push the last date's data
    const { adjustedFirstEntry, adjustedLastEntry } = adjustEntryTimes(firstEntry, lastEntry);
    const { duration } = calculateDuration(adjustedFirstEntry, adjustedLastEntry);
    const isActive = determineIsActive(lastEntry, lastStatus); // Determine active status for the last day

    entriesByDate.push({ date: currentDate, firstEntry: adjustedFirstEntry, lastEntry: adjustedLastEntry, duration, isActive });

    return entriesByDate;
}
