import { BlogForm } from "@/components/admin/blog-form"

export default function NewBlogPage() {
    return (
        <div className="space-y-4">
            <h1 className="text-2xl font-bold tracking-tight">New Blog Post</h1>
            <BlogForm />
        </div>
    )
}
