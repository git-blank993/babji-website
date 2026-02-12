import WorkList, { type ContentItem } from "@/components/work-list";
import { type Person } from "@/types";
import peopleJson from "@/data/people.json";

export default function People() {
    const people = peopleJson as unknown as Person[];

    const data: ContentItem[] = people.map(person => ({
        id: `person-${person.id}`,
        title: person.name,
        category: person.role,
        date: person.year,
        description: person.bio,
        // link: `/people/${person.slug}`
    }));

    return <WorkList initialData={data} title="People" filterType="dropdown" />;
}
