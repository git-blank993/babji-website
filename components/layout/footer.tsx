"use client"
import { Profile } from "@/lib/db/schema"
import Link from "next/link"
import { usePathname } from "next/navigation"

export default function Footer() {
    const pathname = usePathname()
    const isAdmin = pathname.startsWith('/admin')
    const profileData: Profile = {
        id: 1,
        fullName: 'Babji Srinivasan',
        email: 'babji.srinivasan@iitm.ac.in',
        designation: 'Professor',
        department: 'Applied Mechanics',
        instituition: 'IIT Madras',
        phone: '044-2257-4055',
        shortBio: 'Prof. Babji Srinivasan received his B.Tech degree in Instrumentation and control engineering from Madras Institute of Technology, Chennai, India. In 2008, he received the Master\'s degree in chemical engineering from the Indian Institute of Technology Madras, Chennai, India. He then started his doctoral work at the department of chemical engineering at Texas Tech University, Lubbock, TX, USA and received his doctorate in 2011.',
        longBio: 'In 2012, he joined the Indian Institute of Technology Gandhinagar, India as an Assistant Professor at the departments of chemical and electrical engineering. In 2020, Prof. Babji joined the Indian Institute of Technology Madras as an Associate Professor in the department of applied mechanics, IITM. His research interests include cognitive systems engineering, behavioural informatics and human cyber-physical systems.',
        profilePhotoUrl: '/profile.jpeg', // Placeholder
        heroPhotoUrl: '/hero.jpeg', // Placeholder
        linkedinUrl: 'https://linkedin.com',
        googleScholarUrl: 'https://scholar.google.com',
        cvLink: null,
        lastUpdated: new Date(),
    }
    if (!isAdmin) {
        return <footer className="flex flex-col md:flex-row justify-between items-start md:items-center border-t p-4 md:p-6 lg:p-8">
            <div className="flex flex-col">
                <h1 className="text-2xl font-medium">{profileData.fullName}</h1>
                <p>{profileData.designation}, {profileData.department}, {profileData.instituition}</p>
            </div>
            <div className="flex flex-col">
                <Link href={`mailto:${profileData.email}`}>{profileData.email}</Link>
                <p>{profileData.phone}</p>
            </div>
        </footer>
    }
}