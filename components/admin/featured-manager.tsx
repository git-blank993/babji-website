"use client"

import { useState } from "react"
import { Project, Publication, ResearchArea } from "@/lib/db/schema"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { updateProject, updatePublication, updateResearchArea } from "@/lib/actions"
import { toast } from "sonner"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface FeaturedManagerProps {
    projects: Project[]
    publications: Publication[]
    researchAreas: ResearchArea[]
}

export function FeaturedManager({ projects, publications, researchAreas }: FeaturedManagerProps) {
    const [localProjects, setLocalProjects] = useState(projects)
    const [localPublications, setLocalPublications] = useState(publications)
    const [localResearchAreas, setLocalResearchAreas] = useState(researchAreas)

    const toggleProjectFeatured = async (id: number, current: boolean) => {
        try {
            await updateProject(id, { featured: !current })
            setLocalProjects(prev => prev.map(p => p.id === id ? { ...p, featured: !current } : p))
            toast.success("Project updated")
        } catch (error) {
            toast.error("Failed to update project")
        }
    }

    const togglePublicationFeatured = async (id: number, current: boolean) => {
        try {
            await updatePublication(id, { featured: !current })
            setLocalPublications(prev => prev.map(p => p.id === id ? { ...p, featured: !current } : p))
            toast.success("Publication updated")
        } catch (error) {
            toast.error("Failed to update publication")
        }
    }

    const toggleResearchAreaFeatured = async (id: number, current: boolean) => {
        try {
            await updateResearchArea(id, { featured: !current })
            setLocalResearchAreas(prev => prev.map(p => p.id === id ? { ...p, featured: !current } : p))
            toast.success("Research Area updated")
        } catch (error) {
            toast.error("Failed to update research area")
        }
    }

    return (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card>
                <CardHeader>
                    <CardTitle>Featured Projects</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    {localProjects.map(project => (
                        <div key={project.id} className="flex items-center justify-between space-x-2 border-b pb-2 last:border-0">
                            <Label htmlFor={`project-${project.id}`} className="flex-1 cursor-pointer">
                                {project.title}
                            </Label>
                            <Switch
                                id={`project-${project.id}`}
                                checked={project.featured || false}
                                onCheckedChange={() => toggleProjectFeatured(project.id, project.featured || false)}
                            />
                        </div>
                    ))}
                    {localProjects.length === 0 && <p className="text-muted-foreground text-sm">No projects found.</p>}
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Featured Research Areas</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    {localResearchAreas.map(area => (
                        <div key={area.id} className="flex items-center justify-between space-x-2 border-b pb-2 last:border-0">
                            <Label htmlFor={`area-${area.id}`} className="flex-1 cursor-pointer">
                                {area.title}
                            </Label>
                            <Switch
                                id={`area-${area.id}`}
                                checked={area.featured || false}
                                onCheckedChange={() => toggleResearchAreaFeatured(area.id, area.featured || false)}
                            />
                        </div>
                    ))}
                    {localResearchAreas.length === 0 && <p className="text-muted-foreground text-sm">No research areas found.</p>}
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Featured Publications</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    {localPublications.map(pub => (
                        <div key={pub.id} className="flex items-center justify-between space-x-2 border-b pb-2 last:border-0">
                            <Label htmlFor={`pub-${pub.id}`} className="flex-1 cursor-pointer">
                                {pub.title}
                            </Label>
                            <Switch
                                id={`pub-${pub.id}`}
                                checked={pub.featured || false}
                                onCheckedChange={() => togglePublicationFeatured(pub.id, pub.featured || false)}
                            />
                        </div>
                    ))}
                    {localPublications.length === 0 && <p className="text-muted-foreground text-sm">No publications found.</p>}
                </CardContent>
            </Card>
        </div>
    )
}
