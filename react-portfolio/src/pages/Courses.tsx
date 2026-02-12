import WorkList, { type ContentItem } from "@/components/work-list";
import { type Course } from "@/types";
import coursesJson from "@/data/courses.json";

export default function Courses() {
    const courses = coursesJson as unknown as Course[];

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
