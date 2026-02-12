"use client"
import { Profile } from "@/lib/types"
import RelativeLink from "@/components/ui/relative-link"
const Link = RelativeLink
import { usePathname } from "next/navigation"
import { Mail, Phone, Linkedin, GraduationCap, Globe } from "lucide-react"

export default function Footer({ profileData }: { profileData?: Profile }) {
    const pathname = usePathname()
    const isAdmin = pathname.startsWith('/admin')

    if (isAdmin || !profileData) {
        return null
    }

    return (
        <footer className="border-t py-12 px-4 md:px-6 lg:px-8 mt-auto">
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start gap-8">
                <div className="flex flex-col gap-2 max-w-md">
                    <h1 className="text-2xl font-semibold tracking-tight">{profileData.fullName}</h1>
                    <p className="text-muted-foreground leading-relaxed">
                        {profileData.designation}, {profileData.department}
                        <br />
                        {profileData.instituition}
                    </p>
                </div>

                <div className="flex flex-col gap-4">
                    <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Contact</h2>
                    <div className="flex flex-col gap-2">
                        <Link
                            href={`mailto:${profileData.email}`}
                            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                        >
                            <Mail className="w-4 h-4" />
                            <span>{profileData.email}</span>
                        </Link>
                        {profileData.phone && (
                            <div className="flex items-center gap-2 text-muted-foreground">
                                <Phone className="w-4 h-4" />
                                <span>{profileData.phone}</span>
                            </div>
                        )}
                    </div>
                </div>

                <div className="flex flex-col gap-4">
                    <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Connect</h2>
                    <div className="flex items-center gap-4">
                        {profileData.linkedinUrl && (
                            <Link
                                href={profileData.linkedinUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 rounded-full border border-border text-muted-foreground hover:text-blue-600 hover:border-blue-600 transition-all"
                                title="LinkedIn"
                            >
                                <Linkedin className="w-5 h-5" />
                            </Link>
                        )}
                        {profileData.googleScholarUrl && (
                            <Link
                                href={profileData.googleScholarUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 rounded-full border border-border text-muted-foreground hover:text-blue-400 hover:border-blue-400 transition-all"
                                title="Google Scholar"
                            >
                                <GraduationCap className="w-5 h-5" />
                            </Link>
                        )}
                    </div>
                </div>
            </div>

            <div className="max-w-6xl mx-auto mt-12 pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
                <p>© {new Date().getFullYear()} {profileData.fullName}. All rights reserved.</p>
                <div className="flex gap-6">
                    <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
                    <Link href="/about" className="hover:text-foreground transition-colors">About</Link>
                    <Link href="/work" className="hover:text-foreground transition-colors">Work</Link>
                </div>
            </div>
        </footer>
    )
}