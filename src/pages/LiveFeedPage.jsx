import { useSelector } from "react-redux";
import ReportCards from "../components/ReportCards";
import { useState } from "react";
import { useEffect } from "react";

export default function LiveFeedPage() {
    const { categories, agencies, reports } = useSelector((state) => state);
    const [filter, setFilter] = useState({ category: "", status: "" });
    const [resultFilter, setResultFilter] = useState(reports.reports);

    useEffect(() => {
        setResultFilter(
            reports.reports.filter((d) => {
                return (
                    (d.topic == filter.category ||
                        filter.category?.length == 0) &&
                    (d.status?.toLowerCase() == filter.status ||
                        filter.status?.length == 0)
                );
            }),
        );
    }, [filter]);

    return (
        <>
            <div className="flex flex-col justify-start items-start w-[90%] gap-4">
                <div className="w-full max-lg:flex-col h-fit flex flex-row items-center justify-center max-lg:gap-4">
                    <div className="grow max-lg:w-full gap-4 items-start justify-center flex-col flex">
                        <span className="uppercase text-brand-default text-base">
                            Public Incident Registry
                        </span>
                        <h1 className="font-fraunces font-extrabold text-3xl sm:text-4xl lg:text-[3.5rem] leading-tight">
                            Community Reports & Fixes{" "}
                        </h1>
                        <p className="font-public-sans text-base sm:text-lg leading-7 sm:leading-8 font-400 text-brand-default">
                            Open incident feed in Jakarta and surrounding urban
                            regions. Public visitors
                            <br className="hidden sm:inline" />
                            may browse; sign in to interact.
                        </p>
                        <div className="flex justify-start items-center flex-row gap-4 w-full">
                            <div className="w-1/2 max-lg:w-full px-4 flex justify-center items-center flex-row gap-4 bg-brand-third border border-brand-border rounded-xl">
                                <svg
                                    className="text-xl text-brand-default"
                                    width="1em"
                                    height="1em"
                                    viewBox="0 0 12 12"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        d="M9 5.5C9 7.433 7.433 9 5.5 9C3.567 9 2 7.433 2 5.5C2 3.567 3.567 2 5.5 2C7.433 2 9 3.567 9 5.5Z"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        stroke="currentColor"
                                    />
                                    <path
                                        d="M10.5 10.5L8.35 8.34998"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        stroke="currentColor"
                                    />
                                </svg>
                                <input
                                    placeholder="Search by street name, complaint ID, or keyword..."
                                    className="grow min-w-0 text-base h-full p-4 outline-none border-0 bg-transparent"
                                    type="text"
                                />
                            </div>
                        </div>
                    </div>
                    <div className="w-fit self-start lg:self-auto flex items-center justify-center flex-row bg-brand-third gap-4 p-1 rounded-4xl border border-brand-border">
                        <button className="border-0 cursor-pointer text-base bg-brand-primary flex gap-2 items-center justify-center py-2 px-4 rounded-4xl text-white">
                            <svg
                                width="1em"
                                height="1em"
                                viewBox="0 0 13 13"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <g clipPath="url(#clip0_2_214)">
                                    <path
                                        d="M4.33325 3.25H11.3749"
                                        strokeWidth="1.08333"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        stroke="currentColor"
                                    />
                                    <path
                                        d="M4.33325 6.5H11.3749"
                                        strokeWidth="1.08333"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        stroke="currentColor"
                                    />
                                    <path
                                        d="M4.33325 9.75H11.3749"
                                        strokeWidth="1.08333"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        stroke="currentColor"
                                    />
                                    <path
                                        d="M1.625 3.25H1.63042"
                                        strokeWidth="1.08333"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        stroke="currentColor"
                                    />
                                    <path
                                        d="M1.625 6.5H1.63042"
                                        strokeWidth="1.08333"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        stroke="currentColor"
                                    />
                                    <path
                                        d="M1.625 9.75H1.63042"
                                        strokeWidth="1.08333"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        stroke="currentColor"
                                    />
                                </g>
                                <defs>
                                    <clipPath id="clip0_2_214">
                                        <rect
                                            width="13"
                                            height="13"
                                            fill="white"
                                        />
                                    </clipPath>
                                </defs>
                            </svg>
                            Feed
                        </button>
                        <button className="border-0 cursor-pointer text-base bg-brand-third flex gap-2 items-center justify-center py-2 px-4 rounded-4xl text-brand-default">
                            <svg
                                width="1em"
                                height="1em"
                                viewBox="0 0 13 13"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <g clipPath="url(#clip0_2_225)">
                                    <path
                                        d="M0.541748 3.24998V11.9166L4.33341 9.74998L8.66675 11.9166L12.4584 9.74998V1.08331L8.66675 3.24998L4.33341 1.08331L0.541748 3.24998Z"
                                        strokeWidth="1.08333"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        stroke="currentColor"
                                    />
                                    <path
                                        d="M4.33325 1.08331V9.74998"
                                        strokeWidth="1.08333"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        stroke="currentColor"
                                    />
                                    <path
                                        d="M8.66675 3.25V11.9167"
                                        strokeWidth="1.08333"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        stroke="currentColor"
                                    />
                                </g>
                                <defs>
                                    <clipPath id="clip0_2_225">
                                        <rect
                                            width="13"
                                            height="13"
                                            fill="white"
                                        />
                                    </clipPath>
                                </defs>
                            </svg>
                            Map
                        </button>
                    </div>
                </div>

                <div className="flex-wrap flex justify-start items-center flex-row mt-8 max-lg:w-full gap-2">
                    <div
                        onClick={() =>
                            setFilter((prevState) => ({
                                ...prevState,
                                category: "",
                            }))
                        }
                        className={
                            "px-4 py-2 text-base text-brand-default cursor-pointer rounded-3xl " +
                            (filter.category == ""
                                ? "bg-brand-primary text-white"
                                : "bg-brand-third border border-brand-border")
                        }
                    >
                        All issues ({reports.reports?.length || 0})
                    </div>
                    {categories.categories.map((d) => {
                        return (
                            <div
                                key={d.id}
                                onClick={() =>
                                    setFilter((prevState) => ({
                                        ...prevState,
                                        category: d.id,
                                    }))
                                }
                                className={
                                    "px-4 py-2 text-base text-brand-default cursor-pointer rounded-3xl " +
                                    (filter.category == d.id
                                        ? "bg-brand-primary text-white"
                                        : "bg-brand-third border border-brand-border")
                                }
                            >
                                {d.name}
                            </div>
                        );
                    })}
                </div>
            </div>

            <div className="flex justify-center items-center flex-col pt-8 w-[90%]">
                <div className="flex max-lg:flex-col gap-4 justify-between items-center flex-row w-full">
                    <div className="w-full lg:w-fit p-3 sm:p-4 flex justify-start items-center flex-wrap flex-row gap-2 bg-brand-third rounded-2xl lg:rounded-4xl border border-brand-border">
                        <span className="font-ibm-plex-mono text-sm sm:text-base text-brand-default p-2">
                            Status:
                        </span>
                        <button
                            onClick={() =>
                                setFilter((prevState) => ({
                                    ...prevState,
                                    status: "",
                                }))
                            }
                            className={
                                "rounded-full cursor-pointer text-sm sm:text-base font-public-sans font-400 border-0 py-1.5 px-3 sm:py-2 sm:px-6 " +
                                (filter.status == ""
                                    ? "bg-brand-primary text-white"
                                    : "bg-transparent text-brand-default")
                            }
                        >
                            All
                        </button>
                        <button
                            onClick={() =>
                                setFilter((prevState) => ({
                                    ...prevState,
                                    status: "submitted",
                                }))
                            }
                            className={
                                "rounded-full cursor-pointer text-sm sm:text-base font-public-sans font-400 border-0 py-1.5 px-3 sm:py-2 sm:px-6 " +
                                (filter.status == "submitted"
                                    ? "bg-brand-primary text-white"
                                    : "bg-transparent text-brand-default")
                            }
                        >
                            Submitted
                        </button>
                        <button
                            onClick={() =>
                                setFilter((prevState) => ({
                                    ...prevState,
                                    status: "received",
                                }))
                            }
                            className={
                                "rounded-full cursor-pointer text-sm sm:text-base font-public-sans font-400 border-0 py-1.5 px-3 sm:py-2 sm:px-6 " +
                                (filter.status == "received"
                                    ? "bg-brand-primary text-white"
                                    : "bg-transparent text-brand-default")
                            }
                        >
                            Received
                        </button>
                        <button
                            onClick={() =>
                                setFilter((prevState) => ({
                                    ...prevState,
                                    status: "in-riview",
                                }))
                            }
                            className={
                                "rounded-full cursor-pointer text-sm sm:text-base font-public-sans font-400 border-0 py-1.5 px-3 sm:py-2 sm:px-6 " +
                                (filter.status == "in-riview"
                                    ? "bg-brand-primary text-white"
                                    : "bg-transparent text-brand-default")
                            }
                        >
                            In Riview
                        </button>
                        <button
                            onClick={() =>
                                setFilter((prevState) => ({
                                    ...prevState,
                                    status: "assigned",
                                }))
                            }
                            className={
                                "rounded-full cursor-pointer text-sm sm:text-base font-public-sans font-400 border-0 py-1.5 px-3 sm:py-2 sm:px-6 " +
                                (filter.status == "assigned"
                                    ? "bg-brand-primary text-white"
                                    : "bg-transparent text-brand-default")
                            }
                        >
                            Assigned
                        </button>
                        <button
                            onClick={() =>
                                setFilter((prevState) => ({
                                    ...prevState,
                                    status: "awaiting",
                                }))
                            }
                            className={
                                "rounded-full cursor-pointer text-sm sm:text-base font-public-sans font-400 border-0 py-1.5 px-3 sm:py-2 sm:px-6 " +
                                (filter.status == "awaiting"
                                    ? "bg-brand-primary text-white"
                                    : "bg-transparent text-brand-default")
                            }
                        >
                            Awaiting your info
                        </button>
                        <button
                            onClick={() =>
                                setFilter((prevState) => ({
                                    ...prevState,
                                    status: "resolved",
                                }))
                            }
                            className={
                                "rounded-full cursor-pointer text-sm sm:text-base font-public-sans font-400 border-0 py-1.5 px-3 sm:py-2 sm:px-6 " +
                                (filter.status == "resolved"
                                    ? "bg-brand-primary text-white"
                                    : "bg-transparent text-brand-default")
                            }
                        >
                            Resolved
                        </button>
                        <button
                            onClick={() =>
                                setFilter((prevState) => ({
                                    ...prevState,
                                    status: "closed",
                                }))
                            }
                            className={
                                "rounded-full cursor-pointer text-sm sm:text-base font-public-sans font-400 border-0 py-1.5 px-3 sm:py-2 sm:px-6 " +
                                (filter.status == "closed"
                                    ? "bg-brand-primary text-white"
                                    : "bg-transparent text-brand-default")
                            }
                        >
                            Closed
                        </button>
                    </div>
                    <div className="w-fit max-lg:w-full max-lg:justify-start flex-row flex bg-brand-third border border-brand-border py-2 px-4 rounded-4xl items-center justify-center gap-2 h-fit">
                        <input id="with-foto-only" type="checkbox" />
                        <label
                            className="text-base font-public-sans font-400 text-brand-default"
                            htmlFor="with-foto-only"
                        >
                            With photos/proof only
                        </label>
                    </div>
                </div>

                <div className="grid *:rounded-none [&>*:first-child]:rounded-t-xl [&>*:last-child]:rounded-b-xl justify-center items-center grid-cols-1 w-full mt-8">
                    {resultFilter.length == 0 ? (
                        <div className="w-full text-center text-2xl p-4">
                            There's no reports yet
                        </div>
                    ) : (
                        resultFilter.map((data) => {
                            const category =
                                categories.normalizeCategoriesById[data.topic];
                            const agency =
                                agencies.normalizeAgenciesById[
                                    category.agencyId
                                ];
                            return (
                                <ReportCards
                                    department={agency.agencyName}
                                    variant={"variant-2"}
                                    {...data}
                                    key={data.id}
                                />
                            );
                        })
                    )}
                </div>
            </div>
        </>
    );
}
