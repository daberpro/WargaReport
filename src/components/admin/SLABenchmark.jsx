import { useSelector } from "react-redux";
import { ScrollRestoration } from "react-router";

export default function SLABenchmark() {
    const { slaBenchmarks, categories, agencies } = useSelector(
        (state) => state,
    );
    return (
        <>
            <ScrollRestoration />
            <section className="w-full flex flex-col gap-4">
                <div className="flex py-4 items-center justify-between">
                    <span className="font-ibm-plex-mono text-lg uppercase tracking-widest text-gray-500">
                        Statutory resolution windows
                    </span>
                    <span className="font-ibm-plex-mono text-lg text-brand-primary">
                        Enforced across all wards
                    </span>
                </div>

                <div className="overflow-hidden rounded-2xl border border-brand-border bg-brand-third">
                    <div className="grid grid-cols-[18%_1fr_12%_18%_12%] items-center gap-4 px-6 py-3 border-b border-brand-border bg-black/[0.03] font-ibm-plex-mono uppercase tracking-wider text-gray-500">
                        <span>Service domain</span>
                        <span>Responsible bureau</span>
                        <span>Target SLA</span>
                        <span>Escalation threshold</span>
                        <span className="text-right">Status</span>
                    </div>

                    {slaBenchmarks.slaBenchmarks.map((w) => {
                        const category =
                            categories.normalizeCategoriesBySLAId[w.id][0];
                        const agency =
                            agencies.normalizeAgenciesById[category.agencyId];
                        return (
                            <div
                                key={w.id}
                                className="grid grid-cols-[18%_1fr_12%_18%_12%] items-center gap-4 px-6 py-4 border-b border-brand-border last:border-b-0 font-public-sans text-brand-default"
                            >
                                <span className="font-semibold">
                                    {category.name}
                                </span>
                                <span className="text-gray-700">
                                    {agency.agencyName}
                                </span>
                                <span className="font-ibm-plex-mono font-semibold text-emerald-800">
                                    {w.target} hours
                                </span>
                                <span className="font-ibm-plex-mono text-gray-500">
                                    {w.escalationTreshold} (warning)
                                </span>
                                <span className="flex justify-end">
                                    <span
                                        className={`rounded-full border px-3 py-0.5 font-ibm-plex-mono text-[10px] uppercase tracking-wider ${
                                            w.status.toLowerCase() == "active"
                                                ? "border-emerald-200 bg-emerald-100 text-emerald-800"
                                                : "border-brand-border bg-black/5 text-gray-500"
                                        }`}
                                    >
                                        {w.status}
                                    </span>
                                </span>
                            </div>
                        );
                    })}
                </div>
            </section>
        </>
    );
}
