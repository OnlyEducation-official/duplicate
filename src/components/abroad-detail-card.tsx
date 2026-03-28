'use client'
import React, { startTransition } from "react";
import Link from "next/link";
import { AbroadCollege } from "@/types/university-types";
import { useRouter } from "next/navigation";
import Image from "next/image";

const AbroadDetailCard = ({
    university,
    country,
}: {
    university: AbroadCollege;
    country: string;
}) => { 
    const {
        id,
        slug,
        title,
        accreditation,
        fees,
        ownership,
        logo,
        avg_package,
        description
    } = university;

    const router = useRouter();

    return (
        <Link href={`/study/${country}/${slug}`}>
            <div
                className="group mb-6 w-full"
                role="button"
                aria-label={`Open ${title}`}
                tabIndex={0}
                onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        startTransition(() => router.push(`/study/${country}/${slug}`));
                    }
                }}
            >
                <article className="relative bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden focus-within:ring-2 focus-within:ring-slate-900/5">
                    <div className="p-4 md:p-5">

                        <div className="flex flex-col items-center text-center gap-4 md:gap-6 md:grid md:grid-cols-[112px_1fr] md:items-start md:text-left">

                            <div className="flex items-center justify-center bg-slate-50 border rounded-xl w-24 h-24 md:w-[112px] md:h-[112px] overflow-hidden">
                                <Image
                                    src={logo || "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/campus_506059378c.png"}
                                    alt={`${title} logo`}
                                    className="object-contain w-full h-full p-2"
                                    width={112}
                                    height={112}
                                />
                            </div>

                            <div className="min-w-0 w-full">
                                <h2 className="text-base md:text-lg font-semibold text-slate-900 leading-snug break-words line-clamp-2">
                                    {title}
                                </h2>

                                <dl className="mt-4 grid grid-cols-1 gap-2 sm:gap-3 md:[grid-template-columns:repeat(auto-fit,minmax(14rem,1fr))] md:gap-4">

                                    <div className="group/fact flex items-start gap-3">
                                        <span
                                            className="hidden md:inline-flex h-7 w-7 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100 md:group-hover/fact:bg-emerald-100 md:group-hover/fact:ring-emerald-200 transition-colors"
                                            aria-hidden
                                        >
                                            ₹
                                        </span>
                                        <div className="min-w-0 w-full pl-3 border-l-2 border-emerald-300/60 md:pl-0 md:border-none text-center md:text-left">
                                            <dd
                                                className="text-[15px] md:text-base font-semibold tracking-tight text-slate-900 md:group-hover/fact:text-emerald-700 transition-colors break-words whitespace-normal [hyphens:auto]"
                                                title={String(fees ?? "")}
                                            >
                                                {fees ?? "—"}
                                            </dd>
                                            <dt className="text-[11px] uppercase tracking-wide text-slate-500 mt-0.5">
                                                Fees
                                            </dt>
                                        </div>
                                    </div>

                                    <div className="group/fact flex items-start gap-3">
                                        <span
                                            className="hidden md:inline-flex h-7 w-7 items-center justify-center rounded-full bg-indigo-50 text-indigo-700 ring-1 ring-indigo-100 md:group-hover/fact:bg-indigo-100 md:group-hover/fact:ring-indigo-200 transition-colors"
                                            aria-hidden
                                        >
                                            ⓘ
                                        </span>
                                        <div className="min-w-0 w-full pl-3 border-l-2 border-indigo-300/60 md:pl-0 md:border-none text-center md:text-left">
                                            <dd
                                                className="text-[15px] md:text-base font-semibold tracking-tight text-slate-900 md:group-hover/fact:text-indigo-700 transition-colors break-words whitespace-normal [hyphens:auto]"
                                                title={String(ownership ?? "")}
                                            >
                                                {ownership ?? "—"}
                                            </dd>
                                            <dt className="text-[11px] uppercase tracking-wide text-slate-500 mt-0.5">
                                                Ownership
                                            </dt>
                                        </div>
                                    </div>

                                    <div className="group/fact flex items-start gap-3">
                                        <span
                                            className="hidden md:inline-flex h-7 w-7 items-center justify-center rounded-full bg-amber-50 text-amber-700 ring-1 ring-amber-100 md:group-hover/fact:bg-amber-100 md:group-hover/fact:ring-amber-200 transition-colors"
                                            aria-hidden
                                        >
                                            ★
                                        </span>
                                        <div className="min-w-0 w-full pl-3 border-l-2 border-amber-300/60 md:pl-0 md:border-none text-center md:text-left">
                                            <dd
                                                className="text-[15px] md:text-base font-semibold tracking-tight text-slate-900 md:group-hover/fact:text-amber-700 transition-colors break-words whitespace-normal [hyphens:auto]"
                                                title={String(accreditation ?? "")}
                                            >
                                                {accreditation ?? "—"}
                                            </dd>
                                            <dt className="text-[11px] uppercase tracking-wide text-slate-500 mt-0.5">
                                                Accreditation
                                            </dt>
                                        </div>
                                    </div>

                                    <div className="group/fact flex items-start gap-3">
                                        <span
                                            className="hidden md:inline-flex h-7 w-7 items-center justify-center rounded-full bg-teal-50 text-teal-700 ring-1 ring-teal-100 md:group-hover/fact:bg-teal-100 md:group-hover/fact:ring-teal-200 transition-colors"
                                            aria-hidden
                                        >
                                            ↑
                                        </span>
                                        <div className="min-w-0 w-full pl-3 border-l-2 border-teal-300/60 md:pl-0 md:border-none text-center md:text-left">
                                            <dd
                                                className="text-[15px] md:text-base font-semibold tracking-tight text-slate-900 md:group-hover/fact:text-teal-700 transition-colors break-words whitespace-normal [hyphens:auto]"
                                                title={String(avg_package ?? "")}
                                            >
                                                {avg_package ?? "—"}
                                            </dd>
                                            <dt className="text-[11px] uppercase tracking-wide text-slate-500 mt-0.5">
                                                Avg Package
                                            </dt>
                                        </div>
                                    </div>
                                </dl>

                            </div>
                        </div>

                        {description && (
                            <div className="mt-4 pt-4 border-t border-slate-100">
                                <p className="text-sm text-slate-600 line-clamp-2 break-words text-center md:text-left">
                                    {description}
                                </p>
                            </div>
                        )}
                    </div>
                </article>
            </div>
        </Link>
    );
};

export default AbroadDetailCard;
