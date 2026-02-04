import WorkList, { ContentItem } from "@/components/work-list";
import { getPeople } from "@/lib/actions";

export default async function PeoplePage() {
    const people = await getPeople();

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
