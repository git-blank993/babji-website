import WorkHub from "@/components/work-hub";
import { type ContentItem } from "@/components/work-list";
import { type Project, type Publication, type ResearchArea, type Award, type Patent } from "@/types";
import projectsJson from "@/data/projects.json";
import publicationsJson from "@/data/publications.json";
import researchAreasJson from "@/data/research-areas.json";
import awardsJson from "@/data/awards.json";
import patentsJson from "@/data/patents.json";

export default function Work() {
    const projects = projectsJson as unknown as Project[];
    const publications = publicationsJson as unknown as Publication[];
    const researchAreas = researchAreasJson as unknown as ResearchArea[];
    const awards = awardsJson as unknown as Award[];
    const patents = patentsJson as unknown as Patent[];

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

    // Projects - take top 3
    const projectsData: ContentItem[] = projects.slice(0, 3).map(item => ({
        id: `proj-${item.id}`,
        title: item.title,
        category: item.category || 'project',
        date: item.date || item.startDate || '',
        description: item.description || '',
        link: item.link
    }));

    const awardsData: ContentItem[] = awards.map(item => ({
        id: `award-${item.id}`,
        title: item.title,
        category: 'award',
        date: item.year,
        description: item.organization || '',
        // Awards usually don't have pages yet, link to list
        link: '/awards-patents'
    }));

    const patentsData: ContentItem[] = patents.map(item => ({
        id: `patent-${item.id}`,
        title: item.title,
        category: 'patent',
        date: item.year || '',
        description: item.inventors || '',
        link: '/awards-patents'
    }));

    return <WorkHub
        researchAreas={researchData}
        publications={publicationsData}
        projects={projectsData}
        awards={awardsData}
        patents={patentsData}
    />;
}
