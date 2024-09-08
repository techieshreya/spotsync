'use client'

import {useRouter} from "next/navigation";
import {Button} from "@/components/ui/button";

export default function Error(){
    const router = useRouter()
    return (
        <div className="flex flex-1 flex-col gap-4 justify-center items-center">
            Error
            <Button onClick={
                () => router.push("/dashboard")
            }>
                Go To Dashboard
            </Button>
        </div>
    )
}