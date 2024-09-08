'use client';

import { useState } from "react";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useAction } from "next-safe-action/hooks";
import { toast } from "sonner"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger
} from "@/components/ui/dialog";
import {EmployeeData, Organization} from "@/lib/zod";
import {EmpAdder, OrgMaker} from "@/lib/actions";

export default function EmpAddForm({ regionalData }: { regionalData: number }) {
    console.log("userId", regionalData);
    const [isOpen, setIsOpen] = useState(false);
    const { execute, status } = useAction(EmpAdder, {
        onSuccess: ({ data }) => {
            if (data?.failure) {
                toast.error(data.failure);
            }
            if (data?.success) {
                setIsOpen(false);
                toast.success(data.success);
            }
        },
        onError: () => {
            toast.error("Failed to create organization");
        }
    });

    const form = useForm<z.infer<typeof EmployeeData>>({
        resolver: zodResolver(EmployeeData),
        defaultValues: {
            name: "",
            employeeId: "",
            regionalCampusId: regionalData,
            employeeSecret: ""
        }
    });

    function onSubmit(values: z.infer<typeof EmployeeData>) {
        console.log("values", values);
        execute(values);
    }

    return (
        <div>
            <Dialog open={isOpen} onOpenChange={setIsOpen}>
                <DialogTrigger asChild>
                    <Button variant="outline">Create New Organization</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[550px]">
                    <DialogHeader>
                        <DialogTitle>Add Organization</DialogTitle>
                        <DialogDescription>
                            Please provide the required details to add a new organization.
                        </DialogDescription>
                    </DialogHeader>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 w-full">
                            <FormField
                                control={form.control}
                                name="name"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Name</FormLabel>
                                        <FormControl>
                                            <Input {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="employeeId"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Enter A Randomly Generated EmployeeID</FormLabel>
                                        <FormControl>
                                            <Input {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="employeeSecret"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Enter A Randomly Generated employeeSecret</FormLabel>
                                        <FormControl>
                                            <Input {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <Button disabled={status === "executing"} className="w-full mt-4" type="submit">
                                {status === "executing" ? "Submitting..." : "Submit"}
                            </Button>
                        </form>
                    </Form>
                </DialogContent>
            </Dialog>
        </div>
    );
}
