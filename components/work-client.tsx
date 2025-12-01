"use client";

import Link from "next/link";
import { List, Grid, Filter, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useMemo } from "react";

export type ContentItem = {
    id: number | string;
    title: string;
    category: string;
    date: string;
    description: string;
    link?: string | null;
    slug?: string;
    authors?: string;
};

export default function WorkClient({ initialData }: { initialData: ContentItem[] }) {
    const [filter, setFilter] = useState("All");
    const [sort, setSort] = useState<"Date" | "Alpha">("Date");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;

    // Get unique categories
    const categories = useMemo(() => {
        const cats = new Set(initialData.map(item => item.category));
        return ["All", ...Array.from(cats)];
    }, [initialData]);

    // Filter and Sort Data
    const filteredData = useMemo(() => {
        let data = [...initialData];

        if (filter !== "All") {
            data = data.filter(item => item.category === filter);
        }

        if (sort === "Date") {
            // Simple date parsing assuming "Month Day, Year" format or just Year
            data.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        } else {
            data.sort((a, b) => a.title.localeCompare(b.title));
        }

        return data;
    }, [filter, sort, initialData]);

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
                <h1 className="text-3xl font-medium tracking-tight">Work</h1>

                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-border/40 pb-4">
                    <div className="flex gap-6 text-sm font-medium text-muted-foreground overflow-x-auto w-full md:w-auto no-scrollbar">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => { setFilter(cat); setCurrentPage(1); }}
                                className={`whitespace-nowrap transition-colors ${filter === cat ? "text-foreground" : "hover:text-foreground"}`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                    <div className="flex items-center gap-6 text-sm text-muted-foreground w-full md:w-auto justify-between md:justify-start border-t md:border-t-0 border-border/40 pt-4 md:pt-0">
                        <div className="flex items-center gap-1.5 hover:text-foreground transition-colors cursor-pointer relative group">
                            Filter <Filter className="w-3.5 h-3.5" />
                        </div>
                        <button
                            onClick={() => setSort(prev => prev === "Date" ? "Alpha" : "Date")}
                            className="flex items-center gap-1.5 hover:text-foreground transition-colors"
                        >
                            Sort: {sort} <ChevronDown className="w-3.5 h-3.5" />
                        </button>
                    </div>
                </div>
            </div>

            <div className="flex flex-col min-h-[400px]">
                {currentData.length > 0 ? (
                    currentData.map((item) => (
                        <Link
                            key={item.id}
                            href={item.link || "#"}
                            target={item.link?.startsWith("http") ? "_blank" : "_self"}
                            className="group grid grid-cols-1 md:grid-cols-12 gap-4 py-8 border-b border-border/40 hover:opacity-80 transition-opacity"
                        >
                            <div className="md:col-span-3 flex flex-col gap-1">
                                <span className="font-medium text-foreground uppercase tracking-wider text-xs">{item.category}</span>
                                <span className="text-sm text-muted-foreground">{item.date}</span>
                            </div>
                            <div className="md:col-span-9 flex flex-col gap-3">
                                <h2 className="text-xl font-medium tracking-tight group-hover:underline decoration-1 underline-offset-4">
                                    {item.title}
                                </h2>
                                <p className="text-muted-foreground leading-relaxed text-[15px]">
                                    {item.description}
                                </p>
                            </div>
                        </Link>
                    ))
                ) : (
                    <div className="py-12 text-center text-muted-foreground">No items found.</div>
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
