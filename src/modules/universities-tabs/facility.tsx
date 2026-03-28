"use client";

import {
  Laptop,
  School,
  Wind,
  Video,
  Music,
  Building,
  Home,
  Coffee,
  Computer,
  Users,
  Building2,
  HeartPulse,
  PartyPopper,
  Palette,
  MonitorSmartphone,
  GraduationCap,
  Monitor,
  Gift,
  Hotel,
  Dumbbell,
  Activity,
  Hospital,
  UtensilsCrossed,
  Globe,
  Theater,
  Library,
  Stethoscope,
  BookOpen,
  Briefcase,
  Trophy,
  TreePine,
  MailPlus,
  FlaskConical,
  Search,
  ShoppingBag,
  Users2,
  Waves,
  Bus,
  VideoIcon,
  Wifi,
  Store,
  HomeIcon,
  MonitorPlay,
  BuildingIcon,
} from "lucide-react";

interface FacilityProps {
  facilities: {
    id: number;
    title: string;
  }[];
}

export default function Facility({ facilities }: FacilityProps) {
  const getIcon = (title: string) => {
    const iconMap: { [key: string]: React.ReactNode } = {
      "Math Lab": <Laptop className="w-5 h-5" />,
      "Academic Zone": <School className="w-5 h-5" />,
      "A/C": <Wind className="w-5 h-5" />,
      "AV Lab": <Video className="w-5 h-5" />,
      Auditorium: <Music className="w-5 h-5" />,
      ATM: <Building className="w-5 h-5" />,
      "Boys Hostel": <Home className="w-5 h-5" />,
      Canteen: <Coffee className="w-5 h-5" />,
      "Computer Lab": <Computer className="w-5 h-5" />,
      CSC: <Users className="w-5 h-5" />,
      "Convo. Hall": <Building2 className="w-5 h-5" />,
      Counselling: <HeartPulse className="w-5 h-5" />,
      Fest: <PartyPopper className="w-5 h-5" />,
      "Cultural zone": <Palette className="w-5 h-5" />,
      "Digi sign": <MonitorSmartphone className="w-5 h-5" />,
      "Education Festival": <GraduationCap className="w-5 h-5" />,
      "Planning lab": <Monitor className="w-5 h-5" />,
      "Free Laptop": <Gift className="w-5 h-5" />,
      "Girls Hostel": <Hotel className="w-5 h-5" />,
      "Guest house": <Hotel className="w-5 h-5" />,
      Gym: <Dumbbell className="w-5 h-5" />,
      Gymkhana: <Activity className="w-5 h-5" />,
      Hospital: <Hospital className="w-5 h-5" />,
      Mess: <UtensilsCrossed className="w-5 h-5" />,
      "International Center": <Globe className="w-5 h-5" />,
      Theatre: <Theater className="w-5 h-5" />,
      Library: <Library className="w-5 h-5" />,
      "Medical Facilities": <Stethoscope className="w-5 h-5" />,
      "Cls. Room": <BookOpen className="w-5 h-5" />,
      Music: <Music className="w-5 h-5" />,
      Placement: <Briefcase className="w-5 h-5" />,
      Sports: <Trophy className="w-5 h-5" />,
      Grounds: <TreePine className="w-5 h-5" />,
      "post off.": <MailPlus className="w-5 h-5" />,
      "Practical Labs": <FlaskConical className="w-5 h-5" />,
      "R&D": <Search className="w-5 h-5" />,
      "Residential Institute": <BuildingIcon className="w-5 h-5" />,
      "Residential Zone": <Building2 className="w-5 h-5" />,
      "Residential Faculty Zone": <BuildingIcon className="w-5 h-5" />,
      Shopping: <ShoppingBag className="w-5 h-5" />,
      Club: <Users2 className="w-5 h-5" />,
      "Swimming Pool": <Waves className="w-5 h-5" />,
      "Trans.": <Bus className="w-5 h-5" />,
      "video Call": <VideoIcon className="w-5 h-5" />,
      WiFi: <Wifi className="w-5 h-5" />,
      Cafeteria: <Store className="w-5 h-5" />,
      Hostel: <HomeIcon className="w-5 h-5" />,
      "E-Classroom": <MonitorPlay className="w-5 h-5" />,
    };

    return iconMap[title] || <Building />;
  };

  return (
    <section className="w-full py-10 rounded-xl bg-gradient-to-b from-white to-gray-50 border border-gray-100">
      <div className="max-w-[1400px] mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 tracking-tight">
            Campus Facilities
          </h2>

          <div className="h-[2px] flex-1 ml-6 bg-gradient-to-r from-[#f38222] to-transparent rounded-full" />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2
sm:grid-cols-3
md:grid-cols-4
lg:grid-cols-3
gap-3 sm:gap-4">
          {facilities.map((facility) => (
            <div
              key={facility.id}
              className={`
      group
      relative
      flex
      items-center
      gap-3
      px-4
      py-3
      rounded-xl
      bg-white
      border
      border-gray-100
      shadow-sm
      transition-all
      duration-300
      hover:-translate-y-1
      hover:shadow-lg
      hover:border-[#f38222]/40
      cursor-pointer

      ${Object.keys(facilities).length === 50 && "basis-[calc(25%-8px)] flex-grow-0"}
      sm:flex-[1_1_calc(33.333%-12px)]
      md:flex-[1_1_calc(25%-12px)]
      lg:flex-[1_1_calc(20%-14px)]
      xl:flex-[1_1_calc(16.666%-14px)]
      `}
            >
              {/* Icon */}
              <div
                className="
        flex
        items-center
        justify-center
        w-9
        h-9
        rounded-lg
        bg-orange-50
        text-[#f38222]
        transition-all
        duration-300
        group-hover:bg-[#f38222]
        group-hover:text-white
        group-hover:scale-110
        "
              >
                <div className="w-5 h-5 flex items-center justify-center">
                  {getIcon(facility.title)}
                </div>
              </div>

              {/* Facility Title */}
              <span
                className="
        text-sm
        font-medium
        text-gray-700
        leading-tight
        group-hover:text-gray-900
        transition-colors
        "
              >
                {facility.title}
              </span>

              {/* Hover Glow */}
              <div
                className="
        absolute
        inset-0
        rounded-xl
        opacity-0
        group-hover:opacity-100
        transition
        pointer-events-none
        bg-gradient-to-r
        from-[#f38222]/10
        to-transparent
        "
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
