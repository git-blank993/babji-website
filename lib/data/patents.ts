import { Patent } from "@/lib/db/schema";

export const patentsData: Patent[] = [
    {
        id: 1,
        profileId: 1,
        title: "Device and Method for multi-user eye-tracking",
        year: "2022",
        status: "Granted",
        inventors: "Srinivasan, R. et al.",
        applicationNumber: null,
        patentNumber: "421055",
        displayOrder: 1
    },
    {
        id: 2,
        profileId: 1,
        title: "System and method for user gait analysis",
        year: "2024",
        status: "Applied",
        inventors: "Srinivasan, B. et al.",
        applicationNumber: "202441084729",
        patentNumber: null,
        displayOrder: 2
    },
    {
        id: 3,
        profileId: 1,
        title: "A system and method for analyzing performance of players in sports sessions",
        year: "2024",
        status: "Applied",
        inventors: "Srinivasan, B. et al.",
        applicationNumber: "202441069990",
        patentNumber: null,
        displayOrder: 3
    },
    {
        id: 4,
        profileId: 1,
        title: "Method and apparatus for understanding the short term and long term human behavior in transportation application",
        year: "2024",
        status: "In Progress",
        inventors: "Srinivasan, R. et al.",
        applicationNumber: null,
        patentNumber: null,
        displayOrder: 4
    }
];
