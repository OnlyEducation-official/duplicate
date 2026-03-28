"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import navigationData from "@/app/data/sub-navigation.json";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";

// ---------- Hoisted constants (no per-render re-creation)
const TABS = [
  { id: 1, type: "states", name: "States" },
  { id: 2, type: "cities", name: "Cities" },
  { id: 3, type: "exams", name: "Exams" },
  { id: 4, type: "courses", name: "Courses" },
] as const;

type TabKey = (typeof TABS)[number]["type"];

function useCurrentSlug() {
  const pathname = usePathname();
  return React.useMemo(() => {
    const parts = (pathname || "").split("/");
    return parts[parts.length - 1] || "";
  }, [pathname]);
}

const StreamMenu = React.memo(function StreamMenu({
  stream,
  isActiveSlug,
}: {
  stream: any;
  isActiveSlug: boolean;
}) {
  const [selectType, setSelectType] = React.useState<TabKey>("states");

  const resetTypeOnLeave = React.useCallback(() => setSelectType("states"), []);

  const onTabEnter = React.useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      const t = (e.currentTarget.dataset.type || "states") as TabKey;
      setSelectType(t);
    },
    [],
  );

  const onTabFocus = React.useCallback(
    (e: React.FocusEvent<HTMLButtonElement>) => {
      const t = (e.currentTarget.dataset.type || "states") as TabKey;
      setSelectType(t);
    },
    [],
  );

  const onTabsKeyDown = React.useCallback(
    (e: React.KeyboardEvent<HTMLUListElement>) => {
      const currentIndex = TABS.findIndex((t) => t.type === selectType);
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectType(TABS[(currentIndex + 1) % TABS.length].type);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectType(
          TABS[(currentIndex - 1 + TABS.length) % TABS.length].type,
        );
      }
    },
    [selectType],
  );

  const onlyStates = selectType === "states";
  const list = stream.colleges?.[selectType] ?? [];
  const indiaColleges = onlyStates ? list.slice(0, 3) : [];
  const stateWiseColleges = onlyStates ? list.slice(3) : list;

  return (
    <NavigationMenuItem>
      <NavigationMenuTrigger
        className={`bg-transparent   text-xs lg:text-[clamp(10px,1.1vw,16px)] lg:leading-[clamp(1rem,1.4vw,1.75rem)]   ${
          isActiveSlug
            ? "text-orange-500 font-bold"
            : "text-gray-700 font-semibold hover:text-orange-500"
        }`}
      >
        {stream.name}
      </NavigationMenuTrigger>

      <NavigationMenuContent onMouseLeave={resetTypeOnLeave}>
        <div
          className="grid w-[960px] grid-cols-12 rounded-none border border-neutral-200 shadow-lg overflow-hidden relative z-50"
          role="dialog"
          aria-label={`${stream.name} categories`}
        >
          <div className="absolute inset-x-0 top-0 h-[2px] bg-orange-500" />

          <div className="col-span-2 bg-white border-r">
            <ul
              className="py-2"
              role="tablist"
              aria-orientation="vertical"
              onKeyDown={onTabsKeyDown}
            >
              {TABS.map((c) => {
                const isActive = selectType === c.type;
                return (
                  <li key={c.id}>
                    <button
                      type="button"
                      data-type={c.type}
                      onMouseEnter={onTabEnter}
                      onFocus={onTabFocus}
                      className={[
                        "group w-full flex items-center justify-between gap-3 px-4 py-3 text-left transition",
                        "text-[15px] font-medium",
                        isActive
                          ? "bg-[#E9FBF5] text-orange-700 border-l-2 border-l-orange-600"
                          : "text-neutral-800 hover:bg-neutral-50 border-l-2 border-l-transparent",
                      ].join(" ")}
                      role="tab"
                      aria-selected={isActive}
                      aria-controls={`panel-${c.type}-${stream.name}`}
                    >
                      <span className="truncate">{c.name}</span>
                      <svg
                        className={`h-4 w-4 shrink-0 ${
                          isActive
                            ? "text-orange-300"
                            : "text-neutral-400 group-hover:text-orange-500"
                        }`}
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path
                          fillRule="evenodd"
                          d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 111.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <aside className="col-span-10 bg-emerald-50">
            <div
              className="max-h-[80vh] overflow-y-auto p-3 md:p-4"
              style={{ scrollbarWidth: "thin" }}
              role="region"
              aria-labelledby={`panel-heading-${selectType}`}
            >
              <h2 id={`panel-heading-${selectType}`} className="sr-only">
                {stream.name} – {selectType}
              </h2>

              {
                <div className="space-y-6">
                  {onlyStates && indiaColleges.length > 0 && (
                    <section aria-labelledby="sec-india">
                      <header className="sticky top-0 z-10 -mx-3 md:-mx-4 bg-emerald-50/80 backdrop-blur py-1 px-3 md:px-4">
                        <h3
                          id="sec-india"
                          className="text-xs font-semibold uppercase tracking-wide text-emerald-700"
                        >
                          {stream.name} Colleges in India
                        </h3>
                      </header>

                      <ul className="mt-2 grid grid-cols-1 md:grid-cols-2 gap-1">
                        {indiaColleges.map((l: any) => (
                          <li key={l.link}>
                            <LinkItem name={l.name} href={l.link} />
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}

                  <section aria-labelledby="sec-statewise">
                    <header className="sticky top-0 z-10 -mx-3 md:-mx-4 bg-emerald-50/80 backdrop-blur py-1 px-3 md:px-4">
                      <h3
                        id="sec-statewise"
                        className="text-xs font-semibold uppercase tracking-wide text-emerald-700"
                      >
                        {onlyStates &&
                          `${stream.name} Colleges – ${toTitleCase(
                            selectType,
                          )} Wise`}
                      </h3>
                    </header>

                    <ul className="mt-2 grid grid-cols-1 md:grid-cols-2 gap-1">
                      {stateWiseColleges.map((l: any) => (
                        <li key={l.link}>
                          <LinkItem name={l.name} href={l.link} />
                        </li>
                      ))}
                    </ul>
                  </section>
                </div>
              }
            </div>
          </aside>
        </div>
      </NavigationMenuContent>
    </NavigationMenuItem>
  );
});

export default function MegaMenu() {
  const currentSlug = useCurrentSlug();

  return (
    <div className="bg-gray-100 ">
      <div className="w-full flex h-12 items-center justify-center ">
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem>
              <Link
                href="/"
                prefetch={false}
                className={`${navigationMenuTriggerStyle()} bg-transparent text-gray-700 hover:text-orange-500`}
              >
                <span
                  className={`bg-transparent text-xs lg:text-[clamp(10px,1.1vw,16px)] lg:leading-[clamp(1rem,1.4vw,1.75rem)]   ${
                    currentSlug === ""
                      ? "text-orange-500  font-bold"
                      : "font-semibold text-gray-700 hover:text-orange-500"
                  }`}
                >
                  Home
                </span>
              </Link>
            </NavigationMenuItem>

            {navigationData.streams.map((stream: any) => {
              const slug = (
                stream.slug ||
                stream.link?.split("/").pop() ||
                ""
              ).toLowerCase();
              const isActiveSlug = currentSlug === slug;
              return (
                <StreamMenu
                  key={stream.name}
                  stream={stream}
                  isActiveSlug={isActiveSlug}
                />
              );
            })}

            <NavigationMenuItem>
              <Link
                href="/articles"
                prefetch={false}
                className={`${navigationMenuTriggerStyle()} bg-transparent text-gray-700 hover:text-orange-500 `}
              >
                <span
                  className={`bg-transparent text-xs lg:text-[clamp(10px,1.1vw,16px)] lg:leading-[clamp(1rem,1.4vw,1.75rem)]   ${
                    currentSlug === "articles"
                      ? "text-orange-500  font-bold"
                      : "font-semibold text-gray-700 hover:text-orange-500"
                  }`}
                >
                  Articles
                </span>
              </Link>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <Link
                href="/news"
                prefetch={false}
                className={`${navigationMenuTriggerStyle()} bg-transparent text-gray-700 hover:text-orange-500 `}
              >
                <span
                  className={`bg-transparent text-xs lg:text-[clamp(10px,1.1vw,16px)] lg:leading-[clamp(1rem,1.4vw,1.75rem)]  font-semibold ${
                    currentSlug === "news"
                      ? "text-orange-500  font-bold"
                      : "font-semibold text-gray-700 hover:text-orange-500"
                  }`}
                >
                  News
                </span>
              </Link>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <Link
                href="/all-abroad"
                prefetch={false}
                className={`${navigationMenuTriggerStyle()} bg-transparent  text-gray-700 hover:text-orange-500 font-semibold`}
              >
                <span className="bg-transparent font-semibold text-xs lg:text-[clamp(10px,1.1vw,16px)] lg:leading-[clamp(1rem,1.4vw,1.75rem)]  text-gray-700 hover:text-orange-500">
                  Study Abroad
                </span>
              </Link>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <Link
                href="/resume-build"
                prefetch={false}
                className={`${navigationMenuTriggerStyle()} bg-transparent  text-gray-700 hover:text-orange-500 font-semibold`}
              >
                <span className="bg-transparent font-semibold text-xs lg:text-[clamp(10px,1.1vw,16px)] lg:leading-[clamp(1rem,1.4vw,1.75rem)]  text-gray-700 hover:text-orange-500">
                  Resume Builder
                </span>
              </Link>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </div>
    </div>
  );
}

function LinkItem({ name, href }: { name: string; href: string }) {
  return (
    <Link
      href={href}
      prefetch={false}
      className="block rounded-md border border-transparent px-3 py-2  text-xs lg:text-[clamp(10px,1.1vw,16px)] lg:leading-[clamp(1rem,1.4vw,1.75rem)]  text-neutral-800 hover:bg-white hover:border-emerald-200 hover:shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 focus-visible:ring-offset-emerald-50 transition"
    >
      {name}
    </Link>
  );
}

function toTitleCase(s: string) {
  return s.replace(/\b\w/g, (m) => m.toUpperCase());
}
