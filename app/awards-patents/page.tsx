import { getAwards, getPatents } from "@/lib/actions";
import { AwardsList } from "@/components/awards-list";
import { PatentsList } from "@/components/patents-list";
import { Award, Medal } from "lucide-react";

export default async function AwardsPatentsPage() {
    const awards = await getAwards();
    const patents = await getPatents();

    return (
        <div className="container mx-auto py-12 px-4 md:px-6 max-w-5xl space-y-20">
            <section className="space-y-2">
                <div className="flex items-center gap-2 pb-4">
                    {/* <Medal className="w-8 h-8 text-foreground" /> */}
                    <h1 className="text-2xl tracking-tight">Awards & Honors</h1>
                </div>
                <AwardsList data={awards} />
            </section>

            <section className="space-y-2">
                <div className="flex items-center gap-2 pb-4">
                    {/* <Award className="w-8 h-8 text-foreground" /> */}
                    <h1 className="text-2xl tracking-tight">Patents</h1>
                </div>
                <PatentsList data={patents} />
            </section>
        </div>
    );
}
