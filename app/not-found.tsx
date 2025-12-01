import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function NotFound() {
    return (
        <div className='flex min-h-[80vh] flex-col gap-4 justify-center items-center'>
            <h1 className='text-9xl tracking-tighter font-bold'>404</h1>
            <h2 className='font-semibold tracking-tight'>Page Not Found</h2>
            <p>Could not find requested resource</p>
            <Link href="/">
                <Button className='text-blue-400 hover:text-white hover:bg-blue-400 hover:border-blue-400' variant={"outline"}>Return Home</Button>
            </Link>
        </div>
    )
}