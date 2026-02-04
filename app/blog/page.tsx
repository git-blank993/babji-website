import WorkList, { ContentItem } from "@/components/work-list";
import { getBlogs } from "@/lib/actions";

export default async function BlogPage() {
    const blogs = await getBlogs();

    const data: ContentItem[] = blogs.map(post => ({
        id: `blog-${post.id}`,
        title: post.title,
        category: post.category,
        date: post.date,
        description: post.description,
        link: `/blog/${post.slug}`
    }));

    return <WorkList initialData={data} title="Blog" />;
}
