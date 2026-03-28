import { Button } from "@/components/ui/button";
import { RotateCcw } from "lucide-react";
import { usePathname } from "next/navigation";
import { useRouter } from "next/navigation";
import React from "react";

const ResetButton = () => {
  const router = useRouter();

  const pathname = usePathname();

  const handleReset = () => {
    router.push(pathname ?? "");
  };

  return (
    <div className="relative my-2">
      <form>
        <Button
          onClick={handleReset}
          className="
  group
  flex items-center gap-1.5

  border border-red-400/40
  bg-red-50
  text-red-700

  hover:bg-red-100
  hover:border-red-500

  transition-all duration-200 ease-out
  hover:-translate-y-[1px]
  hover:shadow-sm

  active:scale-[0.97]
  active:shadow-none

  focus-visible:ring-2
  focus-visible:ring-red-300
  focus-visible:ring-offset-1
"
        >
          <RotateCcw
            className="
    h-4 w-4
    transition-transform duration-300 ease-out
    group-hover:rotate-[-35deg]
    group-active:rotate-[-180deg]
  "
          />
          Reset
        </Button>
      </form>
    </div>
  );
};

export default ResetButton;
