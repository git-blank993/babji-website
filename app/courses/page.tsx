import CoursesClient from "@/components/courses-client";
import { getCourses } from "@/lib/actions";

export default async function CoursesPage() {
    const courses = await getCourses();
    return <CoursesClient initialData={courses} />;
}
