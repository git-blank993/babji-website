import { ProjectForm } from "@/components/admin/project-form"
import { getProject, getProjects } from "@/lib/actions"
import { notFound } from "next/navigation"

export async function generateStaticParams() {
    const items = await getProjects()
    return items.map((item) => ({
        id: String(item.id),
    }))
}

export default async function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    const project = await getProject(parseInt(id))
    if (!project) return notFound()

    return (
        <div className="space-y-4">
            <h1 className="text-2xl font-bold tracking-tight">Edit Project</h1>
            <ProjectForm initialData={project} />
        </div>
    )
}
