'use client';

import { useState } from 'react';
import { useLoadScript } from '@react-google-maps/api'; // Import useLoadScript for loading libraries
import { MapProvider } from "@/components/map/map-provider";
import { MapPro } from "@/components/map/map";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import {useAction} from "next-safe-action/hooks";
import {OrgMaker, RegionalAdder} from "@/lib/actions";
import {toast} from "sonner";
import {useRouter} from "next/navigation";
import {useForm} from "react-hook-form";
import * as z from "zod";
import {regionalData} from "@/lib/zod";
import {zodResolver} from "@hookform/resolvers/zod";
import {Form, FormControl, FormField, FormItem, FormLabel, FormMessage} from "@/components/ui/form";

// Define the state type for coordinates
type Coordinate = {
    lat: number;
    lng: number;
};
type AddPageProps = {
    params: {
        orgID: string;
    };
};
// Define the libraries to load
const libraries = ['drawing'];

// The API key should be stored in an environment variable
const GOOGLE_MAPS_API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAP_API || '';

export default function AddPage({ params }: AddPageProps) {
    const router = useRouter()
    const { orgID } = params;
    const [name, setName] = useState<string>(''); // Store the location name
    const [polygonCoords, setPolygonCoords] = useState<Coordinate[]>([]); // Store polygon coordinates
    const { execute, status } = useAction(RegionalAdder, {
        onSuccess: ({ data }) => {
            if (data?.failure) {
                toast.error(data.failure);
            }
            if (data?.success) {
                router.push(`/dashboard/${orgID}`);
                toast.success(data.success);
            }
        },
        onError: () => {
            toast.error("Failed to create organization");
        }
    });
    const form = useForm<z.infer<typeof regionalData>>({
        resolver: zodResolver(regionalData),
        defaultValues: {
            name: "",
            orgId: Number(orgID),
            cordinates: polygonCoords
        }
    });
    const orgMainId = Number(orgID)
    function onSubmit(values: z.infer<typeof regionalData>) {
        values = {name: name, orgId: orgMainId, cordinates: polygonCoords}
        execute(values);
    }
    // Load the Google Maps API with the drawing library
    const { isLoaded, loadError } = useLoadScript({
        googleMapsApiKey: GOOGLE_MAPS_API_KEY,
        libraries: libraries as any,
    });


    // Capture the polygon coordinates from the MapPro component
    const handlePolygonComplete = (coords: Coordinate[]) => {
        setPolygonCoords(coords);
    };

    if (loadError) {
        return <div>Error loading Google Maps</div>;
    }

    if (!isLoaded) {
        return <div>Loading Google Maps...</div>;
    }

    return (
        <div className="flex-1 container h-full mx-auto p-6">
            <Card className="w-full mx-auto h-full flex justify-start flex-col">
                <CardHeader>
                    <CardTitle>Add New Location</CardTitle>
                </CardHeader>
                <CardContent>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 w-full">
                            <FormField
                                control={form.control}
                                name="name"
                                render={({field}) => (
                                    <FormItem>
                                        <FormLabel>Name</FormLabel>
                                        <FormControl>
                                            <Input {...field} onChange={(e) => setName(e.target.value)} value={name} />
                                        </FormControl>
                                        <FormMessage/>
                                    </FormItem>
                                )}
                            />

                            <div className="h-full w-full rounded-md overflow-hidden mb-4">
                                <MapProvider>
                                    <MapPro onPolygonComplete={handlePolygonComplete}/>
                                </MapProvider>
                            </div>
                            <Button disabled={status === "executing"} className="w-full mt-4" type="submit">
                                {status === "executing" ? "Submitting..." : "Submit"}
                            </Button>
                        </form>
                    </Form>
                </CardContent>
            </Card>
        </div>
    );
}
