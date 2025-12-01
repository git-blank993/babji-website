import { BlogForm } from "@/components/admin/blog-form"
import { getBlog } from "@/lib/actions"
import { notFound } from "next/navigation"

export default async function EditBlogPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    const post = await getBlog(parseInt(id))
    if (!post) return notFound()

    return (
        <div className="space-y-4">
            <h1 className="text-2xl font-bold tracking-tight">Edit Blog Post</h1>
            <BlogForm initialData={post} />
        </div>
    )
}
