import WorkList, { ContentItem } from "@/components/work-list";
import { getProjects } from "@/lib/actions";

export default async function ProjectsPage() {
    const projects = await getProjects();

    const data: ContentItem[] = projects.map(item => ({
        id: `proj-${item.id}`,
        title: item.title,
        category: item.category || item.status || 'project',
        date: item.date || item.startDate || '',
        description: item.description || '',
        link: item.link,
        fundingAgency: item.fundingAgency,
        status: item.status
    }));

    return <WorkList initialData={data} title="Projects" showSort={false} />;
}
