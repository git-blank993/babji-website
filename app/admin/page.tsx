import { getProfile, getProjects, getPublications, getResearchAreas } from "@/lib/actions"
import { ProfileForm } from "@/components/admin/profile-form"
import { FeaturedManager } from "@/components/admin/featured-manager"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default async function AdminDashboard() {
    const profile = await getProfile()
    const projects = await getProjects()
    const publications = await getPublications()
    const researchAreas = await getResearchAreas()

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
            <Tabs defaultValue="profile" className="space-y-4">
                <TabsList>
                    <TabsTrigger value="profile">Profile Details</TabsTrigger>
                    <TabsTrigger value="featured">Featured Content</TabsTrigger>
                </TabsList>
                <TabsContent value="profile" className="space-y-4">
                    {profile && <ProfileForm initialData={profile} />}
                </TabsContent>
                <TabsContent value="featured" className="space-y-4">
                    <FeaturedManager projects={projects} publications={publications} researchAreas={researchAreas} />
                </TabsContent>
            </Tabs>
        </div>
    )
}
