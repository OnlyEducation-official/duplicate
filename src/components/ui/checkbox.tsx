"use client";

import * as React from "react";
import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { Check } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

/* Checkbox Variants */

const checkboxVariants = cva(
  "peer shrink-0 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-all",
  {
    variants: {
      variant: {
        /* Default (current ShadCN style) */
        default:
          "h-4 w-4 border border-gray-400 rounded-sm data-[state=checked]:bg-orange-500 data-[state=checked]:text-white",

        /* Modern Animated Variant */
        modern: `
          h-[18px] w-[18px]
          rounded-full
          border-2 border-gray-300
          bg-white

          transition-all duration-200 ease-out

          hover:border-[#f38222]
          hover:shadow-sm

          focus-visible:ring-2
          focus-visible:ring-[#f38222]/30
          focus-visible:ring-offset-1

          data-[state=checked]:bg-[#f38222]
          data-[state=checked]:border-[#f38222]
          data-[state=checked]:text-white

          data-[state=checked]:scale-110
          data-[state=checked]:shadow-[0_0_0_3px_rgba(243,130,34,0.15)]

          active:scale-95
        `,
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

/* Props */

export interface CheckboxProps
  extends
    React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>,
    VariantProps<typeof checkboxVariants> {}

/* Component */

const Checkbox = React.forwardRef<
  React.ElementRef<typeof CheckboxPrimitive.Root>,
  CheckboxProps
>(({ className, variant, ...props }, ref) => (
  <CheckboxPrimitive.Root
    ref={ref}
    className={cn(checkboxVariants({ variant }), className)}
    {...props}
  >
    <CheckboxPrimitive.Indicator className="flex items-center justify-center text-current">
      <Check className="h-3.5 w-3.5" />
    </CheckboxPrimitive.Indicator>
  </CheckboxPrimitive.Root>
));

Checkbox.displayName = "Checkbox";

export { Checkbox, checkboxVariants };
