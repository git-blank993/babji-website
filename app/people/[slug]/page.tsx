
import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Linkedin } from "lucide-react"
import { getPeople, getPersonBySlug } from "@/lib/actions"

export async function generateStaticParams() {
    const people = await getPeople()
    return people.map((person) => ({
        slug: person.slug,
    }))
}

export default async function PersonPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params
    const person = await getPersonBySlug(slug)

    if (!person) return notFound()

    return (
        <main className="container mx-auto py-12 px-4 md:px-6 max-w-4xl">
            <div className="grid gap-8 md:grid-cols-[300px_1fr]">
                <div className="space-y-6">
                    <div className="relative aspect-square w-full overflow-hidden rounded-xl border bg-muted">
                        {person.image ? (
                            <Image
                                src={person.image}
                                alt={person.name}
                                fill
                                className="object-cover"
                            />
                        ) : (
                            <div className="absolute inset-0 flex items-center justify-center text-4xl font-medium text-muted-foreground">
                                {person.name.charAt(0)}
                            </div>
                        )}
                    </div>
                    <div className="space-y-2">
                        <h1 className="text-2xl font-bold">{person.name}</h1>
                        <div className="text-muted-foreground">
                            <p>{person.role}</p>
                            <p>{person.year}</p>
                        </div>
                    </div>
                    {person.link && (
                        <Link href={person.link} target="_blank">
                            <Button className="w-full gap-2" variant="outline">
                                <Linkedin className="h-4 w-4" />
                                Connect
                            </Button>
                        </Link>
                    )}
                </div>

                <div className="space-y-8">
                    <div className="space-y-4">
                        <h2 className="text-2xl font-bold tracking-tight">Biography</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            {person.bio}
                        </p>
                    </div>

                    {person.content && (
                        <div className="space-y-4">
                            <h2 className="text-2xl font-bold tracking-tight">Details</h2>
                            <div className="prose dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: person.content }} />
                        </div>
                    )}
                </div>
            </div>
        </main>
    )
}
