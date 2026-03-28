"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";

export const MenuItem = ({
  setActive,
  active,
  item,
  children,
}: {
  setActive: (item: string) => void;
  active: string | null;
  item: string;
  children?: React.ReactNode;
}) => {
  return (
    <div onMouseEnter={() => setActive(item)} className="relative ">
      <p className="cursor-pointer text-black hover:opacity-[0.9] dark:text-white flex items-center justify-center  gap-x-1 ">
        {item}
        <span className="rotate-90 group-hover:-rotate-90 transition divide-purple-200">
          <ChevronRight />
        </span>
      </p>
      {active !== null && (
        <div>
          {active === item && (
            <div className="absolute top-[calc(100%_+_0.2rem)] left-1/2 transform -translate-x-1/2 pt-1">
              <div className="bg-light dark:bg-dark backdrop-blur-xs rounded-xl overflow-hidden border border-borderLight dark:border-border ">
                <div className="w-max h-full p-4">{children}</div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export const Menu = ({
  setActive,
  children,
}: {
  setActive: (item: string | null) => void;
  children: React.ReactNode;
}) => {
  return (
    <nav
      onMouseLeave={() => setActive(null)} // resets the state
      className="relative   group py-3 px-2 text-dark dark:text-light "
    >
      {children}
    </nav>
  );
};

export const ProductItem = ({
  title,
  description,
  href,
  src,
}: {
  title: string;
  description: string;
  href: string;
  src: string;
}) => {
  return (
    <Link href={href} className=" bg-light dark:bg-dark flex space-x-2">
      <Image
        src={src}
        width={140}
        height={70}
        alt={title}
        className="flex-shrink-0 rounded-md shadow-2xl"
      />
      <div>
        <h4 className="text-xl font-bold mb-1 text-black dark:text-white">
          {title}
        </h4>
        <p className="text-neutral-700 text-sm max-w-[10rem] dark:text-neutral-300">
          {description}
        </p>
      </div>
    </Link>
  );
};

export const HoveredLink = ({ children, ...rest }: any) => {
  return (
    <Link
      {...rest}
      className="text-dark dark:text-light hover:text-dark/50 dark:hover:text-light/50 "
    >
      {children}
    </Link>
  );
};
