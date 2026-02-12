import RelativeLink from "@/components/ui/relative-link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
    return (
        <div className="container mx-auto py-24 px-4 flex flex-col items-center justify-center text-center gap-4">
            <h1 className="text-6xl font-extrabold tracking-tighter">404</h1>
            <h2 className="text-3xl font-medium">Page Not Found</h2>
            <p className="text-muted-foreground max-w-md">
                The page you are looking for doesn't exist or has been moved.
            </p>
            <RelativeLink href="/">
                <Button>Return to Home</Button>
            </RelativeLink>
        </div>
    );
}
