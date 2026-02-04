'use client'

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { createPerson, updatePerson } from "@/lib/actions"
import { TiptapEditor } from "@/components/editor/tiptap-editor"
import { toast } from "sonner"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

import { Person } from "@/lib/db/schema"

export function PersonForm({ initialData }: { initialData?: Partial<Person> }) {
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        name: initialData?.name || "",
        role: initialData?.role || "",
        year: initialData?.year || "",
        bio: initialData?.bio || "",
        link: initialData?.link || "",
        slug: initialData?.slug || "",
        image: initialData?.image || "",
        content: initialData?.content || "",
    })

    // Auto-generate slug from name
    const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const name = e.target.value
        setFormData((prev) => ({
            ...prev,
            name,
            slug: prev.slug && initialData?.id ? prev.slug : name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')
        }))
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target
        setFormData((prev) => ({ ...prev, [name]: value }))
    }

    const handleContentChange = (content: string) => {
        setFormData((prev) => ({ ...prev, content }))
    }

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
                await updatePerson(initialData.id, formData)
            } else {
                await createPerson(formData)
            }
            router.push("/admin/people")
            router.refresh()
        } catch (error) {
            console.error("Failed to save person", error)
        } finally {
            setLoading(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-4">
                    <div className="grid gap-2">
                        <Label htmlFor="name">Name</Label>
                        <Input
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleNameChange}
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
                        <Label htmlFor="role">Role</Label>
                        <Select
                            value={["PhD Scholar", "MS Scholar", "M.Tech Student", "JRF", "Alumni"].includes(formData.role) ? formData.role : "Other"}
                            onValueChange={(value) => {
                                if (value === "Other") {
                                    setFormData(prev => ({ ...prev, role: "" }))
                                } else {
                                    setFormData(prev => ({ ...prev, role: value }))
                                }
                            }}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Select role" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="PhD Scholar">PhD Scholar</SelectItem>
                                <SelectItem value="MS Scholar">MS Scholar</SelectItem>
                                <SelectItem value="M.Tech Student">M.Tech Student</SelectItem>
                                <SelectItem value="JRF">JRF</SelectItem>
                                <SelectItem value="Alumni">Alumni</SelectItem>
                                <SelectItem value="Other">Other</SelectItem>
                            </SelectContent>
                        </Select>
                        {!["PhD Scholar", "MS Scholar", "M.Tech Student", "JRF", "Alumni"].includes(formData.role) && (
                            <Input
                                id="role"
                                name="role"
                                value={formData.role}
                                onChange={handleChange}
                                placeholder="Enter custom role"
                                className="mt-2"
                                required
                            />
                        )}
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="year">Year</Label>
                        <Input
                            id="year"
                            name="year"
                            value={formData.year}
                            onChange={handleChange}
                            placeholder="e.g. 2023 - Present"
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
                        <Label htmlFor="bio">Short Bio</Label>
                        <Textarea
                            id="bio"
                            name="bio"
                            value={formData.bio}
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
                <Label>Content (Detailed Profile)</Label>
                <div className="min-h-[500px]">
                    <TiptapEditor content={formData.content} onChange={handleContentChange} placeholder="Write detailed profile content here..." />
                </div>
            </div>

            <div className="flex justify-end">
                <Button type="submit" disabled={loading} size="lg">
                    {loading ? "Saving..." : initialData ? "Update Person" : "Create Person"}
                </Button>
            </div>
        </form>
    )
}
