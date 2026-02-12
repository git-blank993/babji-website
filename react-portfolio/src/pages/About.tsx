import { type Profile, type WorkExperience, type Education, type ResearchArea, type Course } from "@/types";
import RelativeLink from "@/components/ui/relative-link";
import { Button } from "@/components/ui/button";
import profileJson from "@/data/profile.json";
import workExperienceJson from "@/data/work-experience.json";
import educationJson from "@/data/education.json";
import researchAreasJson from "@/data/research-areas.json";
import coursesJson from "@/data/courses.json";

const Link = RelativeLink;

const AboutProfileComponent = ({ data }: { data: Profile }) => {
    return (
        <section id="profile" className="flex flex-col gap-6">
            <img
                className="w-full aspect-video object-cover rounded-lg"
                src={data.aboutImage || "placeholder.jpg"}
                alt="Prof.Babji Srinivasan and his team"
                width={800}
                height={400}
            />
            <div className="flex flex-col gap-4">
                <p className="text-lg leading-relaxed whitespace-pre-line">{data.aboutBio}</p>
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
                        <Link href={`/work/${area.slug}`} className="text-blue-500 hover:underline text-sm font-medium">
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
                {data.slice(0, 3).map((course, index) => (
                    <div key={index} className="flex flex-col gap-2">
                        <h3 className="text-lg tracking-tight">{course.title}</h3>
                        <p className="text-muted-foreground">{course.description}</p>
                    </div>
                ))}
            </div>
            <Link href="/courses">
                <Button className="text-blue-400 text-left w-fit p-0" variant={"link"}>View More</Button>
            </Link>
        </section>
    )
}

export default function About() {
    const profileData = (profileJson as unknown as Profile[])[0];
    const workExperienceData = workExperienceJson as unknown as WorkExperience[];
    const educationData = educationJson as unknown as Education[];
    // Fix: Filter research areas that have content/page OR all? 
    // The original code uses `getResearchAreas()`.
    const researchAreasData = researchAreasJson as unknown as ResearchArea[];
    const coursesData = coursesJson as unknown as Course[];

    if (!profileData) return <div>Profile not found</div>;

    return (
        <div className="container flex flex-col gap-16 mx-auto py-12 max-w-4xl">
            <AboutProfileComponent data={profileData} />
            <WorkExperienceComponent data={workExperienceData} />
            <EducationComponent data={educationData} />
            <ResearchAreasComponent data={researchAreasData} />
            <CoursesComponent data={coursesData} />
        </div>
    );
}
