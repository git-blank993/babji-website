export default function Placeholder({ title }: { title: string }) {
    return (
        <div className="container py-8">
            <h1 className="text-3xl font-bold mb-4">{title}</h1>
            <p>Content for {title} coming soon...</p>
        </div>
    );
}
