import WorkList, { ContentItem } from "@/components/work-list";
import { getCourses } from "@/lib/actions";

export default async function CoursesPage() {
    const courses = await getCourses();

    const data: ContentItem[] = courses.map(course => ({
        id: `course-${course.id}`,
        title: course.title,
        category: course.category || "Course",
        date: `${course.semester || ""} ${course.year || ""}`.trim(),
        description: course.description,
        link: course.link
    }));

    return <WorkList initialData={data} title="Courses" />;
}
