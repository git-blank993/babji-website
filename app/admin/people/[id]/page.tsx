import { PersonForm } from "@/components/admin/person-form"
import { getPerson } from "@/lib/actions"
import { notFound } from "next/navigation"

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
