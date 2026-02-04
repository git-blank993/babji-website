'use client'

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { createProject, updateProject } from "@/lib/actions"
import { TiptapEditor } from "@/components/editor/tiptap-editor"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

import { Project } from "@/lib/db/schema"

export function ProjectForm({ initialData }: { initialData?: Partial<Project> }) {
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        title: initialData?.title || "",
        category: initialData?.category || "",
        status: initialData?.status || "Ongoing",
        startDate: initialData?.startDate || "",
        endDate: initialData?.endDate || "",
        link: initialData?.link || "",
        fundingAgency: initialData?.fundingAgency || "",
        description: initialData?.description || "",
        content: initialData?.content || "",
        date: initialData?.date || "",
        featured: initialData?.featured || false,
        hasContent: initialData?.hasContent || false,
    })

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target
        setFormData((prev) => ({ ...prev, [name]: value }))
    }

    const handleContentChange = (content: string) => {
        setFormData((prev) => ({ ...prev, content }))
    }

    const handleStatusChange = (value: string) => {
        setFormData((prev) => ({ ...prev, status: value }))
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        try {
            if (initialData?.id) {
                await updateProject(initialData.id, formData)
            } else {
                await createProject(formData)
            }
            router.push("/admin/projects")
            router.refresh()
        } catch (error) {
            console.error("Failed to save project", error)
        } finally {
            setLoading(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-4">
                    <div className="grid gap-2">
                        <Label htmlFor="title">Title</Label>
                        <Input
                            id="title"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="category">Category</Label>
                        <Input
                            id="category"
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="status">Status</Label>
                        <Select onValueChange={handleStatusChange} defaultValue={formData.status}>
                            <SelectTrigger>
                                <SelectValue placeholder="Select status" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="Ongoing">Ongoing</SelectItem>
                                <SelectItem value="Completed">Completed</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="fundingAgency">Funding Agency</Label>
                        <Input
                            id="fundingAgency"
                            name="fundingAgency"
                            value={formData.fundingAgency}
                            onChange={handleChange}
                        />
                    </div>
                </div>
                <div className="space-y-4">
                    <div className="grid gap-2">
                        <Label htmlFor="date">Date</Label>
                        <Input
                            id="date"
                            name="date"
                            value={formData.date}
                            onChange={handleChange}
                            placeholder="e.g. Jan 15, 2025"
                        />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="startDate">Start Date</Label>
                        <Input
                            id="startDate"
                            name="startDate"
                            value={formData.startDate}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="endDate">End Date</Label>
                        <Input
                            id="endDate"
                            name="endDate"
                            value={formData.endDate}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="link">Link</Label>
                        <Input
                            id="link"
                            name="link"
                            value={formData.link}
                            onChange={handleChange}
                        />
                    </div>
                </div>
            </div>

            <div className="space-y-2">
                <Label htmlFor="description">Short Description</Label>
                <Textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="space-y-2">
                <Label>Content</Label>
                <div className="min-h-[500px]">
                    <TiptapEditor content={formData.content} onChange={handleContentChange} placeholder="Write your project details here..." />
                </div>
            </div>

            <div className="flex justify-end">
                <Button type="submit" disabled={loading} size="lg">
                    {loading ? "Saving..." : initialData ? "Update Project" : "Create Project"}
                </Button>
            </div>
        </form>
    )
}
