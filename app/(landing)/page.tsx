import {Button} from "@/components/ui/button";
import {SignedIn, SignedOut} from "@clerk/nextjs";
import {db} from "@/app/db/db";
import {regionalCampuses} from "@/app/db/schema";
import AllPolygonsMap from "@/components/map/map";
import Link from "next/link";
import Image from "next/image";
import {ModeToggle} from "@/components/ClientComponents/toggle";
type PolygonData = {
    id: number;
    coordinates: { lat: number; lng: number }[];
};
export default async function Home() {
    const rawPolygons = await db.select({
        id: regionalCampuses.id,
        coordinates: regionalCampuses.cordinates, // Replace with your polygon coordinates column
    }).from(regionalCampuses);
    const polygons: PolygonData[] = rawPolygons.map(polygon => ({
        id: polygon.id,
        coordinates: polygon.coordinates as { lat: number; lng: number }[], // Type assertion
    }));
    return (
        <div className="bg-background p-4 h-screen">
            <div className="flex flex-row justify-between items-center">
                <Image src="./logo.svg" alt="Test"
       width={200}
       height={200}
       className="block dark:hidden"
/>
<Image src="./logo-white.svg" alt="Test"
       width={200}
       height={200}
       className="hidden dark:block"
/>
                <div className="flex gap-4">
                    <SignedIn>
                        <Link href={"/dashboard"}>
                            <Button>
                                Dashboard
                            </Button>
                        </Link>
                        <ModeToggle />
                    </SignedIn>
                    <SignedOut>
                        <Link href={"/sign-in"}>
                        <Button>
                            Sign In
                        </Button>
                        </Link>
                        <Link href={"/sign-up"}>
                        <Button>
                            Sign Up
                        </Button>
                        </Link>
                        <ModeToggle />
                    </SignedOut>
                </div>
            </div>
            <div className="border-2 border-foreground border-dashed flex h-[600px] mt-4 p-4">
                <AllPolygonsMap polygons={polygons} height="100%"/>
            </div>
        </div>
    )
}