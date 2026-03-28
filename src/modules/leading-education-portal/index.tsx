import { Book, FileText, GraduationCap, Newspaper, PenTool, Users } from "lucide-react";
import Link from "next/link";

export default function LeadingEducationPortal() {
  const cards = [
    {
      title: "College",
      icon: GraduationCap,
      description:
        "Explore over 25,000+ colleges to find the right one for you.",
      url: "/university-list/management",
    },
    {
      title: "Courses",
      icon: Book,
      description: "Choose from over 500+ trending courses across India.",
      url: "/course-list/management",
    },
    {
      title: "Admission",
      icon: Users,
      description: "Apply to top institutions with our streamlined process.",
      url: "/university-list/management",
    },
    {
      title: "Exams",
      icon: PenTool,
      description:
        "Access 500+ government & competitive entrance exams resources.",
      url: "/exams-list/management",
    },
    {
      title: "Educational News",
      icon: Newspaper,
      description: "Stay updated with the latest education trends, policy changes, and academic insights across India.",
      url: "/news",
    },
    {
      title: "Articles",
      icon: FileText,
      description: "Explore in-depth articles on education, career guidance, learning strategies, and academic success.",
      url: "/articles",
    }
  ];

  return (
    <section>
      <div className="px-4 container max-w-[1300px] pb-8 md:px-8 lg:px-12">
        <h2 className="text-start lg:text-center text-slate-900 font-bold tracking-tight py-5 sm:py-8 text-xl sm:text-2xl md:text-3xl">
          India's Leading Education Platform
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-4 sm:gap-6 ">
          {cards.map((card, index) => (
            <Link
              href={`${card.url}`}
              key={index}
              className="group block h-full focus:outline-none"
              aria-label={card.title}
            >
              <div
                className="relative h-full rounded-2xl border border-slate-200 bg-white/80 backdrop-blur
                       shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md
                       ring-1 ring-transparent hover:ring-blue-200 focus-visible:ring-2 focus-visible:ring-blue-500 "
              >
                {/* decorative highlight */}
                <div className="pointer-events-none absolute -top-10 h-24 w-24 rounded-2xl bg-blue-100/40 blur-2xl opacity-0 group-hover:opacity-100 transition" />

                <div className="p-4 sm:p-6 flex h-full flex-col bg-gray-50 rounded-2xl">
                  {/* Icon */}
                  <div className="mb-4 inline-flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 ring-1 ring-inset ring-blue-100">
                    <card.icon className="size-6 text-blue-600" />
                  </div>

                  {/* Title */}
                  <h3 className="text-lg sm:text-xl font-semibold text-slate-900 leading-snug group-hover:text-blue-700 transition-colors">
                    {card.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {card.description}
                  </p>

                  {/* Subtle affordance */}
                  <div className="mt-4 sm:mt-6 flex items-center gap-2 text-sm font-medium text-blue-700  transition">
                    Explore
                    <svg
                      viewBox="0 0 24 24"
                      className="size-4 translate-x-0 group-hover:translate-x-0.5 transition"
                      aria-hidden="true"
                    >
                      <path d="M5 12h12M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
