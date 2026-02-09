import { getBlogBySlug, getBlogs } from "@/lib/actions"
import { notFound } from "next/navigation"

export async function generateStaticParams() {
    const posts = await getBlogs()
    return posts.map((post) => ({
        slug: post.slug,
    }))
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params
    const post = await getBlogBySlug(slug)

    if (!post) return notFound()

    return (
        <main className="container mx-auto py-12 px-4 md:px-6 max-w-3xl">
            <article className="space-y-8">
                <div className="space-y-4 text-center">
                    <h1 className="text-4xl font-bold tracking-tight">{post.title}</h1>
                    <div className="flex items-center justify-center gap-2 text-muted-foreground">
                        <span>{post.category}</span>
                        <span>•</span>
                        <span>{post.date}</span>
                    </div>
                </div>

                <div className="prose dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: post.content }} />
            </article>
        </main>
    )
}
