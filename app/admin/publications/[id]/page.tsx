import { PublicationForm } from "@/components/admin/publication-form"
import { getPublication, getPublications } from "@/lib/actions"
import { notFound } from "next/navigation"

export async function generateStaticParams() {
  const items = await getPublications()
  return items.map((item) => ({
    id: String(item.id),
  }))
}

export default async function EditPublicationPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const publication = await getPublication(parseInt(id))
  if (!publication) return notFound()

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold tracking-tight">Edit Publication</h1>
      <PublicationForm initialData={publication} />
    </div>
  )
}
