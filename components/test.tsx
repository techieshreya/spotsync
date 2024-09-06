import { useState } from 'react'
import { Frame, Home, GitBranch, BarChart, Settings, PlusCircle, ChevronDown, Search, Bell, User } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function Dashboard() {
    const [sidebarOpen, setSidebarOpen] = useState(false)

    return (
        <div className="flex h-screen bg-gray-100 dark:bg-gray-900">
            {/* Sidebar */}
            <aside className={`bg-white dark:bg-gray-800 w-64 min-h-screen flex flex-col transition-all duration-300 ease-in-out ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 md:static fixed z-30`}>
                <div className="flex items-center justify-between p-4 border-b dark:border-gray-700">
          <span className="text-2xl font-semibold text-gray-800 dark:text-white flex items-center">
            <Frame className="mr-2" />
            Dashboard
          </span>
                    <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setSidebarOpen(false)}>
                        <ChevronDown />
                    </Button>
                </div>
                <nav className="flex-grow">
                    <ul className="space-y-2 py-4">
                        <li>
                            <a href="#" className="flex items-center px-4 py-2 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700">
                                <Home className="mr-3" />
                                Home
                            </a>
                        </li>
                        <li>
                            <a href="#" className="flex items-center px-4 py-2 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700">
                                <GitBranch className="mr-3" />
                                Projects
                            </a>
                        </li>
                        <li>
                            <a href="#" className="flex items-center px-4 py-2 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700">
                                <BarChart className="mr-3" />
                                Analytics
                            </a>
                        </li>
                        <li>
                            <a href="#" className="flex items-center px-4 py-2 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700">
                                <Settings className="mr-3" />
                                Settings
                            </a>
                        </li>
                    </ul>
                </nav>
                <div className="p-4 border-t dark:border-gray-700">
                    <h3 className="text-lg font-semibold mb-2 text-gray-800 dark:text-white">Regions</h3>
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
                    <Button className="w-full mt-2">
                        <PlusCircle className="mr-2 h-4 w-4" /> Add Region
                    </Button>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col overflow-hidden">
                <header className="bg-white dark:bg-gray-800 shadow-sm z-20">
                    <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8">
                        <div className="flex items-center justify-between">
                            <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setSidebarOpen(true)}>
                                <Frame />
                            </Button>
                            <div className="flex-1 flex items-center justify-center px-2 lg:ml-6 lg:justify-end">
                                <div className="max-w-lg w-full lg:max-w-xs">
                                    <label htmlFor="search" className="sr-only">Search</label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <Search className="h-5 w-5 text-gray-400" />
                                        </div>
                                        <Input type="search" id="search" className="block w-full pl-10 pr-3 py-2" placeholder="Search" />
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center">
                                <Button variant="ghost" size="icon" className="ml-3">
                                    <Bell />
                                </Button>
                                <Button variant="ghost" size="icon" className="ml-3">
                                    <User />
                                </Button>
                            </div>
                        </div>
                    </div>
                </header>

                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 dark:bg-gray-900">
                    <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
                        <h1 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">Projects</h1>
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {[1, 2, 3, 4, 5, 6].map((project) => (
                                <Card key={project}>
                                    <CardHeader>
                                        <CardTitle>Project {project}</CardTitle>
                                        <CardDescription>project-{project}.vercel.app</CardDescription>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">Last deployed 2 hours ago</p>
                                        <div className="mt-4 flex items-center text-sm text-gray-500 dark:text-gray-400">
                                            <GitBranch className="mr-1 h-4 w-4" />
                                            main
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                </main>
            </div>
        </div>
    )
}