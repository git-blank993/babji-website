import { Course } from "@/lib/db/schema";

export const coursesData: Course[] = [
    {
        id: 1,
        profileId: 1,
        title: "Biomedical Signals and Systems (AM5510)",
        role: "Instructor",
        year: "2024",
        semester: "Jul—Nov",
        description: "Department of Applied Mechanics and Biomedical Engineering, IIT Madras.",
        feedbackScore: "-",
        studentsEnrolled: null,
        displayOrder: 1, link: null, category: null, content: null
    },
    {
        id: 2,
        profileId: 1,
        title: "Statistics for Biomedical Engineers (AM5017)",
        role: "Instructor",
        year: "2024",
        semester: "Jan—June",
        description: "Department of Applied Mechanics and Biomedical Engineering, IIT Madras. Also offered in NPTEL with 907 registrations.",
        feedbackScore: "0.79",
        studentsEnrolled: 907,
        displayOrder: 2, link: null, category: null, content: null
    },
    {
        id: 3,
        profileId: 1,
        title: "Numerical methods in Biomedical Engineering (AM5016)",
        role: "Instructor",
        year: "2023",
        semester: "Jul—Nov",
        description: "Department of Applied Mechanics and Biomedical Engineering, IIT Madras.",
        feedbackScore: "0.87",
        studentsEnrolled: null,
        displayOrder: 3, link: null, category: null, content: null
    },
    {
        id: 4,
        profileId: 1,
        title: "Biomedical Instrumentation (AM5140)",
        role: "Instructor",
        year: "2023",
        semester: "Jan- May",
        description: "Department of Applied Mechanics and Biomedical Engineering, IIT Madras.",
        feedbackScore: "0.94",
        studentsEnrolled: null,
        displayOrder: 4, link: null, category: null, content: null
    },
    {
        id: 5,
        profileId: 1,
        title: "Biomedical Signals and Systems (AM5510)",
        role: "Instructor",
        year: "2022",
        semester: "Jul—Nov",
        description: "Department of Applied Mechanics and Biomedical Engineering, IIT Madras.",
        feedbackScore: "0.94",
        studentsEnrolled: null,
        displayOrder: 5, link: null, category: null, content: null
    },
    {
        id: 6,
        profileId: 1,
        title: "Engineering Mechanics (AM1100)",
        role: "Instructor",
        year: "2022",
        semester: "Jan-May",
        description: "Fundamental core course for undergraduates. Introduced time-constrained assignments.",
        feedbackScore: "0.86",
        studentsEnrolled: null,
        displayOrder: 6, link: null, category: null, content: null
    },
    {
        id: 7,
        profileId: 1,
        title: "Biomedical Instrumentation (AM5140)",
        role: "Instructor",
        year: "2021",
        semester: "Jan—May",
        description: "Department of Applied Mechanics, IIT Madras.",
        feedbackScore: "0.88",
        studentsEnrolled: null,
        displayOrder: 7, link: null, category: null, content: null
    },
    {
        id: 8,
        profileId: 1,
        title: "Biomedical Signals and Systems (AM5510)",
        role: "Instructor",
        year: "2020",
        semester: "Jul- Nov",
        description: "Department of Applied Mechanics, IIT Madras.",
        feedbackScore: "0.88",
        studentsEnrolled: null,
        displayOrder: 8, link: null, category: null, content: null
    },
    /* IIT Gandhinagar Courses (Generalized based on profile text) */
    {
        id: 9,
        profileId: 1,
        title: "Probability & Random Process",
        role: "Instructor",
        year: "2012-2020", // Generalized
        semester: "IITGN",
        description: "Core UG course at IIT Gandhinagar.",
        feedbackScore: null,
        studentsEnrolled: null,
        displayOrder: 9, link: null, category: null, content: null
    },
    {
        id: 10,
        profileId: 1,
        title: "Control Theory",
        role: "Instructor",
        year: "2012-2020",
        semester: "IITGN",
        description: "Core UG course at IIT Gandhinagar.",
        feedbackScore: null,
        studentsEnrolled: null,
        displayOrder: 10, link: null, category: null, content: null
    },
    {
        id: 11,
        profileId: 1,
        title: "Process Control",
        role: "Instructor",
        year: "2012-2020",
        semester: "IITGN",
        description: "Core UG course at IIT Gandhinagar.",
        feedbackScore: null,
        studentsEnrolled: null,
        displayOrder: 11, link: null, category: null, content: null
    },
    {
        id: 12,
        profileId: 1,
        title: "Process Synthesis and Design",
        role: "Instructor",
        year: "2012-2020",
        semester: "IITGN",
        description: "Core UG course at IIT Gandhinagar.",
        feedbackScore: null,
        studentsEnrolled: null,
        displayOrder: 12, link: null, category: null, content: null
    }
];
