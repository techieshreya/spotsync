import Image from "next/image";


export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div className="flex w-full justify-center h-screen items-center border-8 border-red-400 relative">
            <div className="absolute top-4 left-4 ">
                <Image src="./logo.svg" alt="logo" width={300} height={200}  />
            </div>
            {children}
        </div>

    );
}
