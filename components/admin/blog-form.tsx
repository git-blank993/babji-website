'use client'

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { createBlog, updateBlog } from "@/lib/actions"
import { TiptapEditor } from "@/components/editor/tiptap-editor"

import { Blog } from "@/lib/db/schema"

export function BlogForm({ initialData }: { initialData?: Partial<Blog> }) {
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        title: initialData?.title || "",
        date: initialData?.date || "",
        category: initialData?.category || "",
        description: initialData?.description || "",
        slug: initialData?.slug || "",
        content: initialData?.content || "",
    })

    // Auto-generate slug from title
    const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const title = e.target.value
        setFormData((prev) => ({
            ...prev,
            title,
            slug: prev.slug && initialData?.id ? prev.slug : title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')
        }))
    }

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
                await updateBlog(initialData.id, formData)
            } else {
                await createBlog(formData)
            }
            router.push("/admin/blog")
            router.refresh()
        } catch (error) {
            console.error("Failed to save blog post", error)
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
                            onChange={handleTitleChange}
                            required
                        />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="slug">Slug (Auto-generated)</Label>
                        <Input
                            id="slug"
                            name="slug"
                            value={formData.slug}
                            readOnly
                            className="bg-muted"
                        />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="category">Category</Label>
                        <Input
                            id="category"
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="date">Date</Label>
                        <Input
                            id="date"
                            name="date"
                            value={formData.date}
                            onChange={handleChange}
                            placeholder="e.g. Nov 28, 2025"
                            required
                        />
                    </div>
                </div>
                <div className="space-y-4">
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
                <Label>Content (Full Post)</Label>
                <div className="min-h-[500px]">
                    <TiptapEditor content={formData.content} onChange={handleContentChange} placeholder="Write blog post content here..." />
                </div>
            </div>

            <div className="flex justify-end">
                <Button type="submit" disabled={loading} size="lg">
                    {loading ? "Saving..." : initialData ? "Update Post" : "Create Post"}
                </Button>
            </div>
        </form>
    )
}
