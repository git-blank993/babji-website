import WorkHub from "@/components/work-hub";
import { ContentItem } from "@/components/work-list";
import { getProjects, getPublications, getResearchAreas } from "@/lib/actions";

export default async function WorkPage() {
    const [projects, publications, researchAreas] = await Promise.all([
        getProjects(),
        getPublications(),
        getResearchAreas()
    ]);

    const researchData: ContentItem[] = researchAreas.map(item => ({
        id: `work-${item.id}`,
        title: item.title,
        category: item.category || 'Research Area',
        date: item.date || '',
        description: item.description,
        slug: item.slug,
        link: `/work/${item.slug}`
    }));

    // Sort publications by year (descending) and take top 6
    const sortedPublications = [...publications].sort((a, b) => {
        // Handle year vs date string. Assuming year is number.
        // If one has date string 'October 2023', it's harder.
        // Looking at schema, publications has 'year' (int) and 'date' (string). 'date' might be optional or formatted.
        // Let's rely on 'year' if available, otherwise 'date'.
        // Actually, let's just use the order from DB (actions says select * from publications).
        // Usually better to sort properly.
        const yearA = a.year || 0;
        const yearB = b.year || 0;
        return yearB - yearA;
    });

    const publicationsData: ContentItem[] = sortedPublications.slice(0, 6).map(item => ({
        id: `pub-${item.id}`,
        title: item.title,
        category: 'publications',
        date: item.date || item.year.toString(),
        description: item.description || '',
        link: item.link,
        authors: item.authors
    }));

    // Projects - take top 3 (maybe sorted by date/id?)
    const projectsData: ContentItem[] = projects.slice(0, 3).map(item => ({
        id: `proj-${item.id}`,
        title: item.title,
        category: item.category || 'project',
        date: item.date || item.startDate || '',
        description: item.description || '',
        link: item.link
    }));

    return <WorkHub
        researchAreas={researchData}
        publications={publicationsData}
        projects={projectsData}
    />;
}
