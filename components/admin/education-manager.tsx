"use client"

import { useState } from "react"
import { Education } from "@/lib/db/schema"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { createEducation, deleteEducation, updateEducation, updateEducationOrder } from "@/lib/actions"
import { toast } from "sonner"
import { ArrowUp, ArrowDown, Trash2, Pencil, Plus } from "lucide-react"

export function EducationManager({ initialData }: { initialData: Education[] }) {
    const [items, setItems] = useState(initialData)
    const [isEditing, setIsEditing] = useState<number | null>(null)
    const [newItem, setNewItem] = useState<Partial<Education>>({})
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
            await updateEducationOrder(updatedItems.map(i => ({ id: i.id, displayOrder: i.displayOrder })))
            toast.success("Order updated")
        } catch {
            toast.error("Failed to update order")
        }
    }

    const handleDelete = async (id: number) => {
        if (!confirm("Are you sure?")) return
        try {
            await deleteEducation(id)
            setItems(items.filter(i => i.id !== id))
            toast.success("Deleted successfully")
        } catch {
            toast.error("Failed to delete")
        }
    }

    const handleSaveNew = async () => {
        if (!newItem.degree || !newItem.institution || !newItem.yearStart || !newItem.yearEnd) {
            toast.error("Please fill all required fields")
            return
        }
        try {
            await createEducation({
                degree: newItem.degree,
                institution: newItem.institution,
                yearStart: newItem.yearStart,
                yearEnd: newItem.yearEnd,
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

    const handleUpdate = async (id: number, data: Partial<Education>) => {
        try {
            await updateEducation(id, data)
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
                <h2 className="text-2xl font-bold">Education</h2>
                <Button onClick={() => setIsAdding(!isAdding)}><Plus className="mr-2 h-4 w-4" /> Add Education</Button>
            </div>

            {isAdding && (
                <Card>
                    <CardHeader><CardTitle>Add New Education</CardTitle></CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label>Degree</Label>
                                <Input value={newItem.degree || ''} onChange={e => setNewItem({ ...newItem, degree: e.target.value })} />
                            </div>
                            <div className="space-y-2">
                                <Label>Institution</Label>
                                <Input value={newItem.institution || ''} onChange={e => setNewItem({ ...newItem, institution: e.target.value })} />
                            </div>
                            <div className="space-y-2">
                                <Label>Start Year</Label>
                                <Input value={newItem.yearStart || ''} onChange={e => setNewItem({ ...newItem, yearStart: e.target.value })} />
                            </div>
                            <div className="space-y-2">
                                <Label>End Year</Label>
                                <Input value={newItem.yearEnd || ''} onChange={e => setNewItem({ ...newItem, yearEnd: e.target.value })} />
                            </div>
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
                                                <Label>Degree</Label>
                                                <Input defaultValue={item.degree} onChange={e => item.degree = e.target.value} />
                                            </div>
                                            <div className="space-y-2">
                                                <Label>Institution</Label>
                                                <Input defaultValue={item.institution} onChange={e => item.institution = e.target.value} />
                                            </div>
                                            <div className="space-y-2">
                                                <Label>Start Year</Label>
                                                <Input defaultValue={item.yearStart} onChange={e => item.yearStart = e.target.value} />
                                            </div>
                                            <div className="space-y-2">
                                                <Label>End Year</Label>
                                                <Input defaultValue={item.yearEnd} onChange={e => item.yearEnd = e.target.value} />
                                            </div>
                                        </div>
                                        <div className="flex gap-2">
                                            <Button onClick={() => handleUpdate(item.id, {
                                                degree: item.degree,
                                                institution: item.institution,
                                                yearStart: item.yearStart,
                                                yearEnd: item.yearEnd
                                            })}>Save</Button>
                                            <Button variant="outline" onClick={() => setIsEditing(null)}>Cancel</Button>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="flex justify-between">
                                        <div>
                                            <h3 className="font-bold">{item.degree}</h3>
                                            <p className="text-sm text-muted-foreground">{item.institution}</p>
                                            <p className="text-xs text-muted-foreground">{item.yearStart} - {item.yearEnd}</p>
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
