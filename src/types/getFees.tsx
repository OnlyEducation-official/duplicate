'use client'
import { useEffect, useState } from "react";

type Fee = {
  course?: string;
  fees?: number;
  year?: string;
  stream?: {
    title: string;
  };
};

type Props = {
  fees?: Fee[];
  stream?: string
};
;

export function formatPackage(amount: number): string {
  if (amount >= 1e7) return `${(amount / 1e7).toFixed(1)} Cr`;
  if (amount >= 1e5) return `${(amount / 1e5).toFixed(1)} LPA`;
  if (amount >= 1e3) return `${(amount / 1e3).toFixed(1)}K`;
  return `${amount}`; // raw for very small numbers
};


export default function GetFees({ fees, stream }: Props) {
  if (!fees || fees.length === 0 || fees == null) {
    return <div className="text-gray-500 text-sm">-</div>;
  }

  if (stream === "management") {
    stream = "mba"
  }


  const newFees = fees[0]


  return (
    <div className="mx-auto max-w-[680px]">
      <div>
        <div>
          <p className="text-[12px] sm:text-[13px] text-slate-600 text-center line-clamp-2">
            {newFees?.course || "-"}
          </p>

          <div className="flex items-baseline justify-center gap-1">
            <span className="text-slate-400 text-base">₹</span>
            <span
              className="text-base font-semibold tracking-tight"
              aria-label={`Fee amount ${newFees?.fees ? formatPackage(Number(newFees.fees)) : "not available"}`}
            >
              {newFees?.fees ? formatPackage(Number(newFees.fees)) : "-"}
            </span>
          </div>

          <div className="col-span-2 text-center text-slate-500 text-sm">
            <span className="text-slate-400">{newFees.year}</span>
          </div>
        </div>
      </div>
    </div>

  );

}
