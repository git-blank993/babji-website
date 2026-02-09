import { CourseForm } from "@/components/admin/course-form"
import { getCourse, getCourses } from "@/lib/actions"
import { notFound } from "next/navigation"

export async function generateStaticParams() {
    const items = await getCourses()
    return items.map((item) => ({
        id: String(item.id),
    }))
}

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
