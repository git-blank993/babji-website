import { PersonForm } from "@/components/admin/person-form"
import { getPerson, getPeople } from "@/lib/actions"
import { notFound } from "next/navigation"

export async function generateStaticParams() {
    const items = await getPeople()
    return items.map((item) => ({
        id: String(item.id),
    }))
}

export default async function EditPersonPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    const person = await getPerson(parseInt(id))
    if (!person) return notFound()

    return (
        <div className="space-y-4">
            <h1 className="text-2xl font-bold tracking-tight">Edit Person</h1>
            <PersonForm initialData={person} />
        </div>
    )
}
