import re
import json


def parse_cv_text(file_path):
    with open(file_path, "r", encoding="utf-8") as f:
        text = f.read()

    data = {
        "projects": [],
        "publications": [],
        "research_areas": [],
        "people": [],
        "courses": [],
        "patents": [],
        "awards": [],
    }

    # helper to clean whitespace
    def clean(s):
        if not s:
            return None
        return re.sub(r"\s+", " ", s).strip()

    lines = text.split("\n")
    current_section = None

    for i, line in enumerate(lines):
        line = line.strip()
        if not line:
            continue

        # Detect Section Headers
        if "Sponsored & Consultancy Projects" in line:
            current_section = "projects"
            continue
        elif "Graduate Theses Supervision" in line:
            current_section = "people"
            continue
        elif "Journal Publication" in line and "Selected" not in line:
            current_section = "publications"
            continue
        elif "Patents" in line and len(line) < 20:
            current_section = "patents"
            continue
        elif "Teaching Highlights" in line:
            current_section = "courses"
            continue
        elif "Awards and Honors" in line:
            current_section = "awards"
            continue
        elif "Research Interests" in line:
            current_section = "research_areas"
            continue

        # Parse based on section
        if current_section == "projects":
            if "PI:" in line or "Co-PI:" in line:
                role_match = re.search(r"(PI|Co-PI):\s*(.*)", line)
                if role_match:
                    title_candidate = role_match.group(2)
                    if i + 1 < len(lines):
                        next_line = lines[i + 1].strip()
                        if next_line and not any(
                            k in next_line
                            for k in [
                                "Funding",
                                "Agency",
                                "Amount",
                                "Duration",
                                "PI:",
                                "Co-PI:",
                            ]
                        ):
                            title_candidate += " " + next_line

                    data["projects"].append(
                        {
                            "title": clean(title_candidate),
                            "role": role_match.group(1),
                            "status": "Ongoing"
                            if "Ongoing" in line
                            else "Completed",  # Simple heuristic
                        }
                    )

        elif current_section == "people":
            if re.match(r"^\d+\.\s+", line):
                name = re.sub(r"^\d+\.\s+", "", line)
                role = "Student"
                year = "2024"  # Default
                if i + 1 < len(lines):
                    if "PhD" in lines[i + 1]:
                        role = "PhD Scholar"
                    elif "M.Tech" in lines[i + 1]:
                        role = "M.Tech Student"

                data["people"].append({"name": clean(name), "role": role, "year": year})

        elif current_section == "publications":
            if re.match(r"^\d+\.\s+", line):
                full_citation = line
                j = i + 1
                while j < len(lines):
                    nl = lines[j].strip()
                    if (
                        not nl
                        or re.match(r"^\d+\.\s+", nl)
                        or "Books" in nl
                        or "Book Chapters" in nl
                    ):
                        break
                    full_citation += " " + nl
                    j += 1

                match = re.search(r"^\d+\.\s+(.*?)\((\d{4})\)\.?\s+(.*)", full_citation)
                if match:
                    data["publications"].append(
                        {
                            "authors": clean(match.group(1)),
                            "year": int(match.group(2))
                            if match.group(2).isdigit()
                            else 2024,
                            "title": clean(match.group(3)),
                            "citation": clean(full_citation),
                        }
                    )
                else:
                    # Fallback
                    data["publications"].append(
                        {
                            "authors": "TBD",
                            "year": 2024,
                            "title": clean(full_citation),
                            "citation": clean(full_citation),
                        }
                    )

        elif current_section == "patents":
            if re.match(r"^\d+\.\s+", line):
                full_pat = line
                j = i + 1
                while j < len(lines):
                    nl = lines[j].strip()
                    if (
                        not nl
                        or re.match(r"^\d+\.\s+", nl)
                        or "Journal Publication" in nl
                    ):
                        break
                    full_pat += " " + nl
                    j += 1
                data["patents"].append(
                    {
                        "title": clean(full_pat),
                        "status": "Granted" if "Granted" in full_pat else "Filed",
                    }
                )

        elif current_section == "awards":
            if line.startswith("•"):
                title = clean(line.strip("• "))
                # Filter out short/empty
                if title and len(title) > 5 and title != "None":
                    data["awards"].append({"title": title, "year": "2024"})

        elif current_section == "research_areas":
            if line.startswith("•"):
                title = clean(line.strip("• "))
                if title:
                    data["research_areas"].append({"title": title})

    return data


