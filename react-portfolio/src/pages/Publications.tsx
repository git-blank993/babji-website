import WorkList, { type ContentItem } from "@/components/work-list";
import { type Publication } from "@/types";
import publicationsJson from "@/data/publications.json";

export default function Publications() {
    const publications = publicationsJson as unknown as Publication[];

    const data: ContentItem[] = publications.map(item => ({
        id: `pub-${item.id}`,
        title: item.title,
        category: item.category || 'publications',
        date: item.date || item.year.toString(),
        description: item.description || '',
        link: item.link,
        authors: item.authors
    }));

    return <WorkList initialData={data} title="Publications" />;
}
