"use client";

import Link from "next/link";
import { Course } from "@/lib/db/schema";
import { useState } from "react";

export default function CoursesClient({ initialData }: { initialData: Course[] }) {
    return (
        <div className="container min-h-[75vh] mx-auto py-12 px-4 md:px-6 max-w-7xl">
            <div className="flex flex-col gap-12 mb-8">
                <h1 className="text-5xl font-medium tracking-tight">Courses</h1>
            </div>

            <div className="flex flex-col min-h-[400px]">
                {initialData.length > 0 ? (
                    initialData.map((course) => (
                        <div
                            key={course.id}
                            className="group flex flex-col gap-4 py-8 border-b border-border/40 hover:opacity-80 transition-opacity"
                        >
                            <div className="flex flex-col gap-3">
                                <div className="flex justify-between items-start">
                                    <h2 className="text-2xl font-medium tracking-tight">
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
                                    <div className="mt-4 prose dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: course.content }} />
                                )}
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="py-12 text-center text-muted-foreground">No courses found.</div>
                )}
            </div>
        </div>
    );
}
