"use client";

import Link from "next/link";
import { Filter, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useMemo } from "react";
import { Course } from "@/lib/db/schema";


export default function CoursesClient({ initialData }: { initialData: Course[] }) {
    const [filter, setFilter] = useState("All");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;

    // Get unique categories for filter
    const categories = useMemo(() => {
        const cats = new Set(initialData.map(course => course.category).filter(Boolean));
        return ["All", ...Array.from(cats as Set<string>)];
    }, [initialData]);

    // Filter Data
    const filteredData = useMemo(() => {
        let data = [...initialData];
        if (filter !== "All") {
            data = data.filter(course => course.category === filter);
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
                <h1 className="text-3xl font-medium tracking-tight">Courses</h1>

                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-border/40 pb-4">
                    <div className="flex gap-6 text-sm font-medium text-muted-foreground overflow-x-auto w-full md:w-auto no-scrollbar">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => { setFilter(cat); setCurrentPage(1); }}
                                className={`whitespace-nowrap transition-colors capitalize ${filter === cat ? "text-foreground" : "hover:text-foreground"}`}
                            >
                                {cat}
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
                    currentData.map((course) => (
                        <div
                            key={course.id}
                            className="group grid grid-cols-1 md:grid-cols-12 gap-4 py-8 border-b border-border/40 hover:opacity-80 transition-opacity items-start"
                        >
                            <div className="md:col-span-3 flex flex-col gap-1">
                                <span className="font-medium text-foreground capitalize tracking-wider text-xs">{course.category || "General"}</span>
                            </div>
                            <div className="md:col-span-9 flex flex-col gap-3">
                                <div className="flex justify-between items-start">
                                    <h2 className="text-xl font-medium tracking-tight">
                                        {course.title}
                                    </h2>
                                    {course.link && (
                                        <Link href={course.link} target="_blank" className="text-sm text-primary hover:underline shrink-0 ml-4">
                                            Course Link
                                        </Link>
                                    )}
                                </div>
                                <p className="text-muted-foreground leading-relaxed text-[15px]">
                                    {course.description}
                                </p>
                                {course.content && (
                                    <div className="mt-4 prose dark:prose-invert max-w-none text-sm" dangerouslySetInnerHTML={{ __html: course.content }} />
                                )}
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="py-12 text-center text-muted-foreground">No courses found in this category.</div>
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
