import { Education } from "@/lib/db/schema";

export const educationData: Education[] = [
    {
        id: 1,
        profileId: 1,
        degree: "PhD, Chemical Engineering",
        institution: "Texas Tech University",
        location: "Lubbock, TX, USA",
        yearStart: "2008",
        yearEnd: "2011",
        displayOrder: 2,
    },
    {
        id: 2,
        profileId: 1,
        degree: "M.S., Chemical Engineering",
        institution: "Indian Institute of Technology Madras",
        location: "Chennai, India",
        yearStart: "2005",
        yearEnd: "2008",
        displayOrder: 1,
    },
    {
        id: 3,
        profileId: 1,
        degree: "B.Tech., Instrumentation and Control",
        institution: "Madras Institute of Technology",
        location: "Chennai, India",
        yearStart: "2001",
        yearEnd: "2005",
        displayOrder: 3,
    }
];
