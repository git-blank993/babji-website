'use client'

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { createCourse, updateCourse } from "@/lib/actions"
import { TiptapEditor } from "@/components/editor/tiptap-editor"

import { Course } from "@/lib/db/schema"

export function CourseForm({ initialData }: { initialData?: Partial<Course> }) {
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        title: initialData?.title || "",
        category: initialData?.category || "",
        description: initialData?.description || "",
        link: initialData?.link || "",
        content: initialData?.content || "",
    })

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target
        setFormData((prev) => ({ ...prev, [name]: value }))
    }

    const handleContentChange = (content: string) => {
        setFormData((prev) => ({ ...prev, content }))
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        try {
            if (initialData?.id) {
                await updateCourse(initialData.id, formData)
            } else {
                await createCourse(formData)
            }
            router.push("/admin/courses")
            router.refresh()
        } catch (error) {
            console.error("Failed to save course", error)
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
                        <Label htmlFor="link">Link</Label>
                        <Input
                            id="link"
                            name="link"
                            value={formData.link}
                            onChange={handleChange}
                        />
                    </div>
                </div>
                <div className="space-y-4">
                    <div className="grid gap-2">
                        <Label htmlFor="category">Category</Label>
                        <Input
                            id="category"
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            placeholder="e.g. Undergraduate, Graduate"
                        />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="description">Short Description</Label>
                        <Textarea
                            id="description"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            required
                            className="h-[140px]"
                        />
                    </div>
                </div>
            </div>

            <div className="space-y-2">
                <Label>Content (Syllabus/Details)</Label>
                <div className="min-h-[500px]">
                    <TiptapEditor content={formData.content} onChange={handleContentChange} placeholder="Write course details here..." />
                </div>
            </div>

            <div className="flex justify-end">
                <Button type="submit" disabled={loading} size="lg">
                    {loading ? "Saving..." : initialData ? "Update Course" : "Create Course"}
                </Button>
            </div>
        </form>
    )
}
