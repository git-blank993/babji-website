'use client'

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { createResearchArea, updateResearchArea } from "@/lib/actions"
import { TiptapEditor } from "@/components/editor/tiptap-editor"
import { toast } from "sonner"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

import { ResearchArea } from "@/lib/db/schema"

export function ResearchAreaForm({ initialData }: { initialData?: Partial<ResearchArea> }) {
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        title: initialData?.title || "",
        description: initialData?.description || "",
        slug: initialData?.slug || "",
        content: initialData?.content || "",
        date: initialData?.date || "",
        category: initialData?.category || "",
        image: initialData?.image || "",
        featured: initialData?.featured || false,
        hasContent: initialData?.hasContent || false,
    })

    // Auto-generate slug from title if not editing an existing item with a slug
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

    // ... inside component ...

    const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file) {
            if (file.size > 900 * 1024) {
                toast.error("Image size must be less than 900KB")
                e.target.value = "" // Reset input
                return
            }
            const reader = new FileReader()
            reader.onloadend = () => {
                setFormData((prev) => ({ ...prev, image: reader.result as string }))
            }
            reader.readAsDataURL(file)
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        try {
            if (initialData?.id) {
                await updateResearchArea(initialData.id, formData)
            } else {
                await createResearchArea(formData)
            }
            router.push("/admin/research-areas")
            router.refresh()
        } catch (error) {
            console.error("Failed to save research area", error)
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
                        <Select
                            value={["Research Area", "Funded Project", "Publications"].includes(formData.category) ? formData.category : "Other"}
                            onValueChange={(value) => {
                                if (value === "Other") {
                                    setFormData(prev => ({ ...prev, category: "" }))
                                } else {
                                    setFormData(prev => ({ ...prev, category: value }))
                                }
                            }}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Select category" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="Research Area">Research Area</SelectItem>
                                <SelectItem value="Funded Project">Funded Project</SelectItem>
                                <SelectItem value="Publications">Publications</SelectItem>
                                <SelectItem value="Other">Other</SelectItem>
                            </SelectContent>
                        </Select>
                        {!["Research Area", "Funded Project", "Publications"].includes(formData.category) && (
                            <Input
                                id="category"
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                placeholder="Enter custom category"
                                className="mt-2"
                                required
                            />
                        )}
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="date">Date</Label>
                        <Input
                            id="date"
                            name="date"
                            value={formData.date}
                            onChange={handleChange}
                            placeholder="e.g. November 24, 2025"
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
                    <div className="grid gap-2">
                        <Label htmlFor="image">Image</Label>
                        <Input
                            id="image"
                            type="file"
                            accept="image/*"
                            onChange={handleImageChange}
                        />
                        {formData.image && (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={formData.image} alt="Preview" className="mt-2 h-32 w-auto object-cover rounded border" />
                        )}
                    </div>
                </div>
            </div>

            <div className="space-y-2">
                <Label>Content</Label>
                <div className="min-h-[500px]">
                    <TiptapEditor content={formData.content} onChange={handleContentChange} placeholder="Write your research area content here..." />
                </div>
            </div>

            <div className="flex justify-end">
                <Button type="submit" disabled={loading} size="lg">
                    {loading ? "Saving..." : initialData ? "Update Research Area" : "Create Research Area"}
                </Button>
            </div>
        </form>
    )
}
