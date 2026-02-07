import { Award } from "@/lib/db/schema";

export function AwardsList({ data }: { data: Award[] }) {
    if (!data.length) return null;

    return (
        <div className="grid grid-cols-1 gap-4">
            {data.map((award) => (
                <div key={award.id} className="flex flex-col md:flex-row gap-4 p-6 rounded-xl border bg-card text-card-foreground shadow-sm items-start md:items-center justify-between transition-colors hover:bg-accent/50">
                    <div className="space-y-1">
                        <h3 className="font-semibold leading-none tracking-tight text-lg">{award.title}</h3>
                        {award.organization && (
                            <p className="text-sm text-muted-foreground">
                                {award.organization}
                            </p>
                        )}
                        {award.description && (
                            <p className="text-sm text-muted-foreground/80 mt-1">
                                {award.description}
                            </p>
                        )}
                    </div>
                    <div className="shrink-0 font-medium text-sm bg-secondary px-3 py-1 rounded-full">
                        {award.year}
                    </div>
                </div>
            ))}
        </div>
    );
}
