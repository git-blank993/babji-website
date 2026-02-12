import WorkList, { type ContentItem } from "@/components/work-list";
import { type Project } from "@/types";
import projectsJson from "@/data/projects.json";

export default function Projects() {
    const projects = projectsJson as unknown as Project[];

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
