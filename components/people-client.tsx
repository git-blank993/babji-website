"use client"

import Link from "next/link";
import { Filter, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useMemo } from "react";
import Image from "next/image";
import { Person } from "@/lib/db/schema";

export default function PeopleClient({ initialData }: { initialData: Person[] }) {
    const [filter, setFilter] = useState("All");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;

    // Get unique roles for filter
    const roles = useMemo(() => {
        // Hardcoded order for better UX
        return ["All", "PhD Scholar", "MS Scholar", "M.Tech Student", "JRF", "Alumni"];
    }, []);

    // Filter Data
    const filteredData = useMemo(() => {
        let data = [...initialData];
        if (filter !== "All") {
            data = data.filter(person => person.role === filter);
        }
        return data;
    }, [filter, initialData]);

    // Pagination
    const totalPages = Math.ceil(filteredData.length / itemsPerPage);
    const currentData = filteredData.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    const handlePageChange = (page: number) => {
        if (page >= 1 && page <= totalPages) {
            setCurrentPage(page);
        }
    };

    return (
        <div className="container min-h-[75vh] mx-auto py-12 px-4 md:px-6 max-w-7xl">
            <div className="flex flex-col gap-12 mb-8">
                <h1 className="text-3xl font-medium tracking-tight">People</h1>

                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-border/40 pb-4">
                    <div className="flex gap-6 text-sm font-medium text-muted-foreground overflow-x-auto w-full md:w-auto no-scrollbar">
                        {roles.map(role => (
                            <button
                                key={role}
                                onClick={() => { setFilter(role); setCurrentPage(1); }}
                                className={`whitespace-nowrap transition-colors ${filter === role ? "text-foreground" : "hover:text-foreground"}`}
                            >
                                {role}
                            </button>
                        ))}
                    </div>
                    <div className="flex items-center gap-6 text-sm text-muted-foreground w-full md:w-auto justify-between md:justify-start border-t md:border-t-0 border-border/40 pt-4 md:pt-0">
                        <div className="flex items-center gap-1.5 hover:text-foreground transition-colors cursor-pointer relative group">
                            Filter <Filter className="w-3.5 h-3.5" />
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex flex-col min-h-[400px]">
                {currentData.length > 0 ? (
                    currentData.map((person) => (
                        <Link
                            key={person.id}
                            href={`/people/${person.slug}`}
                            className="group grid grid-cols-1 md:grid-cols-12 gap-4 py-8 border-b border-border/40 hover:opacity-80 transition-opacity items-center"
                        >
                            <div className="md:col-span-3 flex flex-col gap-1">
                                <span className="font-medium text-foreground uppercase tracking-wider text-xs">{person.role}</span>
                                <span className="text-sm text-muted-foreground">{person.year}</span>
                            </div>
                            <div className="md:col-span-2 flex items-center justify-start">
                                <div className="relative w-16 h-16 rounded-full overflow-hidden bg-muted">
                                    {person.image ? (
                                        <Image src={person.image} alt={person.name} fill className="object-cover" />
                                    ) : (
                                        <div className="absolute inset-0 flex items-center justify-center bg-muted text-muted-foreground text-xs font-medium">
                                            {person.name.charAt(0)}
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div className="md:col-span-7 flex flex-col gap-3">
                                <h2 className="text-xl font-medium tracking-tight group-hover:underline decoration-1 underline-offset-4">
                                    {person.name}
                                </h2>
                                <p className="text-muted-foreground leading-relaxed text-[15px]">
                                    {person.bio}
                                </p>
                            </div>
                        </Link>
                    ))
                ) : (
                    <div className="py-12 text-center text-muted-foreground">No members found in this category.</div>
                )}
            </div>


            {/* Pagination Controls */}
            {totalPages > 1 && (
                <div className="flex justify-center items-center gap-4 mt-12">
                    <button
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                        className="p-2 rounded-full hover:bg-accent disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <ChevronLeft className="w-5 h-5" />
                    </button>
                    <span className="text-sm font-medium">
                        Page {currentPage} of {totalPages}
                    </span>
                    <button
                        onClick={() => handlePageChange(currentPage + 1)}
                        disabled={currentPage === totalPages}
                        className="p-2 rounded-full hover:bg-accent disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <ChevronRight className="w-5 h-5" />
                    </button>
                </div>
            )}
        </div>
    );
}
