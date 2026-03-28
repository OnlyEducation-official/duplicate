import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { ReactNode } from "react";
import Image from "next/image";
import { CompareButton } from "./ui/comparebutton";
import FeesModal from "./fees-modal";
import { convertNumber } from "@/utils/utils";

export interface Fees {
    feesSection: {
        id: number;
        course: string;
        fees: number;
        year: string;
        stream?: {
            title: string;
            slug: string;
        };
    }[]

}

interface Props {
    title: string;
    id: number;
    slug: string;
    profileImage: string;
    fees?: string;
    accreditation?: string;
    avg_package?: number;
    exams_accepted?: {
        title: string;
    }[];
}

export const ResponsiveAbroadUniversityDetail = ({
    profileImage,
    title,
    fees,
    accreditation,
    avg_package,
    exams_accepted,
}: Props) => {

    const defaultImage =
        "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/campus_8186c586da.png";
    const imageUrl = profileImage || defaultImage;

    return (
        <Card className="w-full rounded-none bg-white mx-auto mt-4 p-5">
            <CardHeader>
                <div className="sm:ml-2 flex flex-col md:flex-row gap-4 items-start md:items-center">
                    {/* Logo Section - Fixed for mobile */}
                    <div className="relative min-w-[70px] min-h-[70px] sm:min-w-[80px] sm:min-h-[80px] flex-shrink-0">
                        <div className="absolute inset-0">
                            <Image
                                src={imageUrl}
                                alt={`${title} Logo`}
                                fill
                                className="object-contain"
                                sizes="(max-width: 768px) 56px, 80px"
                                priority
                            />
                        </div>
                    </div>

                    <div className="flex flex-col justify-between flex-1 sm:ml-3">

                        <CardTitle className="!text-xl sm:!text-3xl font-serif !font-bold">
                            {title}
                        </CardTitle>

                        <div className="flex flex-wrap gap-2 mt-4 sm:gap-5">

                            {accreditation && (
                                <InfoTag label="Accreditation" value={accreditation} />
                            )}
                            {avg_package && (
                                <InfoTag label="Avg. Package" value={avg_package} />
                            )}

                            {fees && (
                                <InfoTag label="Fees" value={fees} />
                            )}

                            {exams_accepted && exams_accepted.length > 0 && (
                                <InfoTag
                                    label="Exams Accepted"
                                    value={exams_accepted.map((exam) => exam.title).join(" | ")}
                                />
                            )}
                        </div>
                    </div>

                    {/* <div className="flex sm:flex-row items-start gap-2 sm:w-auto mt-2 w-full">
                        <CompareButton slug={slug} />
                    </div> */}

                </div>
            </CardHeader>
        </Card>
    );
};

interface InfoTagProps {
    label: string;
    value: ReactNode;
}

const InfoTag: React.FC<InfoTagProps> = ({ label, value }) => {
    if (!value) return null;
    return (
        <div className="flex items-center space-x-1 px-1 sm:px-2 sm:-ml-2">
            <div>
                <p className="text-[9px] sm:text-[10px] text-gray-500 font-medium">
                    {label}
                </p>
                <p className="text-[10px] sm:text-[13px] text-gray-800 font-semibold">
                    {value}
                </p>
            </div>
        </div>
    );
};
