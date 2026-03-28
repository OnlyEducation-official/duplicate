import type { Config } from "tailwindcss"
const {
  default: flattenColorPalette,
} = require("tailwindcss/lib/util/flattenColorPalette");


const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/app/supabase-auth/**/*.{js,ts,jsx,tsx}",
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./src/pages/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
    "./src/modules/**/*.{js,ts,jsx,tsx}",
    "./src/app/*.{js,ts,jsx,tsx}",
    "./src/*.{js,ts,jsx,tsx}",
    "./src/app/(listing)/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "8px",
      screens: {
        lg: "1024px",
      },
    },
    extend: {
      screens: {
        xlg: "1124px",
      },
      boxShadow: {
        input: `0px 2px 3px -1px rgba(0,0,0,0.1), 0px 1px 0px 0px rgba(25,28,33,0.02), 0px 0px 0px 1px rgba(25,28,33,0.08)`,
      },
      typography: {
        DEFAULT: {
          css: {
            "--tw-prose-body": "#333",
            "--tw-prose-headings": "#000",
            "--tw-prose-links": "#2563eb",
            "--tw-prose-links-hover": "#1e40af",
            "--tw-prose-bold": "#000",
            "--tw-prose-counters": "#4b5563",
            "--tw-prose-bullets": "#6b7280",
            "--tw-prose-quotes": "#9ca3af",
            "--tw-prose-quote-borders": "#d1d5db",
            "--tw-prose-hr": "#e5e7eb",
            "--tw-prose-th-borders": "#9ca3af",
            "--tw-prose-td-borders": "#e5e7eb",
            h1: {
              "scroll-margin-top": "1.25rem",
              fontSize: "2.25rem",
              fontWeight: "800",
              lineHeight: "1.3",
              letterSpacing: "-0.02em",
              "@screen lg": {
                fontSize: "3rem",
              },
            },
            h2: {
              marginTop: "2.5rem",
              scrollMarginTop: "1.25rem",
              fontSize: "1.875rem",
              fontWeight: "600",
              paddingBottom: "0.5rem",
              borderBottomWidth: "1px",
              transition: "color 150ms ease-in-out",
            },
            h3: {
              marginTop: "2rem",
              scrollMarginTop: "1.25rem",
              fontSize: "1.5rem",
              fontWeight: "600",
            },
            p: {
              marginTop: "1.5rem",
              lineHeight: "1.75",
            },
            blockquote: {
              marginTop: "1.5rem",
              paddingLeft: "1.5rem",
              fontStyle: "italic",
              borderLeftWidth: "2px",
              borderColor: "inherit",
            },
            ul: {
              marginTop: "1.5rem",
              marginLeft: "1.5rem",
              listStyleType: "disc",
              "& > li": {
                marginTop: "0.5rem",
              },
            },
            table: {
              marginTop: "1.5rem",
              width: "100%",
              overflowX: "auto",
              tableLayout: "auto",
              th: {
                padding: "0.5rem 1rem",
                fontWeight: "700",
                borderWidth: "1px",
                textAlign: "left",
              },
              td: {
                padding: "0.5rem 1rem",
                borderWidth: "1px",
                textAlign: "left",
              },
              "tbody tr:nth-child(even)": {
                backgroundColor: "#f9fafb",
              },
            },
          },
        },
      },
      backgroundImage: {
        "custom-gradient":
          "linear-gradient(to right, #FFB76B 0%, #FFA73D 30%, #FF7C00 60%, #FF7F04 100%)",
      },
      colors: {
        transparent: "transparent",
        light: "#fff",
        dark: "#09090b",
        accent: "#c9c9c9",
        foreground: "#27272a",
        secondary: "#A1A1A1",
        bluelink: "#2463eb",
        error: "#ff3333",
        borderLight: "#c7c7c7",
        attempted: "#006400",
        MarkAnswered: "#c49102",
        visited: "#E1361B",
        currQuestion: "#115e5d",
        notVisited: "#fff",
        marked: "#1D8CE0",
        greenDark: "#041a19",
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "#fff",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        gradientMove: {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" },
        },
        "collapsible-down": {
          from: { height: "0" },
          to: { height: "var(--radix-collapsible-content-height)" },
        },
        "collapsible-up": {
          from: { height: "var(--radix-collapsible-content-height)" },
          to: { height: "0" },
        },
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        blink: {
          from: { opacity: "1" },
          "50%": { opacity: "0" },
        },
        scroll: {
          to: {
            transform: "translate(calc(-50% - 0.5rem))",
          },
        },
      },
      animation: {
        gradient: "gradientMove 3s infinite",
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "collapsible-down": "collapsible-down 0.2s ease-out",
        "collapsible-up": "collapsible-up 0.2s ease-out",
        blink: "blink 1s infinite",
        scroll:
          "scroll var(--animation-duration, 40s) var(--animation-direction, forwards) linear infinite",
      },
    },
  },
  plugins: [
    require("tailwindcss-animate"),
    require("@tailwindcss/typography"),

    addVariablesForColors,
  ],
};

function addVariablesForColors({ addBase, theme }: any) {
  const allColors = flattenColorPalette(theme("colors"));
  const newVars = Object.fromEntries(
    Object.entries(allColors).map(([key, val]) => [`--${key}`, val])
  );

  addBase({
    ":root": newVars,
  });
}

export default config;
