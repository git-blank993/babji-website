import BlogClient from "@/components/blog-client";
import { getBlogs } from "@/lib/actions";

export default async function BlogPage() {
    const blogs = await getBlogs();
    return <BlogClient initialData={blogs} />;
}
