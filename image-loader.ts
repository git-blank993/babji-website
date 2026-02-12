'use client'

export default function myImageLoader({ src, width, quality }: { src: string, width: number, quality?: number }) {
    if (src.startsWith('http') || src.startsWith('https')) {
        return src
    }
    return `.${src.startsWith('/') ? src : `/${src}`}`
}
