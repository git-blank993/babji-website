import { type Award, type Patent } from "@/types";
import { AwardsList } from "@/components/awards-list";
import { PatentsList } from "@/components/patents-list";
import awardsJson from "@/data/awards.json";
import patentsJson from "@/data/patents.json";

export default function AwardsPatents() {
    const awards = awardsJson as unknown as Award[];
    const patents = patentsJson as unknown as Patent[];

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
