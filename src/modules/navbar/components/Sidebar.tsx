"use client";
import { Drawer } from "vaul";
import Link from "next/link";
import {
  ChevronRightIcon,
  LogIn,
  Menu,
  NotepadText,
  ScrollText,
  MapPinned,
  Landmark,
  Plus,
  Minus,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import { Separator } from "@/components/ui/separator";
import { ImageExtended } from "@/modules/common/extended-image/extended-image";
import navigationData from "@/app/data/sub-navigation.json";
import Image from "next/image";

interface Props {
  user: { fullname: string; email: string; gender?: string | null };
}

type CategoryKey = "states" | "cities" | "courses" | "exams";
type Item = { name: string; link?: string };

const CATEGORY_META: Record<
  CategoryKey,
  { label: string; icon: JSX.Element }
> = {
  states: { label: "States", icon: <Landmark className="w-4 h-4" /> },
  cities: { label: "Cities", icon: <MapPinned className="w-4 h-4" /> },
  courses: { label: "Courses", icon: <ScrollText className="w-4 h-4" /> },
  exams: { label: "Exams", icon: <NotepadText className="w-4 h-4" /> },
};

export default function MySideBar({ user }: Props) {
  // Drawer 1 (streams) and Drawer 2 (options)
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isDetailDrawerOpen, setIsDetailDrawerOpen] = useState(false);

  const [selectedStream, setSelectedStream] = useState<any>(null);
  const [openKey, setOpenKey] = useState<CategoryKey | null>(null); // which dropdown is open

  const handleStreamSelect = (stream: any) => {
    setSelectedStream(stream);
    setOpenKey(null);
    setIsDetailDrawerOpen(true);
  };

  const handleLinkClick = () => {
    // close all on navigation
    setIsDetailDrawerOpen(false);
    setIsDrawerOpen(false);
  };

  // Buckets for the selected stream
  const dataBuckets = useMemo(() => {
    const c = selectedStream?.colleges ?? {};
    const norm = (arr: any): Item[] =>
      Array.isArray(arr)
        ? arr.map((x: any) =>
            typeof x === "string" ? { name: x } : { name: x?.name, link: x?.link }
          )
        : [];
    return {
      states: norm(c.states),
      cities: norm(c.cities),
      courses: norm(c.courses),
      exams: norm(c.exams),
    } as Record<CategoryKey, Item[]>;
  }, [selectedStream]);

  return (
    <div>
      {/* Drawer 1: Streams (unchanged) */}
      <Drawer.Root
        direction="right"
        open={isDrawerOpen}
        onOpenChange={setIsDrawerOpen}
      >
        <Drawer.Trigger asChild>
          <Menu className="text-orange-500" size={25} />
        </Drawer.Trigger>
        <Drawer.Portal>
          <Drawer.Overlay className="fixed inset-0 z-[80] bg-black/40" />
          <Drawer.Content className="bg-light z-[90] rounded-l-3xl flex flex-col h-full w-[320px] fixed bottom-0 right-0">
            <span className="absolute w-1 h-28 bg-gray-500/30 rounded-2xl left-1 top-1/2 -translate-y-1/2" />
            <div className="w-full mt-5 px-3 flex justify-center items-center border-b pb-3">
              <span className="text-gradient text-transparent bg-clip-text">
                Select a Stream
              </span>
            </div>

            <div className="flex-1 h-full overflow-y-auto scroll-hint">
              <div className="w-full bg-white overflow-y-auto scroll-hint">
                <NavRow icon="🏠" href="/" onClick={handleLinkClick} label="Home" />

                {navigationData.streams.map((stream: any, idx: number) => (
                  <div key={idx} className="odd:bg-white even:bg-gray-50">
                    <button
                      type="button"
                      className="w-full text-left px-4 py-2 cursor-pointer flex items-center justify-between hover:bg-[#F1F4F6]"
                      onClick={() => handleStreamSelect(stream)}
                    >
                      <div className="flex items-center gap-2">
                        <span className="mr-1">{stream.icon}</span>
                        {stream.name}
                      </div>
                      <ChevronRightIcon className="h-4 w-4" />
                    </button>
                  </div>
                ))}

                <NavRow
                  icon="🌐"
                  href="/all-abroad"
                  onClick={handleLinkClick}
                  label="Study Abroad"
                />
                <NavRow icon="📰" href="/news" onClick={handleLinkClick} label="News" />
                <NavRow
                  icon="📝"
                  href="/articles"
                  onClick={handleLinkClick}
                  label="Articles"
                  extraRight={
                    <></>
                  }
                />
                <div className="px-4 py-2 cursor-pointer flex items-center gap-2 hover:bg-[#F1F4F6] bg-gray-50">
                  <span>📄</span>
                  <Link href="/resume-build" onClick={handleLinkClick}>
                    Resume Builder
                  </Link>
                  <Image
                    src="https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/new_48d343298e.gif"
                    alt="new"
                    width={30}
                    height={30}
                    className="-mt-2"
                  />
                </div>
              </div>
            </div>

            <Separator orientation="horizontal" />

            {user ? (
              <Link onClick={handleLinkClick} href={"/dashboard"}>
                <div className="flex justify-between items-center w-full">
                  <div className="flex items-center ml-1 pt-2 pb-1 space-x-4">
                    <div className="relative">
                      <ImageExtended
                        className="aspect-square h-fit w-full rounded-full"
                        src={
                          user?.gender === "male"
                            ? "/uploads/02_e96ecd05b2.png"
                            : "/uploads/01_84a7d0e7bc.png"
                        }
                        fill={true}
                        alt="user"
                      />
                    </div>
                    <div>
                      <p className="text-sm font-medium leading-none capitalize">
                        {user?.fullname}
                      </p>
                      <p className="text-sm text-muted-foreground">{user?.email}</p>
                    </div>
                  </div>
                  <ChevronRightIcon className="text-orange-500" />
                </div>
              </Link>
            ) : (
              <div className="border-t grid grid-cols-[1fr,auto,1fr] text-black font-normal">
                <Link href={"/sign-in"} className="flex justify-center items-center">
                  <button
                    className="flex justify-center items-center py-3"
                    onClick={handleLinkClick}
                  >
                    Login
                    <LogIn className="mt-[2px] ml-1" size={20} />
                  </button>
                </Link>
              </div>
            )}
          </Drawer.Content>
        </Drawer.Portal>
      </Drawer.Root>

      {/* Drawer 2: Options with collapsible dropdowns (NO third drawer) */}
      <Drawer.Root
        direction="right"
        open={isDetailDrawerOpen}
        onOpenChange={(open) => {
          setIsDetailDrawerOpen(open);
          if (!open) setOpenKey(null);
        }}
      >
        <Drawer.Portal>
          <Drawer.Overlay className="fixed inset-0 z-[92] bg-black/40" />
          <Drawer.Content className="bg-light z-[95] rounded-l-3xl flex flex-col h-full w-[340px] fixed bottom-0 right-0">
            <span className="absolute w-1 h-28 bg-gray-500/30 rounded-2xl left-1 top-1/2 -translate-y-1/2" />
            <div className="w-full mt-5 px-3 flex justify-between items-center border-b pb-3">
              <span className="text-gradient text-transparent bg-clip-text">
                {selectedStream ? selectedStream.name : "Stream"}
              </span>
              <button
                onClick={() => setIsDetailDrawerOpen(false)}
                className="text-orange-500 flex items-center gap-1 px-4"
              >
                <X className="w-4 h-4" /> Close
              </button>
            </div>

            <div className="flex-1 h-full overflow-y-auto p-3 space-y-3 scroll-hint">
              {(Object.keys(CATEGORY_META) as CategoryKey[]).map((key) => (
                <AccordionSection
                  key={key}
                  categoryKey={key}
                  label={CATEGORY_META[key].label}
                  icon={CATEGORY_META[key].icon}
                  isOpen={openKey === key}
                  onToggle={() => setOpenKey((k) => (k === key ? null : key))}
                  items={dataBuckets[key]}
                  onItemClick={handleLinkClick}
                  selectedStreamSlug={selectedStream?.link ?? ""}
                />
              ))}
            </div>
          </Drawer.Content>
        </Drawer.Portal>
      </Drawer.Root>
    </div>
  );
}

