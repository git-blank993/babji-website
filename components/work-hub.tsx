"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, FlaskConical, Rocket } from "lucide-react";
import { ContentItem } from "./work-list";

interface WorkHubProps {
    researchAreas: ContentItem[];
    publications: ContentItem[];
    projects: ContentItem[];
}

export default function WorkHub({ researchAreas, publications, projects }: WorkHubProps) {
    return (
        <div className="container min-h-[75vh] mx-auto py-12 px-4 md:px-6 max-w-7xl">

            {/* Research Areas Section */}
            <section className="mb-20">
                <div className="flex items-center gap-3 mb-8">
                    <FlaskConical className="w-6 h-6 text-foreground" />
                    <h2 className="text-2xl font-medium tracking-tight">Research Areas</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {researchAreas.map((item) => (
                        <Link
                            key={item.id}
                            href={item.link || "#"}
                            className="group relative overflow-hidden rounded-xl p-8 transition-all hover:scale-[1.01] hover:shadow-lg border border-border/40 bg-card hover:bg-accent/50"
                        >
                            <div className="relative z-10 flex flex-col h-full justify-between gap-8">
                                <div>
                                    <h3 className="text-2xl font-medium mb-3 group-hover:underline decoration-1 underline-offset-4">
                                        {item.title}
                                    </h3>
                                    <p className="text-muted-foreground/90 leading-relaxed">
                                        {item.description}
                                    </p>
                                </div>
                                <div className="flex items-center text-sm font-medium opacity-60 group-hover:opacity-100 transition-opacity">
                                    Learn more <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Publications Section */}
            <section className="mb-20">
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-3">
                        <BookOpen className="w-6 h-6 text-foreground" />
                        <h2 className="text-2xl font-medium tracking-tight">Publications</h2>
                    </div>
                    <Link
                        href="/work/publications"
                        className="flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors group"
                    >
                        View all <ArrowRight className="ml-1.5 w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {publications.map((item) => (
                        <Link
                            key={item.id}
                            rel="noopener noreferrer"
                            href={item.link || "#"}
                            target={item.link?.startsWith("http") ? "_blank" : "_self"}
                            className="group flex flex-col p-6 rounded-xl border border-border/40 bg-card hover:bg-accent/50 transition-colors"
                        >
                            <span className="text-xs font-medium text-muted-foreground mb-3">{item.date}</span>
                            <h3 className="text-lg font-medium leading-tight mb-3 group-hover:underline decoration-1 underline-offset-4">
                                {item.title}
                            </h3>
                            <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
                                {item.description}
                            </p>
                            {item.authors && (
                                <p className="text-xs text-muted-foreground/80 mt-auto pt-4 border-t border-border/40">
                                    {item.authors}
                                </p>
                            )}
                        </Link>
                    ))}
                </div>
            </section>

            {/* Projects Section */}
            <section className="mb-20">
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-3">
                        <Rocket className="w-6 h-6 text-foreground" />
                        <h2 className="text-2xl font-medium tracking-tight">Projects</h2>
                    </div>
                    <Link
                        href="/work/projects"
                        className="flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors group"
                    >
                        View all <ArrowRight className="ml-1.5 w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {projects.map((item) => (
                        <Link
                            key={item.id}
                            href={item.link || "#"}
                            className="group flex flex-col p-6 rounded-xl border border-border/40 bg-card hover:bg-accent/50 transition-colors"
                        >
                            <span className="text-xs font-medium text-muted-foreground mb-3">{item.date}</span>
                            <h3 className="text-lg font-medium leading-tight mb-3 group-hover:underline decoration-1 underline-offset-4">
                                {item.title}
                            </h3>
                            <p className="text-sm text-muted-foreground line-clamp-3">
                                {item.description}
                            </p>
                        </Link>
                    ))}
                </div>
            </section>
        </div>
    );
}
