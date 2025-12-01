'use client'

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { createPublication, updatePublication } from "@/lib/actions"
import { TiptapEditor } from "@/components/editor/tiptap-editor"

export function PublicationForm({ initialData }: { initialData?: any }) {
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        title: initialData?.title || "",
        authors: initialData?.authors || "",
        year: initialData?.year || new Date().getFullYear(),
        link: initialData?.link || "",
        category: initialData?.category || "",
        date: initialData?.date || "",
        description: initialData?.description || "",
    })

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target
        setFormData((prev) => ({ ...prev, [name]: value }))
    }

    // Handler for TiptapEditor
    const handleDescriptionChange = (newContent: string) => {
        setFormData((prev) => ({ ...prev, description: newContent }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        try {
            if (initialData?.id) {
                await updatePublication(initialData.id, formData)
            } else {
                await createPublication(formData)
            }
            router.push("/admin/publications")
            router.refresh()
        } catch (error) {
            console.error("Failed to save publication", error)
        } finally {
            setLoading(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4 max-w-2xl">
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
                <Label htmlFor="authors">Authors</Label>
                <Input
                    id="authors"
                    name="authors"
                    value={formData.authors}
                    onChange={handleChange}
                    required
                />
            </div>
            <div className="grid gap-2">
                <Label htmlFor="year">Year</Label>
                <Input
                    id="year"
                    name="year"
                    type="number"
                    value={formData.year}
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
                <Label htmlFor="date">Date</Label>
                <Input
                    id="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    placeholder="e.g. Nov 20, 2025"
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
            <div className="grid gap-2">
                <Label htmlFor="description">Description</Label>
                {/* Replace Textarea with TiptapEditor for rich text */}
                <TiptapEditor
                    content={formData.description}
                    onChange={handleDescriptionChange}
                />
            </div>
            <Button type="submit" disabled={loading}>
                {loading ? "Saving..." : initialData ? "Update Publication" : "Create Publication"}
            </Button>
        </form>
    )
}