def generate_typescript_file(cv_data):
    ts_content = """import { ResearchArea, Publication, Project, Course, Education, WorkExperience, Patent, Award, Person as DbPerson } from "@/lib/db/schema";

export interface ExtendedResearchArea extends Omit<ResearchArea, 'date'> {
    content: string | null;
    hasContent: boolean | null;
    date?: string | null;
    category: string | null;
    gradient: string;
}

export const researchAreasData: ExtendedResearchArea[] = [
"""

    # Generate Research Areas from CV
    ra_id = 1
    gradients = [
        "from-pink-300 via-purple-300 to-indigo-400",
        "from-cyan-200 via-cyan-400 to-blue-500",
        "from-yellow-200 via-orange-300 to-red-400",
        "from-green-200 via-emerald-300 to-teal-400",
    ]

    for ra in cv_data["research_areas"]:
        slug = ra["title"].lower().replace(" ", "-").replace(".", "")
        gradient = gradients[(ra_id - 1) % len(gradients)]
        ts_content += f"""    {{
        id: {ra_id},
        profileId: 1,
        title: '{ra["title"]}',
        description: '{ra["title"]}',
        slug: '{slug}',
        hasContent: false, 
        date: 'Ongoing',
        category: 'research area',
        gradient: '{gradient}',
        image: null,
        featured: false,
        content: null
    }},
"""
        ra_id += 1

    ts_content += "];\n\n"

    ts_content += "export interface ExtendedPublication extends Omit<Publication, 'date'> {\n    category: string | null;\n    date: string | null;\n    description: string | null;\n}\n\n"

    ts_content += "export const publicationsData: ExtendedPublication[] = [\n"

    # Generate Publications
    pid = 1
    for p in cv_data["publications"]:
        title = p["title"].replace("'", "\\'")
        authors = p["authors"].replace("'", "\\'")
        # Truncate title or make description long?
        desc = p["citation"].replace("'", "\\'") if "citation" in p else title

        ts_content += f"""    {{
        id: {pid},
        profileId: 1,
        title: '{title}',
        authors: '{authors}',
        year: {p["year"]},
        link: "#",
        category: 'publications',
        date: '{p["year"]}',
        description: '{desc}', 
        featured: false
    }},
"""
        pid += 1

    ts_content += "];\n\n"

    # PATENTS
    ts_content += "export const patentsData: Patent[] = [\n"
    pat_id = 1
    for p in cv_data["patents"]:
        title = p["title"].replace("'", "\\'")
        ts_content += f"""    {{
        id: {pat_id},
        profileId: 1,
        title: '{title}',
        applicationNumber: '',
        patentNumber: '',
        status: '{p["status"]}',
        year: '2024',
        inventors: 'Babji Srinivasan et al.'
    }},
"""
        pat_id += 1
    ts_content += "];\n\n"

    # AWARDS
    ts_content += "export const awardsData: Award[] = [\n"
    aid = 1
    seen_awards = set()
    for a in cv_data["awards"]:
        title = a["title"].replace("'", "\\'")
        if title in seen_awards:
            continue
        seen_awards.add(title)

        ts_content += f"""    {{
        id: {aid},
        profileId: 1,
        title: '{title}',
        year: '{a["year"]}',
        organization: '',
        description: ''
    }},
"""
        aid += 1
    ts_content += "];\n\n"

    # PROJECTS
    ts_content += "export interface ExtendedProject extends Omit<Project, 'startDate' | 'endDate'> {\n    date: string | null;\n}\n\n"
    ts_content += "export const projectsData: ExtendedProject[] = [\n"
    proj_id = 1
    for p in cv_data["projects"]:
        title = p["title"].replace("'", "\\'")
        role = p["role"]
        ts_content += f"""    {{
        id: {proj_id},
        profileId: 1,
        title: '{title}',
        category: 'funded projects',
        date: 'Ongoing',
        description: '{role}',
        fundingAgency: null,
        status: '{p["status"]}',
        role: '{role}',
        budget: null,
        link: '#',
        featured: false,
        hasContent: false,
        content: null
    }},
"""
        proj_id += 1
    ts_content += "];\n\n"

    # CONTENT ITEM
    ts_content += """export type ContentItem = {
    id: number | string;
    title: string;
    category: string | null;
    date: string | null;
    description: string | null;
    link?: string | null;
    slug?: string;
    authors?: string;
};

export const allContentData: ContentItem[] = [
    ...researchAreasData.map(item => ({
        id: `work-${item.id}`,
        title: item.title,
        category: item.category || 'Research Area',
        date: item.date || '2025',
        description: item.description,
        slug: item.slug,
        link: `/work/${item.slug}`
    })),
    ...publicationsData.map(item => ({
        id: `pub-${item.id}`,
        title: item.title,
        category: item.category,
        date: item.date,
        description: item.description,
        link: item.link,
        authors: item.authors
    })),
     ...projectsData.map(item => ({
        id: `proj-${item.id}`,
        title: item.title,
        category: item.category,
        date: item.date,
        description: item.description,
        link: item.link
    })),
    ...patentsData.map(item => ({
        id: `pat-${item.id}`,
        title: item.title,
        category: 'patent',
        date: item.year,
        description: item.status,
        link: '#'
    }))
];

export interface Person {
    id: number;
    profileId: number;
    name: string;
    role: string; 
    year: string; 
    bio: string;
    link?: string;
    slug: string;
    content?: string;
    image?: string;
}

export const peopleData: Person[] = [
"""

    peop_id = 1
    for p in cv_data["people"]:
        name = p["name"].replace("'", "\\'")
        slug = name.lower().replace(" ", "-").replace(".", "")
        ts_content += f"""    {{
        id: {peop_id},
        profileId: 1,
        name: "{name}",
        role: "{p["role"]}",
        year: "{p["year"]} - Present",
        bio: "",
        link: "#",
        slug: "{slug}",
        image: "/placeholder-user.jpg",
        content: ""
    }},
"""
        peop_id += 1
    ts_content += "];\n"

    print(ts_content)


if __name__ == "__main__":
    data = parse_cv_text("documents/cv_new.txt")
    generate_typescript_file(data)
