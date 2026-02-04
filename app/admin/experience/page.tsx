import { ExperienceManager } from "@/components/admin/experience-manager"
import { getWorkExperience } from "@/lib/actions"

export default async function AdminExperiencePage() {
    const experienceData = await getWorkExperience()
    return <ExperienceManager initialData={experienceData} />
}
