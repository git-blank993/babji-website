

export async function generateStaticParams() {
    return [{ id: '1' }]
}

export default async function EditBlogPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    return <div>Blog {id}</div>
}
