import Link from "next/link"
import {
    Bell,
    CircleUser,
    Home,
    LineChart,
    Menu,
    Package,
    Package2,
    Search,
    ShoppingCart,
    Users,
    GitBranch,
    Settings,
    PlusCircle,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {ModeToggle} from "@/components/ClientComponents/toggle";

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div className="flex h-screen ">
            {/* Sidebar */}
            <aside className="bg-background  w-64 min-h-screen flex flex-col border-r  hidden md:flex">
                <div className="flex items-center justify-between p-4 border-b dark:border-gray-700">
                    <Link href="/" className="flex items-center gap-2 font-semibold text-xl">
                        <Package2 className="h-6 w-6" />
                        <span>SpotSync</span>
                    </Link>
                </div>
                <nav className="flex-grow py-4">
                    <div className="px-4 mb-2 text-xs font-semibold text-gray-400 uppercase">General</div>
                    <Link
                        href="#"
                        className="flex items-center gap-3 px-4 py-2 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700"
                    >
                        <Home className="h-4 w-4" />
                        Dashboard
                    </Link>
                    <Link
                        href="#"
                        className="flex items-center gap-3 px-4 py-2 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700"
                    >
                        <GitBranch className="h-4 w-4" />
                        Projects
                    </Link>
                    <Link
                        href="#"
                        className="flex items-center gap-3 px-4 py-2 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700"
                    >
                        <LineChart className="h-4 w-4" />
                        Analytics
                    </Link>
                    <Link
                        href="#"
                        className="flex items-center gap-3 px-4 py-2 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700"
                    >
                        <Settings className="h-4 w-4" />
                        Settings
                    </Link>
                    <div className="px-4 mt-6 mb-2 text-xs font-semibold text-gray-400 uppercase">Resources</div>
                    <Link
                        href="#"
                        className="flex items-center gap-3 px-4 py-2 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700"
                    >
                        <ShoppingCart className="h-4 w-4" />
                        Orders
                        <Badge className="ml-auto flex h-5 w-5 items-center justify-center rounded-full text-xs">
                            6
                        </Badge>
                    </Link>
                    <Link
                        href="#"
                        className="flex items-center gap-3 px-4 py-2 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700"
                    >
                        <Package className="h-4 w-4" />
                        Products
                    </Link>
                    <Link
                        href="#"
                        className="flex items-center gap-3 px-4 py-2 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700"
                    >
                        <Users className="h-4 w-4" />
                        Customers
                    </Link>
                </nav>
                <div className="p-4 border-t dark:border-gray-700">
                    <h3 className="text-sm font-semibold mb-2 text-gray-800 dark:text-white">Regions</h3>
                    <Select>
                        <SelectTrigger className="w-full">
                            <SelectValue placeholder="Add a region" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="us-east">US East</SelectItem>
                            <SelectItem value="us-west">US West</SelectItem>
                            <SelectItem value="eu-central">EU Central</SelectItem>
                            <SelectItem value="ap-south">AP South</SelectItem>
                        </SelectContent>
                    </Select>
                    <Button className="w-full mt-2 text-sm">
                        <PlusCircle className="mr-2 h-4 w-4" /> Add Region
                    </Button>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col overflow-hidden">
                <header className="bg-background  shadow-sm z-10">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex items-center justify-between h-[3.75rem]">
                            <div className="flex items-center">
                                <Sheet>
                                    <SheetTrigger asChild>
                                        <Button
                                            variant="outline"
                                            size="icon"
                                            className="mr-4 md:hidden"
                                        >
                                            <Menu className="h-5 w-5" />
                                            <span className="sr-only">Toggle navigation menu</span>
                                        </Button>
                                    </SheetTrigger>
                                    <SheetContent side="left" className="w-[300px] sm:w-[400px]">
                                        <nav className="flex flex-col gap-4">
                                            <Link href="/" className="flex items-center gap-2 font-semibold text-lg">
                                                <Package2 className="h-6 w-6" />
                                                <span>Acme Inc</span>
                                            </Link>
                                            <Link href="#" className="flex items-center gap-2 text-gray-700 dark:text-gray-200">
                                                <Home className="h-5 w-5" />
                                                Dashboard
                                            </Link>
                                            <Link href="#" className="flex items-center gap-2 text-gray-700 dark:text-gray-200">
                                                <GitBranch className="h-5 w-5" />
                                                Projects
                                            </Link>
                                            <Link href="#" className="flex items-center gap-2 text-gray-700 dark:text-gray-200">
                                                <LineChart className="h-5 w-5" />
                                                Analytics
                                            </Link>
                                            <Link href="#" className="flex items-center gap-2 text-gray-700 dark:text-gray-200">
                                                <Settings className="h-5 w-5" />
                                                Settings
                                            </Link>
                                        </nav>
                                    </SheetContent>
                                </Sheet>
                            </div>
                            <div className="flex-1 flex justify-center px-2 lg:ml-6 lg:justify-end">
                                <div className="max-w-lg w-full lg:max-w-xs">
                                    <label htmlFor="search" className="sr-only">Search</label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <Search className="h-5 w-5 text-gray-400" />
                                        </div>
                                        <Input
                                            type="search"
                                            placeholder="Search..."
                                            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white dark:bg-gray-700 placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center">
                                <Button variant="ghost" size="icon" className="ml-3">
                                    <Bell className="h-5 w-5" />
                                </Button>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" size="icon" className="ml-3">
                                            <CircleUser className="h-5 w-5" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <ModeToggle />
                                    <DropdownMenuContent align="end">
                                        <DropdownMenuLabel>My Account</DropdownMenuLabel>
                                        <DropdownMenuSeparator />
                                        <DropdownMenuItem>Profile</DropdownMenuItem>
                                        <DropdownMenuItem>Settings</DropdownMenuItem>
                                        <DropdownMenuItem>Logout</DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </div>
                        </div>
                    </div>
                </header>

                <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
                    {children}
                </main>
            </div>
        </div>
    );
}