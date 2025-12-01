import WorkClient, { ContentItem } from "@/components/work-client";
import { getProjects, getPublications, getResearchAreas } from "@/lib/actions";

export default async function WorkPage() {
    const [projects, publications, researchAreas] = await Promise.all([
        getProjects(),
        getPublications(),
        getResearchAreas()
    ]);

    const allContentData: ContentItem[] = [
        ...researchAreas.map(item => ({
            id: `work-${item.id}`,
            title: item.title,
            category: item.category || 'Ongoing Work',
            date: item.date || '2025',
            description: item.description,
            slug: item.slug,
            link: `/work/${item.slug}`
        })),
        ...publications.map(item => ({
            id: `pub-${item.id}`,
            title: item.title,
            category: item.category || 'Publication',
            date: item.date || item.year.toString(),
            description: item.description || '',
            link: item.link,
            authors: item.authors
        })),
        ...projects.map(item => ({
            id: `proj-${item.id}`,
            title: item.title,
            category: item.category || 'Project',
            date: item.date || item.startDate || '2025',
            description: item.description || '',
            link: item.link
        }))
    ];

    return <WorkClient initialData={allContentData} />;
}
