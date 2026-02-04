"use client"

import { useState } from "react"
import { Profile } from "@/lib/db/schema"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { updateProfile } from "@/lib/actions"
import { toast } from "sonner"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function ProfileForm({ initialData }: { initialData: Profile }) {
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState(initialData)

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target
        setFormData((prev) => ({ ...prev, [name]: value }))
    }

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>, field: 'profilePhotoUrl' | 'aboutImage') => {
        const file = e.target.files?.[0]
        if (file) {
            if (file.size > 900 * 1024) {
                toast.error("Image size must be less than 900KB")
                e.target.value = ""
                return
            }
            const reader = new FileReader()
            reader.onloadend = () => {
                setFormData((prev) => ({ ...prev, [field]: reader.result as string }))
            }
            reader.readAsDataURL(file)
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        try {
            await updateProfile(initialData.id, formData)
            toast.success("Profile updated successfully")
        } catch (error) {
            toast.error("Failed to update profile")
            console.error(error)
        } finally {
            setLoading(false)
        }
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Profile Details</CardTitle>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                            <Label htmlFor="fullName">Full Name</Label>
                            <Input id="fullName" name="fullName" value={formData.fullName} onChange={handleChange} required />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <Input id="email" name="email" value={formData.email} onChange={handleChange} required />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="designation">Designation</Label>
                            <Input id="designation" name="designation" value={formData.designation} onChange={handleChange} required />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="department">Department</Label>
                            <Input id="department" name="department" value={formData.department} onChange={handleChange} required />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="instituition">Institution</Label>
                            <Input id="instituition" name="instituition" value={formData.instituition} onChange={handleChange} required />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="phone">Phone</Label>
                            <Input id="phone" name="phone" value={formData.phone || ""} onChange={handleChange} />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="shortBio">Short Bio</Label>
                        <Textarea id="shortBio" name="shortBio" value={formData.shortBio} onChange={handleChange} required />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="aboutBio">About Bio</Label>
                        <Textarea id="aboutBio" name="aboutBio" value={formData.aboutBio} onChange={handleChange} required className="min-h-[100px]" />
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                            <Label htmlFor="linkedinUrl">LinkedIn URL</Label>
                            <Input id="linkedinUrl" name="linkedinUrl" value={formData.linkedinUrl || ""} onChange={handleChange} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="googleScholarUrl">Google Scholar URL</Label>
                            <Input id="googleScholarUrl" name="googleScholarUrl" value={formData.googleScholarUrl || ""} onChange={handleChange} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="cvLink">CV Link</Label>
                            <Input id="cvLink" name="cvLink" value={formData.cvLink || ""} onChange={handleChange} />
                        </div>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                            <Label htmlFor="profilePhotoUrl">Profile Photo</Label>
                            <Input id="profilePhotoUrl" type="file" accept="image/*" onChange={(e) => handleImageChange(e, 'profilePhotoUrl')} />
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            {formData.profilePhotoUrl && <img src={formData.profilePhotoUrl} alt="Profile" className="h-20 w-20 object-cover rounded-full mt-2" />}
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="aboutImage">About Image</Label>
                            <Input id="aboutImage" type="file" accept="image/*" onChange={(e) => handleImageChange(e, 'aboutImage')} />
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            {formData.aboutImage && <img src={formData.aboutImage} alt="About" className="h-20 w-auto object-cover rounded mt-2" />}
                        </div>
                    </div>

                    <div className="flex justify-end">
                        <Button type="submit" disabled={loading}>
                            {loading ? "Saving..." : "Save Changes"}
                        </Button>
                    </div>
                </form>
            </CardContent>
        </Card>
    )
}
