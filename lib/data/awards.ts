import { Award } from "@/lib/db/schema";

export const awardsData: Award[] = [
    {
        id: 1,
        profileId: 1,
        title: "Distinguished Alumnus Award",
        organization: "Madras Institute of Technology, Chennai",
        year: "2024",
        description: "Given for outstanding achievements.",
        displayOrder: 1
    },
    {
        id: 2,
        profileId: 1,
        title: "KR Award & IR Award",
        organization: "IIT Madras",
        year: "2023",
        description: "Guided recipient of the KR Award and IR Award at IIT Madras.",
        displayOrder: 2
    },
    {
        id: 3,
        profileId: 1,
        title: "Young Faculty Recognition Award (YFRA)",
        organization: "IIT Madras",
        year: "2022",
        description: "The award is given to young faculty within 40 years for teaching and research work carried out in the institute.",
        displayOrder: 3
    },
    {
        id: 4,
        profileId: 1,
        title: "INSPIRE Faculty Award",
        organization: "Department of Science and Technology, Government of India",
        year: "2014",
        description: "Duration 2014-2019. This award is given to faculty group of IITM.",
        displayOrder: 4
    },
    {
        id: 5,
        profileId: 1,
        title: "Best Section Paper",
        organization: "AIChE 2012 Conference, Pittsburgh, USA",
        year: "2012",
        description: "Best section paper award.",
        displayOrder: 5
    }
];
