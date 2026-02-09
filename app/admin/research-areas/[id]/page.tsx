import { ResearchAreaForm } from "@/components/admin/research-area-form"
import { getResearchArea, getResearchAreas } from "@/lib/actions"
import { notFound } from "next/navigation"

export async function generateStaticParams() {
    const items = await getResearchAreas()
    return items.map((item) => ({
        id: String(item.id),
    }))
}

export default async function EditResearchAreaPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    const area = await getResearchArea(parseInt(id))
    if (!area) return notFound()

    return (
        <div className="space-y-4">
            <h1 className="text-2xl font-bold tracking-tight">Edit Research Area</h1>
            <ResearchAreaForm initialData={area} />
        </div>
    )
}
