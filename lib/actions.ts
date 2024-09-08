'use server';

import { currentUser } from "@clerk/nextjs/server";
import { db } from "@/app/db/db";
import {employees, organizations, regionalCampuses, users} from "@/app/db/schema";
import { eq } from "drizzle-orm";
import { actionClient } from "@/lib/safe-actions";
import {EmployeeData, Organization, regionalData} from "@/lib/zod";
import { revalidatePath } from "next/cache";

export async function getUserIdAction() {
    try {
        const user = await currentUser();
        if (!user || !user.id) {
            throw new Error("User not found");
        }

        const userfinal = await db
            .select()
            .from(users)
            .where(eq(users.userId, user.id.toString()));

        if (userfinal.length === 0) {
            throw new Error("User not found in database");
        }

        return userfinal[0].id;
    } catch (error) {
        console.error("Error fetching user ID:", error);
        throw new Error("Failed to get user ID");
    }
}

export const OrgMaker = actionClient
    .schema(Organization)
    .action(async ({ parsedInput: { name } }) => {
        try {
            console.log("Creating organization:", name);
            const userId = await getUserIdAction();

            if (!userId) {
                return { failure: "User ID not found" };
            }

            await db.insert(organizations).values({
                name,
                userId
            });

            revalidatePath(`/dashboard`);

            return {
                success: "Organization added successfully",
            };
        } catch (error) {
            console.error("Error creating organization:", error);
            return { failure: "Failed to create organization" };
        }
    });

export const RegionalAdder = actionClient
    .schema(regionalData)
    .action(async ({ parsedInput: { name, cordinates, orgId } }) => {
        try {
            console.log("Creating Regional Campus:", name);
            const userId = await getUserIdAction();

            if (!userId) {
                return { failure: "User ID not found" };
            }

            await db.insert(regionalCampuses).values({
                name,
                organizationId: orgId,
                cordinates: cordinates
            });

            revalidatePath(`/dashboard/${orgId}`);

            return {
                success: "Regional Campus added successfully",
            };
        } catch (error) {
            console.error("Error creating Regional Campus:", error);
            return { failure: "Failed to create Regional Campus" };
        }
    });
export const EmpAdder = actionClient.schema(EmployeeData).action(async ({ parsedInput: { name, employeeId, regionalCampusId, employeeSecret } }) => {
    try {
        console.log("Creating Employee:", name);
        const userId = await getUserIdAction();

        if (!userId) {
            return { failure: "User ID not found" };
        }

        await db.insert(employees).values({
            name,
            employeeId,
            regionalCampusId,
            employeeSecret
        });

        revalidatePath(`/dashboard/${regionalCampusId}`);

        return {
            success: "Employee added successfully",
        };
    } catch (error) {
        console.error("Error creating Employee:", error);
        return { failure: "Failed to create Employee" };
    }
});