/* ---------- Reusable bits ---------- */

function NavRow({
  icon,
  label,
  href,
  onClick,
  extraRight,
}: {
  icon: string;
  label: string;
  href: string;
  onClick: () => void;
  extraRight?: React.ReactNode;
}) {
  return (
    <div className="px-4 py-2 cursor-pointer flex items-center gap-2 hover:bg-[#F1F4F6]">
      <span>{icon}</span>
      <Link href={href} onClick={onClick} className="flex-1">
        {label}
      </Link>
      {extraRight}
    </div>
  );
}

function AccordionSection({
  categoryKey,
  label,
  icon,
  isOpen,
  onToggle,
  items,
  onItemClick,
  selectedStreamSlug,
}: {
  categoryKey: CategoryKey;
  label: string;
  icon: JSX.Element;
  isOpen: boolean;
  onToggle: () => void;
  items: Item[];
  onItemClick: () => void;
  selectedStreamSlug: string;
}) {
  // Fallback “View more” route (adjust to your real routes)
  const viewMoreHref =
    categoryKey === "courses"
      ? `/course-list/${selectedStreamSlug}?filter=${categoryKey}`
      : categoryKey === "exams"
      ? `/exams-list/${selectedStreamSlug}?filter=${categoryKey}`
      : `/university-list${selectedStreamSlug}?filter=${categoryKey}`;

  return (
    <section className="rounded-lg border border-orange-500 bg-white">
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={onToggle}
        className="w-full flex items-center justify-between px-3 py-2"
      >
        <span className="flex items-center gap-2 text-sm font-medium text-neutral-900">
          {icon}
          {label}
        </span>
        {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
      </button>
      

      {isOpen && (
        <div className="border-t border-orange-500">
          {items.length === 0 ? (
            <p className="px-3 py-3 text-sm text-neutral-600">
              No items available.
            </p>
          ) : (
            <ul className="max-h-[50vh] overflow-y-auto p-2 space-y-1 scroll-hint">
              {items.map((it, idx) => (
                <li key={it.link ?? `${categoryKey}-${idx}`}>
                  {it.link ? (
                    <Link
                      href={it.link}
                      prefetch={false}
                      onClick={onItemClick}
                      className="block rounded-md border border-transparent hover:text-orange-500 px-2 py-2 text-sm text-neutral-800"
                    >
                      {it.name}
                    </Link>
                  ) : (
                    <span className="block rounded-md px-2 py-2 text-sm text-neutral-800">
                      {it.name}
                    </span>
                  )}
                </li>
              ))}
              {/* <li className="pt-1">
                <Link
                  href={viewMoreHref}
                  prefetch={false}
                  onClick={onItemClick}
                  className="inline-block text-xs font-semibold text-blue-600 hover:text-blue-800"
                >
                  View More →
                </Link>
              </li> */}
            </ul>
          )}
        </div>
      )}
    </section>
  );
}
