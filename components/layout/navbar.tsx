"use client";

import RelativeLink from "@/components/ui/relative-link";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
    { label: 'ABOUT', href: '/about' },
    { label: 'WORK', href: '/work' },
    { label: 'PEOPLE', href: '/people' },
    { label: 'COURSES', href: '/courses' },
];

export default function Navbar() {


    return (
        <nav className="flex justify-between items-center p-4 md:p-6 lg:p-8">
            <RelativeLink href="/" className="text-sm font-bold hover:underline underline-offset-4">
                BABJI SRINIVASAN
            </RelativeLink>

            {/* Mobile Menu */}
            <div className="md:hidden">
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <button className="p-2">MENU</button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-screen" align="end">
                        {NAV_ITEMS.map((item) => (
                            <DropdownMenuItem key={item.href} className="justify-end" asChild>
                                <RelativeLink href={item.href} className="text-base">
                                    {item.label}
                                </RelativeLink>
                            </DropdownMenuItem>
                        ))}
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>


            {/* Desktop Menu */}
            <div className="hidden md:flex gap-8">
                {NAV_ITEMS.map((item) => (
                    <RelativeLink
                        key={item.href}
                        href={item.href}
                        className="text-sm font-medium hover:underline underline-offset-4"
                    >
                        {item.label}
                    </RelativeLink>
                ))}
            </div>
        </nav>
    );
}