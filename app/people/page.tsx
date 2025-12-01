import PeopleClient from "@/components/people-client";
import { getPeople } from "@/lib/actions";

export default async function PeoplePage() {
    const people = await getPeople();
    return <PeopleClient initialData={people} />;
}
