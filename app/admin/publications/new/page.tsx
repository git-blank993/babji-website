import { PublicationForm } from "@/components/admin/publication-form"

export default function NewPublicationPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold tracking-tight">New Publication</h1>
      <PublicationForm />
    </div>
  )
}
