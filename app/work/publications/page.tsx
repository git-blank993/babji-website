import WorkList, { ContentItem } from "@/components/work-list";
import { getPublications } from "@/lib/actions";

export default async function PublicationsPage() {
    const publications = await getPublications();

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
