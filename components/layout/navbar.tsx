"use client"

import Link from "next/link";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { usePathname } from "next/navigation";
export default function Navbar() {
    const pathname = usePathname()
    const isAdmin = pathname.startsWith("/admin")
    if (!isAdmin) {
        return <nav className="flex justify-between items-center p-4 md:p-6 lg:p-8">
            <Link href={"/"} >
                HOME
            </Link>
            <div className="md:hidden">
                <DropdownMenu>
                    <DropdownMenuTrigger>MENU</DropdownMenuTrigger>
                    <DropdownMenuContent className="w-screen" align="end">
                        <DropdownMenuItem className="justify-end">
                            <Link className="text-base" href={"/about"} >
                                ABOUT
                            </Link>
                        </DropdownMenuItem>

                        <DropdownMenuItem className="justify-end">
                            <Link className="text-base" href={"/work"} >
                                WORK
                            </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem className="justify-end">
                            <Link className="text-base" href={"/blog"} >
                                BLOG
                            </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem className="justify-end">
                            <Link className="text-base" href={"/people"} >
                                PEOPLE
                            </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem className="justify-end">
                            <Link className="text-base" href={"/courses"} >
                                COURSES
                            </Link>
                        </DropdownMenuItem>


                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
            <div className="hidden md:flex gap-8">
                <Link href={"/about"} >
                    ABOUT
                </Link>
                <Link href={"/work"} >
                    WORK
                </Link>
                <Link href={"/blog"} >
                    BLOG
                </Link>
                <Link href={"/people"} >
                    PEOPLE
                </Link>
                <Link href={"/courses"} >
                    COURSES
                </Link>

            </div>
        </nav>
    }
}