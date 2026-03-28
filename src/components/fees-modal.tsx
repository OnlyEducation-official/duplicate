"use client"
import { useState } from "react";
import {
    Dialog,
    DialogTrigger,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"; // ✅ from shadcn/ui
import { Fees } from "./responsive-university-detail";
import { convertNumber } from "@/utils/utils";
import Link from "next/link";



export default function FeesModal({ fees }: { fees: Fees }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
                <button className="mt-2 px-3 py-1.5 bg-orange-50 text-orange-800 text-sm font-medium rounded-md border border-orange-300 hover:bg-orange-100 transition">
                    💰 View Full Fees Info
                </button>
            </DialogTrigger>


            <DialogContent className="max-w-5xl bg-white border border-gray-200 rounded-xl p-6">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-semibold text-orange-700 mb-2">
                        💰 Course-wise Fee Structure
                    </DialogTitle>
                    <p className="text-sm text-gray-600">
                        Here’s a breakdown of all courses with fees, academic year, stream, and other essential details.
                    </p>
                </DialogHeader>

                <div className="mt-6 max-h-[65vh] overflow-y-auto rounded-lg border border-gray-100 shadow-sm">
                    <table className="w-full text-sm text-gray-700">
                        <thead className="bg-orange-50 sticky top-0 z-10 text-left">
                            <tr>
                                {/* {header.slice(1,header.length).map((head, index) => (
                                    <th
                                        key={index}
                                        className="px-6 py-3 text-xs font-bold text-gray-800 uppercase tracking-wide border-b border-gray-200"
                                    >
                                        {head}
                                    </th>
                                ))} */}
                                <th className="px-6 py-3 text-xs font-bold text-gray-800 uppercase tracking-wide border-b border-gray-200">Stream</th>
                                <th className="px-6 py-3 text-xs font-bold text-gray-800 uppercase tracking-wide border-b border-gray-200">Fees</th>
                                <th className="px-6 py-3 text-xs font-bold text-gray-800 uppercase tracking-wide border-b border-gray-200">Course</th>
                                <th className="px-6 py-3 text-xs font-bold text-gray-800 uppercase tracking-wide border-b border-gray-200">Year</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {fees.map((fee:any, index:number) => (
                                <tr
                                    key={index}
                                    className="hover:bg-orange-50 transition duration-100"
                                >
                                        <td className="px-6 py-3">
                                            <Link href={`/${fee.stream?.slug}`} className="text-blue-500">
                                                {fee.stream?.title || 'N/A'}
                                            </Link>
                                        </td>
                                    <td className="px-6 py-3 font-medium text-green-700">{fee.fees ? `₹ ${convertNumber(fee.fees)}` : "-"}</td>
                                    <td className="px-6 py-3">{fee.course}</td>
                                    <td className="px-6 py-3">{fee.year}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="flex justify-end mt-6">
                    <button
                        onClick={() => setIsOpen(false)}
                        className="text-sm text-red-600 hover:underline"
                    >
                        Close
                    </button>
                </div>
            </DialogContent>
        </Dialog>

    );
}
