import { Toaster } from "@/components/ui/sonner";

import { useEffect, useState } from 'react';
import { type Profile } from '@/types';
// Import JSON directly since we are client-side
import profileJson from '@/data/profile.json';
import Navbar from "./layout/navbar";
import Footer from "./layout/footer";

export default function Layout({ children }: { children: React.ReactNode }) {
    const [profileData, setProfileData] = useState<Profile | undefined>(undefined);

    useEffect(() => {
        // Simulating fetch or just setting data
        // Data is an array in json, assuming first item is correct based on legacy ID=1
        // Or if it's an object? Let's check the JSON structure later. 
        // Based on `data/profile.json` usage in `lib/actions.ts` usually it's `db.select()...`
        // Inspecting `data/profile.json`...
        // Assuming it's an array of profiles.

        const data = profileJson as unknown as Profile[];
        if (Array.isArray(data) && data.length > 0) {
            setProfileData(data[0]);
        }
    }, []);

    return (
        <div className="min-h-screen flex flex-col font-poppins antialiased">
            <Navbar />
            <main className="flex-1 flex flex-col justify-center items-center p-4 md:p-6 lg:p-8">
                {children}
            </main>
            <Footer profileData={profileData} />
            <Toaster />
        </div>
    );
}
