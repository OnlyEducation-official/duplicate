import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary text-blue-500 hover:bg-primary/80",
        secondary:
          "border-transparent bg-secondary text-gray-500 hover:bg-secondary/80",
        destructive:
          "border-transparent bg-destructive text-red-500 hover:bg-destructive/80",
        outline: "",
        /* NEW FILTER VARIANT */

        filter: `
          border border-[#f38222]/30
          bg-[#f38222]/10
          text-[#f38222]
          hover:bg-[#f38222]
          hover:text-white
          hover:border-[#f38222]
          transition-all duration-200
        `,
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps
  extends
    React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
