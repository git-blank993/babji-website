import { ProjectForm } from "@/components/admin/project-form"

export default function NewProjectPage() {
    return (
        <div className="space-y-4">
            <h1 className="text-2xl font-bold tracking-tight">New Project</h1>
            <ProjectForm />
        </div>
    )
}
