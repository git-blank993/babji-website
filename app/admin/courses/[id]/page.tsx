import { CourseForm } from "@/components/admin/course-form"
import { getCourse } from "@/lib/actions"
import { notFound } from "next/navigation"

export default async function EditCoursePage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    const course = await getCourse(parseInt(id))
    if (!course) return notFound()

    return (
        <div className="space-y-4">
            <h1 className="text-2xl font-bold tracking-tight">Edit Course</h1>
            <CourseForm initialData={course} />
        </div>
    )
}
