import { cn } from "@/lib/utils";
import { ComparisonTabsProps } from "@/types/types";
import { BookOpen, Building, Library, TrendingUp, Trophy } from "lucide-react";

export function ComparisonTabs({
  activeTab,
  setActiveTab,
}: ComparisonTabsProps) {
  const tabs = [
    { title: "Rankings", icon: <Trophy className="h-4 w-4" /> },
    { title: "Fees & Packages", icon: <TrendingUp className="h-4 w-4" /> },
    { title: "College Details", icon: <Building className="h-4 w-4" /> },
    { title: "Facilities", icon: <Library className="h-4 w-4" /> },
    { title: "Courses Offered", icon: <BookOpen className="h-4 w-4" /> },
  ];

  return (
    <div className="bg-[#f8f9fe] border-b">
      <div className="flex overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.title}
            onClick={() => setActiveTab(tab.title)}
            className={cn(
              "flex items-center gap-2 px-6 py-3 text-sm font-medium whitespace-nowrap transition-colors",
              activeTab === tab.title
                ? "bg-white border-t-2 border-blue-600 text-blue-600"
                : "text-gray-600 hover:text-gray-800"
            )}
          >
            {tab.icon}
            {tab.title}
          </button>
        ))}
      </div>
    </div>
  );
}
