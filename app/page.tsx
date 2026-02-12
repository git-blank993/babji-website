import Image from "next/image";
import type { Profile, Project, Publication, ResearchArea } from "@/lib/types";
// import Link from "next/link";
import RelativeLink from "@/components/ui/relative-link";
const Link = RelativeLink;
import { Button } from "@/components/ui/button";
import { getProfile, getProjects, getPublications, getResearchAreas } from "@/lib/actions";

const ProfileComponent = ({ data }: { data: Profile }) => {
  if (!data) return null;
  return (
    <section id="profile" className="flex flex-col md:flex-row gap-6">
      <Image className="aspect-square w-full md:w-fit object-cover rounded-xl" src={data.profilePhotoUrl || "/placeholder.jpg"} alt={`${data.fullName} Profile Picture`} width={200} height={200} />
      <div className="flex flex-col gap-4">
        <div className="flex flex-col">
          <h1 className="text-2xl font-medium tracking-tighter">{data.fullName}</h1>
          <p className="">
            {data.designation}, {data.department}
          </p>
          <p>{data.instituition}</p>
        </div>
        <p>{data.shortBio}</p>
      </div>
    </section>
  )
}

const RecentWorkComponent = ({ data }: { data: (Project | (ResearchArea & { type: 'research-area' }))[] }) => {
  if (!data || data.length === 0) return null;
  return (
    <section id="recent-work" className="flex flex-col gap-6">
      <h2 className="text-3xl font-medium tracking-tight">Recent Work</h2>
      <div className="flex flex-col gap-8">
        {data.map((item) => (
          <div key={`${'type' in item ? 'ra' : 'proj'}-${item.id}`} className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              {'fundingAgency' in item && item.fundingAgency && <small>{item.fundingAgency}</small>}
              {'fundingAgency' in item && item.fundingAgency && <div className="w-1 h-1 rounded-full bg-foreground" />}
              <small>{'status' in item ? item.status : 'Research Area'}</small>
              {/* {item.date && 'startDate' in item && <div className="w-1 h-1 rounded-full bg-foreground" />} */}
              {
                'fundingAgency' in item && item.date && <div className="w-1 h-1 rounded-full bg-foreground" />
              }
              {
                'fundingAgency' in item && item.date && <div className="flex gap-1"> <small>{item.date}</small> </div>
              }
              <div className="flex gap-1">
                <small>{'startDate' in item ? item.startDate : (item.date || 'Present')}</small>
                {'endDate' in item && item.endDate && <small>{` - ${item.endDate}`}</small>}
              </div>
            </div>
            <h3 className="text-xl tracking-tighter">{item.title}</h3>
            <p className="text-muted-foreground">{item.description}</p>
            {
              ('link' in item && item.link && item.link !== "#") ? (
                <Link href={item.link!}>
                  <Button className="text-blue-400 px-0" variant={"link"}>Learn More</Button>
                </Link>
              ) : ('slug' in item && item.slug && item.slug !== "#") ? (
                <Link href={`/work/${item.slug}`}>
                  <Button className="text-blue-400 px-0" variant={"link"}>Learn More</Button>
                </Link>
              ) : null
            }
          </div>
        ))}
      </div>
    </section>
  )
}


const PublicationsComponent = ({ data }: { data: Publication[] }) => {
  if (!data || data.length === 0) return null;
  return (
    <section id="publications" className="flex flex-col gap-6">
      <h2 className="text-3xl font-medium tracking-tight">Publications</h2>
      <div className="flex flex-col gap-8">
        {data.map((publication) => (
          <Link rel="noopener noreferrer" key={publication.id} href={publication.link || ""}>
            <div className="flex flex-col gap-2 p-4 hover:shadow border rounded-lg">
              <small>{publication.year}</small>
              <h3 className="text-xl tracking-tighter">{publication.title}</h3>
              <p className="text-sm text-muted-foreground">{publication.authors}</p>
            </div></Link>
        ))}
      </div>
      <Link href={"/work/publications"}><Button className="text-blue-400 text-left w-fit" variant={"link"}>View More</Button></Link>
    </section>
  )
}

export default async function HomePage() {
  const profileData = await getProfile();
  const allProjects = await getProjects();
  const allPublications = await getPublications();
  const allResearchAreas = await getResearchAreas();

  const featuredProjects = allProjects.filter((p: Project) => p.featured);
  const ongoingWork = allResearchAreas.filter((ra: ResearchArea) => ra.featured).map(ra => ({ ...ra, type: 'research-area' as const }));

  // Combine and sort by date (assuming newer first, but date formats might vary, so just concatenating for now or sorting if possible)
  // For now, just concatenating: Projects first, then Research Area
  const recentWorkData = [...featuredProjects, ...ongoingWork];

  const publicationsData = allPublications.filter((p: Publication) => p.featured);

  return (
    <main className=" container flex flex-col gap-16 mx-auto py-12 max-w-6xl">
      {/* Header Section */}
      {profileData && <ProfileComponent data={profileData} />}
      <RecentWorkComponent data={recentWorkData} />
      <PublicationsComponent data={publicationsData} />
    </main>
  );
}