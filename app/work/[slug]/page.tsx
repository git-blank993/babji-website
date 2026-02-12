
import { notFound } from "next/navigation"
import Image from "next/image"
import { getResearchAreaBySlug, getResearchAreas } from "@/lib/actions"

export async function generateStaticParams() {
    const items = await getResearchAreas()
    return items.map((item) => ({
        slug: item.slug,
    }))
}

export default async function WorkItemPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params
    const item = await getResearchAreaBySlug(slug)

    if (!item) return notFound()

    return (
        <main className="container mx-auto py-12 px-4 md:px-6 max-w-4xl">
            <div className="space-y-16">
                <div className="space-y-2 text-center">
                    <h1 className="text-4xl font-bold tracking-tight">{item.title}</h1>
                </div>

                {item.image && (
                    <div className="relative aspect-video w-full overflow-hidden rounded-lg border">
                        <Image
                            src={item.image}
                            alt={item.title}
                            fill
                            className="object-cover"
                        />
                    </div>
                )}

                <div className="prose dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: item.content || "" }} />
            </div>
        </main>
    )
}
