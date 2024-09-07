import {
    DropdownMenu,
    DropdownMenuContent, DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import {Button} from "@/components/ui/button";
import {ChevronDownIcon} from "lucide-react";
import Link from "next/link";
import {Organization} from "@/lib/types";

export default function OrgPush({Org}:{Org: Organization[]}){
    return(

            <DropdownMenu>
                <DropdownMenuTrigger asChild className="w-full">
                    <Button variant="outline">
                        Select Organization
                        <ChevronDownIcon className="ml-2 h-4 w-4" />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56">
                    <DropdownMenuLabel>Organizations</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    {Org.map((org) => (
                        <DropdownMenuItem key={org.id}>
                        <Link href={`/dashboard/${org.id}`} >
                            <DropdownMenuItem>{org.name}</DropdownMenuItem>
                        </Link>
                        </DropdownMenuItem>
                    ))}
                </DropdownMenuContent>
            </DropdownMenu>
    )
}