import { ProjectForm } from "@/components/admin/project-form"
import { getProject } from "@/lib/actions"
import { notFound } from "next/navigation"

export default async function EditProjectPage({ params }: { params: Promise<{ id: string }> }) {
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
