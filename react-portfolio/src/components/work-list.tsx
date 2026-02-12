import RelativeLink from "@/components/ui/relative-link";
import { ChevronDown, ChevronLeft, ChevronRight, Search, ListFilter } from "lucide-react";
import { useState, useMemo } from "react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

export type ContentItem = {
    id: number | string;
    title: string;
    category: string;
    date: string;
    description: string;
    link?: string | null;
    slug?: string;
    authors?: string;
    fundingAgency?: string | null;
    status?: string | null;
    role?: string | null;
};

export default function WorkList({
    initialData,
    title = "Work",
    showSort = true,
    filterType = "tabs"
}: {
    initialData: ContentItem[],
    title?: string,
    showSort?: boolean,
    filterType?: "tabs" | "dropdown"
}) {
    const [filter, setFilter] = useState("All");
    const [searchQuery, setSearchQuery] = useState("");
    const [sort, setSort] = useState<"Date" | "Alpha">("Date");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;

    // Get unique categories
    const categories = useMemo(() => {
        const cats = new Set(initialData.map(item => item.category).filter(Boolean));
        return ["All", ...Array.from(cats)];
    }, [initialData]);

    // Filter and Sort Data
    const filteredData = useMemo(() => {
        let data = [...initialData];

        // 1. Category Filter
        if (filter !== "All") {
            data = data.filter(item => item.category === filter);
        }

        // 2. Search Filter
        if (searchQuery.trim() !== "") {
            const query = searchQuery.toLowerCase();
            data = data.filter(item =>
                item.title.toLowerCase().includes(query) ||
                item.description.toLowerCase().includes(query) ||
                (item.authors && item.authors.toLowerCase().includes(query)) ||
                (item.fundingAgency && item.fundingAgency.toLowerCase().includes(query))
            );
        }

        // 3. Sorting
        if (showSort) {
            if (sort === "Date") {
                data.sort((a, b) => {
                    // Try to parse dates, handling various formats if needed
                    // Simple string comparison might not be enough if formats vary
                    // But assuming consistent format from existing app
                    const dateA = new Date(a.date).getTime();
                    const dateB = new Date(b.date).getTime();
                    if (isNaN(dateA) || isNaN(dateB)) return 0;
                    return dateB - dateA;
                });
            } else {
                data.sort((a, b) => a.title.localeCompare(b.title));
            }
        }

        return data;
    }, [filter, searchQuery, sort, initialData, showSort]);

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
            <div className="flex flex-col gap-8 mb-12">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <h1 className="text-3xl font-medium tracking-tight">{title}</h1>

                    {/* Search Bar */}
                    <div className="relative w-full md:w-96">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input
                            type="text"
                            placeholder={`Search ${title.toLowerCase()}...`}
                            value={searchQuery}
                            onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                            className="w-full pl-10 pr-4 py-2 bg-background border border-border/60 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-primary/40 transition-all"
                        />
                    </div>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-border/40 pb-4">
                    {filterType === "tabs" ? (
                        <div className="flex gap-6 text-sm font-medium text-muted-foreground overflow-x-auto w-full md:w-auto no-scrollbar">
                            {categories.map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => { setFilter(cat); setCurrentPage(1); }}
                                    className={cn(
                                        "whitespace-nowrap transition-colors capitalize",
                                        filter === cat ? "text-foreground" : "hover:text-foreground"
                                    )}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    ) : (
                        <div className="flex items-center gap-2">
                            <span className="text-sm font-medium text-muted-foreground">Filter by:</span>
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <button className="flex items-center gap-2 px-3 py-1.5 bg-accent/30 hover:bg-accent/50 rounded-md text-sm font-medium transition-colors border border-border/40">
                                        <ListFilter className="w-4 h-4" />
                                        <span className="capitalize">{filter}</span>
                                        <ChevronDown className="w-4 h-4 opacity-50" />
                                    </button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="start" className="w-56">
                                    {categories.map((cat) => (
                                        <DropdownMenuItem
                                            key={cat}
                                            onClick={() => { setFilter(cat); setCurrentPage(1); }}
                                            className="capitalize"
                                        >
                                            {cat}
                                        </DropdownMenuItem>
                                    ))}
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>
                    )}

                    <div className="flex items-center gap-6 text-sm text-muted-foreground w-full md:w-auto justify-between md:justify-start">
                        {showSort && (
                            <button
                                onClick={() => setSort(prev => prev === "Date" ? "Alpha" : "Date")}
                                className="flex items-center gap-1.5 hover:text-foreground transition-colors"
                            >
                                Sort: {sort} <ChevronDown className="w-3.5 h-3.5" />
                            </button>
                        )}
                        <div className="flex items-center gap-1.5 text-xs opacity-60">
                            {filteredData.length} items found
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex flex-col min-h-[400px]">
                {currentData.length > 0 ? (
                    currentData.map((item) => (
                        <div
                            key={item.id}
                            className="group grid grid-cols-1 md:grid-cols-12 gap-4 py-8 border-b border-border/40 transition-opacity"
                        >
                            <div className="md:col-span-3 flex flex-col gap-1">
                                <span className="font-medium text-foreground uppercase tracking-wider text-[10px] bg-accent/30 self-start px-2 py-0.5 rounded-full mb-1">
                                    {item.category}
                                </span>
                                <span className="text-sm text-muted-foreground font-medium">{item.date}</span>
                                {item.status && (
                                    <span className="text-[11px] text-muted-foreground/80 mt-1 italic">{item.status}</span>
                                )}
                            </div>
                            <div className="md:col-span-9 flex flex-col gap-3">
                                <div className="flex flex-col gap-1">
                                    <h2 className="text-xl font-medium tracking-tight">
                                        {item.link ? (
                                            <RelativeLink
                                                to={item.link}
                                                target={item.link?.startsWith("http") ? "_blank" : "_self"}
                                                rel={item.link?.startsWith("http") ? "noopener noreferrer" : undefined}
                                                className="hover:underline decoration-1 underline-offset-4"
                                            >
                                                {item.title}
                                            </RelativeLink>
                                        ) : (
                                            item.title
                                        )}
                                    </h2>
                                    {item.authors && (
                                        <p className="text-sm text-muted-foreground italic">{item.authors}</p>
                                    )}
                                </div>
                                <p className="text-muted-foreground leading-relaxed text-[15px]">
                                    {item.description}
                                </p>

                                {item.fundingAgency && (
                                    <div className="flex items-center gap-2 mt-auto pt-4">
                                        <span className="text-xs font-semibold text-muted-foreground/40 uppercase tracking-widest">Funding Agency:</span>
                                        <span className="text-sm font-medium text-foreground/80 lowercase italic">{item.fundingAgency}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="py-24 text-center">
                        <p className="text-muted-foreground font-medium">No results found for your criteria.</p>
                        <button
                            onClick={() => { setFilter("All"); setSearchQuery(""); }}
                            className="mt-4 text-sm text-primary hover:underline"
                        >
                            Reset filters
                        </button>
                    </div>
                )}
            </div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
                <div className="flex justify-center items-center gap-4 mt-12">
                    <button
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                        className="p-2 rounded-full hover:bg-accent disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                        <ChevronLeft className="w-5 h-5" />
                    </button>
                    <span className="text-sm font-medium text-muted-foreground">
                        Page <span className="text-foreground">{currentPage}</span> of {totalPages}
                    </span>
                    <button
                        onClick={() => handlePageChange(currentPage + 1)}
                        disabled={currentPage === totalPages}
                        className="p-2 rounded-full hover:bg-accent disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                        <ChevronRight className="w-5 h-5" />
                    </button>
                </div>
            )}
        </div>
    );
}
