"use client";

import React, { ReactNode, useMemo } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";

type TBreadCrumbProps = {
  homeElement: ReactNode;
  separator: ReactNode;
  containerClasses?: string;
  listClasses?: string;
  activeClasses?: string;
  capitalizeLinks?: boolean;
  disabledClasses?: string;
};

const NextBreadcrumb = ({
  homeElement,
  separator,
  containerClasses,
  listClasses,
  activeClasses,
  capitalizeLinks,
}: TBreadCrumbProps) => {
  const pathname = usePathname();

  const pathNames = useMemo(() => {
    const parts = pathname?.split("/").filter(Boolean) || [];
    return parts.length > 0 ? [parts.pop() as string] : [];
  }, [pathname]);

  const formatLink = (link: string) => {
    return link
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  // Memoize link transformation and href generation
  const { links, hrefs } = useMemo(() => {
    const links = pathNames.map((link, index) => {
      return formatLink(link);
    });

    const hrefs = pathNames.map((_, index) => {
      const segment = links[index];
      if (segment === "university-list") return "/university-list/";
      if (
        segment === "course-list" &&
        pathNames[index - 1]?.toLowerCase() === "study"
      )
        return "/course-list";
      if (
        segment === "exams-list" &&
        pathNames[index - 1]?.toLowerCase() === "study"
      )
        return "/exams-list";
      return `/${pathNames.slice(0, index + 1).join("/")}`;
    });

    return { links, hrefs };
  }, [pathNames]);

  // Check if the link should be disabled
  const isDisabled = (link: string) => {
    return ["study", "country", "uni", "post", "university-list"].includes(
      link.toLowerCase()
    );
  };

  // Exit early if the path starts with /auth
  if (pathname?.startsWith("/auth") || pathname?.startsWith("/registration")) {
    return null;
  }

  return (
    <div className={`mt-5 md:mt-[7.5rem]  px-2 md:px-8 ${pathname === "/" ? "hidden" : ""}`}>
      <div className="inline-flex items-center space-x-1 md:space-x-1 !gap-0 rtl:space-x-reverse ">
        <div className="">
          <Link href={"/"} className="">
            {homeElement}
          </Link>
        </div>
        {pathNames.length > 0 && separator}
        {links.map((link, index) => {
          // const href = hrefs[index];
          const isLastItem = index === links.length - 1;
          // const itemClasses =
          //   pathname === href ? `${listClasses} ${activeClasses}` : listClasses;
          const itemLink = capitalizeLinks
            ? link.charAt(0).toUpperCase() + link.slice(1): link;

          // if (isDisabled(link) && link !== "university-list") {
          //   return null;
          // }

          return (
            <React.Fragment key={index}>
              <span >

<span className=" text-sm font-medium text-gray-500  dark:text-gray-400 line-clamp-1 ">
                    {itemLink}
                  </span>
              </span>
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

export default NextBreadcrumb;
