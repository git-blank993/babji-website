import { Patent } from "@/lib/db/schema";
import { Badge } from "@/components/ui/badge";

export function PatentsList({ data }: { data: Patent[] }) {
    if (!data.length) return null;

    return (
        <div className="flex flex-col gap-6">
            {data.map((patent) => (
                <div key={patent.id} className="flex flex-col gap-2 p-6 rounded-xl border bg-card text-card-foreground shadow-sm">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                        <div className="space-y-1">
                            <h3 className="font-semibold leading-none tracking-tight text-lg">{patent.title}</h3>
                            <p className="text-sm text-muted-foreground">{patent.inventors}</p>
                        </div>
                        <div className="flex flex-wrap gap-2 shrink-0">
                            {patent.status && <Badge variant={patent.status === 'Granted' ? 'default' : 'secondary'}>{patent.status}</Badge>}
                            <span className="text-sm text-muted-foreground self-center">{patent.year}</span>
                        </div>
                    </div>
                    {(patent.patentNumber || patent.applicationNumber) && (
                        <div className="flex gap-4 mt-2 text-sm text-muted-foreground">
                            {patent.patentNumber && <span>Patent No: <span className="font-medium text-foreground">{patent.patentNumber}</span></span>}
                            {patent.applicationNumber && <span>App No: <span className="font-medium text-foreground">{patent.applicationNumber}</span></span>}
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
}

// Simple export for WorkHub integration if needed differently, but for now this is the main list.
