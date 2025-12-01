import { PersonForm } from "@/components/admin/person-form"

export default function NewPersonPage() {
    return (
        <div className="space-y-4">
            <h1 className="text-2xl font-bold tracking-tight">New Person</h1>
            <PersonForm />
        </div>
    )
}
