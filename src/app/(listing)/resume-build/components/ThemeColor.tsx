import React, { useContext, useState, useEffect } from "react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { LayoutGrid } from "lucide-react";
import { ResumeInfoContext } from "../context/ResumeInfoContext";

function ThemeColor() {
  const defaultColor = "#ff6666"; // Default color
  const colors = [
    "#FF0000",
    "#ff6666",
    "#e8e4ec",
    "#00FF00",
    "#0000FF", // Primary Colors
    "#FFFF00",
    "#FF00FF",
    "#00FFFF",
    "#000000",
    "#808080",
    "#C0C0C0",
    "#FFFFFF",
    "#FFA500",
    "#800080",
    "#008000",
    "#000080",
    "#808000",
    "#800000",
    "#008080",
    "#4B0082",
    "#FFD700",
    "#DC143C",
    "#FF5733",
    "#33FF57",
    "#3357FF",
    "#FF33A1",
    "#A133FF",
    "#33FFA1",
    "#FF7133",
    "#71FF33",
    "#7133FF",
    "#FF3371",
    "#33FF71",
    "#3371FF",
    "#A1FF33",
    "#33A1FF",
    "#FF5733",
    "#5733FF",
    "#33FF5A",
    "#5A33FF",
    "#FF335A",
    "#335AFF",
  ];

  const { resumeInfo, setResumeInfo } = useContext(ResumeInfoContext);
  const [selectedColor, setSelectedColor] = useState(
    defaultColor
  );

  // Only set the default color if it's not already set
  useEffect(() => {
    if (!resumeInfo?.themeColor) {
      setResumeInfo({
        ...resumeInfo,
        themeColor: defaultColor,
      });
    }
  }, [resumeInfo, setResumeInfo, defaultColor]);

  const onColorSelect = (color: string) => {
    setSelectedColor(color);
    setResumeInfo({
      ...resumeInfo,
      themeColor: color,
    });
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" size="sm" className="flex gap-2">
          <LayoutGrid /> Theme
        </Button>
      </PopoverTrigger>
      <PopoverContent>
        <h2 className="mb-2 text-sm font-bold">Select Theme Color</h2>

        {/* Predefined Colors */}
        <div className="grid grid-cols-5 gap-3">
          {colors.map((item, index) => (
            <div
              key={index}
              onClick={() => onColorSelect(item)}
              className={`h-6 w-6 rounded-full cursor-pointer
              hover:border-black border ${
                selectedColor === item ? "border-2 border-black" : ""
              }`}
              style={{ background: item }}
            ></div>
          ))}
        </div>

        {/* Color Picker */}
        <div className="mt-4 flex items-center gap-3">
          <input
            type="color"
            value={selectedColor}
            onChange={(e) => onColorSelect(e.target.value)}
            className="w-10 h-10 border rounded-lg cursor-pointer"
          />
          <span className="text-sm">Pick Custom Color</span>
        </div>
      </PopoverContent>
    </Popover>
  );
}

export default ThemeColor;