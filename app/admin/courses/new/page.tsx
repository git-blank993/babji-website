import { CourseForm } from "@/components/admin/course-form"

export default function NewCoursePage() {
    return (
        <div className="space-y-4">
            <h1 className="text-2xl font-bold tracking-tight">New Course</h1>
            <CourseForm />
        </div>
    )
}
