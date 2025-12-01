import Image from "next/image";
import type { Profile, WorkExperience, Education, ResearchArea, Course } from "@/lib/db/schema";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { getProfile } from "@/lib/actions";

const AboutProfileComponent = ({ data }: { data: Profile }) => {
    return (
        <section id="profile" className="flex flex-col gap-6">
            <Image
                className="w-full aspect-video object-cover rounded-lg"
                src={data.aboutImage || "/placeholder.jpg"}
                alt="Prof.Babji Srinivasan Hero Picture"
                width={800}
                height={400}
            />
            <div className="flex flex-col gap-4">
                <p className="text-lg leading-relaxed">{data.shortBio}</p>
                <p className="text-lg leading-relaxed">{data.aboutBio}</p>
            </div>
        </section>
    )
}

const WorkExperienceComponent = ({ data }: { data: WorkExperience[] }) => {
    return (
        <section id="work" className="flex flex-col gap-6">
            <h2 className="text-3xl font-medium tracking-tight">Work</h2>
            <div className="flex flex-col gap-8">
                {data.map((work, index) => (
                    <div key={index} className="flex flex-col md:flex-row justify-between md:items-start gap-2">
                        <div className="flex flex-col gap-1">
                            <h3 className="text-lg  tracking-tight">{work.title}</h3>
                            <p className="text-sm text-muted-foreground">{work.description}</p>
                        </div>
                        <div className="flex flex-col md:items-end gap-1">
                            <p className="text-sm font-medium">{work.startDate} {work.endDate ? ` - ${work.endDate}` : ''}</p>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <span>{work.institution}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}

const EducationComponent = ({ data }: { data: Education[] }) => {
    return (
        <section id="education" className="flex flex-col gap-6">
            <h2 className="text-3xl font-medium tracking-tight">Education</h2>
            <div className="flex flex-col gap-8">
                {data.map((edu, index) => (
                    <div key={index} className="flex flex-col md:flex-row justify-between md:items-start gap-2">
                        <div className="flex flex-col gap-1">
                            <h3 className="text-lg tracking-tight">{edu.degree}</h3>
                        </div>
                        <div className="flex flex-col md:items-end gap-1">
                            <p className="text-sm font-medium">{edu.yearStart} - {edu.yearEnd}</p>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <span>{edu.institution}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}

const ResearchAreasComponent = ({ data }: { data: ResearchArea[] }) => {
    return (
        <section id="research-areas" className="flex flex-col gap-6">
            <h2 className="text-3xl font-medium tracking-tight">Research Areas</h2>
            <div className="flex flex-col gap-8">
                {data.map((area, index) => (
                    <div key={index} className="flex flex-col gap-2">
                        <h3 className="text-lg tracking-tight">{area.title}</h3>
                        <p className="text-muted-foreground">{area.description}</p>
                        <Link href={`/research/${area.slug}`} className="text-blue-500 hover:underline text-sm font-medium">
                            Learn More
                        </Link>
                    </div>
                ))}
            </div>
        </section>
    )
}

const CoursesComponent = ({ data }: { data: Course[] }) => {
    return (
        <section id="courses" className="flex flex-col gap-6">
            <h2 className="text-3xl font-medium tracking-tight">Courses</h2>
            <div className="flex flex-col gap-8">
                {data.map((course, index) => (
                    <div key={index} className="flex flex-col gap-2">
                        <h3 className="text-lg tracking-tight">{course.title}</h3>
                        <p className="text-muted-foreground">{course.description}</p>
                        <Link href="#" className="text-blue-500 hover:underline text-sm font-medium">
                            Learn More
                        </Link>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default async function AboutPage() {
    const profileData = await getProfile();

    if (!profileData) return <div>Profile not found</div>;


    const workExperienceData: WorkExperience[] = [
        {
            id: 1,
            profileId: 1,
            title: 'Professor',
            institution: 'Indian Institute of Technology Madras',
            startDate: 'XXX',
            endDate: 'Present',
            description: 'Applied Mechanics',
            location: null
        },
        {
            id: 2,
            profileId: 1,
            title: 'Assistant Professor',
            institution: 'Indian Institute of Technology Madras',
            startDate: 'July 2020',
            endDate: 'XXX',
            description: 'Applied Mechanics',
            location: null
        },
        {
            id: 3,
            profileId: 1,
            title: 'Assistant Professor',
            institution: 'Indian Institute of Technology Gandhinagar',
            startDate: 'December 2012',
            endDate: 'July 2020',
            description: 'Chemical Engineering',
            location: null
        },
        {
            id: 4,
            profileId: 1,
            title: 'Visiting Assistant Professor',
            institution: 'Columbia University, New York',
            startDate: 'Summer 2014',
            endDate: '',
            description: 'Applied Mechanics',
            location: null
        },
        {
            id: 5,
            profileId: 1,
            title: 'Postdoctoral Research Scientist',
            institution: 'Columbia University, New York',
            startDate: 'January 2012',
            endDate: 'November 2012',
            description: 'Applied Mechanics',
            location: null
        }
    ];


    const educationData: Education[] = [
        {
            id: 1,
            profileId: 1,
            degree: 'PhD, Chemical Engineering',
            institution: 'Texas Tech University',
            yearStart: 'August 2008',
            yearEnd: 'May 2011',
            location: null
        },
        {
            id: 2,
            profileId: 1,
            degree: 'M.S., Chemical Engineering',
            institution: 'Indian Institute of Technology Madras',
            yearStart: 'August 2005',
            yearEnd: 'May 2008',
            location: null
        },
        {
            id: 3,
            profileId: 1,
            degree: 'B.Tech., Instrumentation and Control',
            institution: 'Madras Institute of Technology',
            yearStart: 'August 2001',
            yearEnd: 'May 2005',
            location: null
        }
    ];

    const researchAreasData: ResearchArea[] = [
        {
            id: 1,
            profileId: 1,
            title: 'Cognitive systems engineering',
            description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.',
            slug: 'cognitive-systems-engineering',
            content: null,
            hasContent: false,
            date: null,
            category: null,
            image: null,
            featured: false
        },
        {
            id: 2,
            profileId: 1,
            title: 'Behavioral informatics (hardware development, instrumentation and analytics)',
            description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.',
            slug: 'behavioral-informatics',
            content: null,
            hasContent: false,
            date: null,
            category: null,
            image: null,
            featured: false
        },
        {
            id: 3,
            profileId: 1,
            title: 'Human cyber-physical systems',
            description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.',
            slug: 'human-cyber-physical-systems',
            content: null,
            hasContent: false,
            date: null,
            category: null,
            image: null,
            featured: false
        }
    ];

    const coursesData: Course[] = [
        {
            id: 1,
            profileId: 1,
            title: 'Probability and Random Processes',
            description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.',
            link: null,
            content: null
        },
        {
            id: 2,
            profileId: 1,
            title: 'Applied Multivariate Data Analysis',
            description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.',
            link: null,
            content: null
        },
        {
            id: 3,
            profileId: 1,
            title: 'Design of Experiments',
            description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.',
            link: null,
            content: null
        }
    ];

    return (
        <main className="container flex flex-col gap-16 mx-auto py-12 max-w-4xl">
            <AboutProfileComponent data={profileData} />
            <WorkExperienceComponent data={workExperienceData} />
            <EducationComponent data={educationData} />
            <ResearchAreasComponent data={researchAreasData} />
            <CoursesComponent data={coursesData} />

        </main>
    );
}
