"use client"

import { useState } from "react"
import { WorkExperience } from "@/lib/db/schema"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { createWorkExperience, deleteWorkExperience, updateWorkExperience, updateWorkExperienceOrder } from "@/lib/actions"
import { toast } from "sonner"
import { ArrowUp, ArrowDown, Trash2, Pencil, Plus } from "lucide-react"

export function ExperienceManager({ initialData }: { initialData: WorkExperience[] }) {
    const [items, setItems] = useState(initialData)
    const [isEditing, setIsEditing] = useState<number | null>(null)
    const [newItem, setNewItem] = useState<Partial<WorkExperience>>({})
    const [isAdding, setIsAdding] = useState(false)

    const handleMove = async (index: number, direction: 'up' | 'down') => {
        const newItems = [...items]
        if (direction === 'up' && index > 0) {
            [newItems[index], newItems[index - 1]] = [newItems[index - 1], newItems[index]]
        } else if (direction === 'down' && index < newItems.length - 1) {
            [newItems[index], newItems[index + 1]] = [newItems[index + 1], newItems[index]]
        }

        // Update displayOrder based on new index
        const updatedItems = newItems.map((item, idx) => ({ ...item, displayOrder: idx + 1 }))
        setItems(updatedItems)

        try {
            await updateWorkExperienceOrder(updatedItems.map(i => ({ id: i.id, displayOrder: i.displayOrder })))
            toast.success("Order updated")
        } catch {
            toast.error("Failed to update order")
        }
    }

    const handleDelete = async (id: number) => {
        if (!confirm("Are you sure?")) return
        try {
            await deleteWorkExperience(id)
            setItems(items.filter(i => i.id !== id))
            toast.success("Deleted successfully")
        } catch {
            toast.error("Failed to delete")
        }
    }

    const handleSaveNew = async () => {
        if (!newItem.title || !newItem.institution || !newItem.startDate || !newItem.endDate) {
            toast.error("Please fill all required fields")
            return
        }
        try {
            await createWorkExperience({
                title: newItem.title,
                institution: newItem.institution,
                startDate: newItem.startDate,
                endDate: newItem.endDate,
                description: newItem.description || null,
                location: newItem.location || null
            })
            toast.success("Created successfully")
            setIsAdding(false)
            setNewItem({})
            window.location.reload()
        } catch {
            toast.error("Failed to create")
        }
    }

    const handleUpdate = async (id: number, data: Partial<WorkExperience>) => {
        try {
            await updateWorkExperience(id, data)
            toast.success("Updated successfully")
            setIsEditing(null)
            window.location.reload()
        } catch {
            toast.error("Failed to update")
        }
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Work Experience</h2>
                <Button onClick={() => setIsAdding(!isAdding)}><Plus className="mr-2 h-4 w-4" /> Add Experience</Button>
            </div>

            {isAdding && (
                <Card>
                    <CardHeader><CardTitle>Add New Experience</CardTitle></CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label>Title</Label>
                                <Input value={newItem.title || ''} onChange={e => setNewItem({ ...newItem, title: e.target.value })} />
                            </div>
                            <div className="space-y-2">
                                <Label>Institution</Label>
                                <Input value={newItem.institution || ''} onChange={e => setNewItem({ ...newItem, institution: e.target.value })} />
                            </div>
                            <div className="space-y-2">
                                <Label>Start Date</Label>
                                <Input value={newItem.startDate || ''} onChange={e => setNewItem({ ...newItem, startDate: e.target.value })} />
                            </div>
                            <div className="space-y-2">
                                <Label>End Date</Label>
                                <Input value={newItem.endDate || ''} onChange={e => setNewItem({ ...newItem, endDate: e.target.value })} />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label>Description</Label>
                            <Textarea value={newItem.description || ''} onChange={e => setNewItem({ ...newItem, description: e.target.value })} />
                        </div>
                        <Button onClick={handleSaveNew}>Save</Button>
                    </CardContent>
                </Card>
            )}

            <div className="space-y-4">
                {items.map((item, index) => (
                    <Card key={item.id}>
                        <CardContent className="p-4 flex items-start gap-4">
                            <div className="flex flex-col gap-2 mt-2">
                                <Button size="icon" variant="ghost" disabled={index === 0} onClick={() => handleMove(index, 'up')}>
                                    <ArrowUp className="h-4 w-4" />
                                </Button>
                                <Button size="icon" variant="ghost" disabled={index === items.length - 1} onClick={() => handleMove(index, 'down')}>
                                    <ArrowDown className="h-4 w-4" />
                                </Button>
                            </div>

                            <div className="flex-1 space-y-4">
                                {isEditing === item.id ? (
                                    <div className="space-y-4">
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <Label>Title</Label>
                                                <Input defaultValue={item.title} onChange={e => item.title = e.target.value} />
                                            </div>
                                            <div className="space-y-2">
                                                <Label>Institution</Label>
                                                <Input defaultValue={item.institution} onChange={e => item.institution = e.target.value} />
                                            </div>
                                            <div className="space-y-2">
                                                <Label>Start Date</Label>
                                                <Input defaultValue={item.startDate} onChange={e => item.startDate = e.target.value} />
                                            </div>
                                            <div className="space-y-2">
                                                <Label>End Date</Label>
                                                <Input defaultValue={item.endDate} onChange={e => item.endDate = e.target.value} />
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <Label>Description</Label>
                                            <Textarea defaultValue={item.description || ''} onChange={e => item.description = e.target.value} />
                                        </div>
                                        <div className="flex gap-2">
                                            <Button onClick={() => handleUpdate(item.id, {
                                                title: item.title,
                                                institution: item.institution,
                                                startDate: item.startDate,
                                                endDate: item.endDate,
                                                description: item.description
                                            })}>Save</Button>
                                            <Button variant="outline" onClick={() => setIsEditing(null)}>Cancel</Button>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="flex justify-between">
                                        <div>
                                            <h3 className="font-bold">{item.title}</h3>
                                            <p className="text-sm text-muted-foreground">{item.institution}</p>
                                            <p className="text-xs text-muted-foreground">{item.startDate} - {item.endDate}</p>
                                            <p className="mt-2 text-sm">{item.description}</p>
                                        </div>
                                        <div className="flex gap-2">
                                            <Button size="icon" variant="ghost" onClick={() => setIsEditing(item.id)}>
                                                <Pencil className="h-4 w-4" />
                                            </Button>
                                            <Button size="icon" variant="ghost" className="text-destructive" onClick={() => handleDelete(item.id)}>
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    )
}
