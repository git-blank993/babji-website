import { WorkExperience } from "@/lib/db/schema";

export const workExperienceData: WorkExperience[] = [
    {
        id: 0,
        profileId: 1,
        title: "Professor",
        institution: "Indian Institute of Technology Madras",
        location: "Chennai, India",
        startDate: "NaN",
        endDate: "Present",
        description: "Department of Applied Mechanics and Biomedical Engineering. ",
        displayOrder: 1
    },
    {
        id: 1,
        profileId: 1,
        title: "Associate Professor",
        institution: "Indian Institute of Technology Madras",
        location: "Chennai, India",
        startDate: "July 2020",
        endDate: "NaN",
        description: "Department of Applied Mechanics and Biomedical Engineering. ",
        displayOrder: 1
    },
    {
        id: 2,
        profileId: 1,
        title: "Assistant Professor",
        institution: "Indian Institute of Technology Gandhinagar",
        location: "Gandhinagar, India",
        startDate: "Dec 2012",
        endDate: "July 2020",
        description: "Department of Chemical Engineering.",
        displayOrder: 2
    },
    {
        id: 3,
        profileId: 1,
        title: "Visiting Assistant Professor",
        institution: "Columbia University",
        location: "New York, USA",
        startDate: "Summer 2014",
        endDate: "Summer 2014",
        description: "Research in the area of Data Science and ML for inverse problems.",
        displayOrder: 3
    },
    {
        id: 4,
        profileId: 1,
        title: "Postdoctoral Research Scientist",
        institution: "Columbia University",
        location: "New York, USA",
        startDate: "Jan 2012",
        endDate: "Nov 2012",
        description: "Research in the area of Data Science and ML for inverse problems.",
        displayOrder: 4
    }
];
