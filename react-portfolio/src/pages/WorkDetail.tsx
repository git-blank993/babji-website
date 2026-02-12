import { useParams } from "react-router-dom";
import { type ResearchArea } from "../types";
import researchAreasJson from "@/data/research-areas.json";

export default function WorkDetail() {
    const { slug } = useParams<{ slug: string }>();
    const researchAreas = researchAreasJson as unknown as ResearchArea[];

    // Find item by slug
    const item = researchAreas.find(area => area.slug === slug);

    if (!item) {
        // Option 1: Render localized 404
        return (
            <div className="container mx-auto py-12 px-4 text-center">
                <h1 className="text-2xl font-bold">Research Area Not Found</h1>
                <p className="text-muted-foreground mt-2">The requested research area "{slug}" does not exist.</p>
            </div>
        );
        // Option 2: Redirect to global 404 (Uncomment to use)
        // return <Navigate to="/404" replace />;
    }

    return (
        <main className="container mx-auto py-12 px-4 md:px-6 max-w-4xl">
            <div className="space-y-16">
                <div className="space-y-2 text-center">
                    <h1 className="text-4xl font-bold tracking-tight">{item.title}</h1>
                </div>

                {item.image && (
                    <div className="relative aspect-video w-full overflow-hidden rounded-lg border">
                        <img
                            src={item.image}
                            alt={item.title}
                            className="object-cover w-full h-full"
                        />
                    </div>
                )}

                <div className="prose dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: item.content || "" }} />
            </div>
        </main>
    );
}
