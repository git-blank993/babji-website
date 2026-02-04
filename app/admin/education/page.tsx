import { EducationManager } from "@/components/admin/education-manager"
import { getEducation } from "@/lib/actions"

export default async function AdminEducationPage() {
    const educationData = await getEducation()
    return <EducationManager initialData={educationData} />
}
