import { Input } from "@/components/ui/input";
import React, { useContext, useEffect, useState } from "react";
import { Rating } from "@smastrom/react-rating";

import "@smastrom/react-rating/style.css";
import { Button } from "@/components/ui/button";
import { RocketIcon} from "lucide-react";

import { toast } from "sonner";
import { ResumeInfoContext } from "../../context/ResumeInfoContext";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const Skills: React.FC = () => {
  const [skillsList, setSkillsList] = useState<any[]>([
    {
      name: "",
      rating: 0,
    },
  ]);

  const [loading, setLoading] = useState<boolean>(false);
  const { resumeInfo, setResumeInfo } = useContext<any>(ResumeInfoContext);

  useEffect(() => {
    if (Array.isArray(resumeInfo?.skills) && resumeInfo.skills.length > 0) {
      setSkillsList(resumeInfo.skills);
    }
  }, []);

  const handleChange = (index: number, name: string, value: any) => {
    const newEntries = [...skillsList];
    newEntries[index][name] = value;
    setSkillsList(newEntries);
  };

  const AddNewSkills = () => {
    setSkillsList([
      ...skillsList,
      {
        name: "",
        rating: 0,
      },
    ]);
  };

  const RemoveSkills = () => {
    setSkillsList((prev) => prev.slice(0, -1));
  };

  const onSave = () => {
    toast.success("Details updated !");
  };

  useEffect(() => {
    setResumeInfo({
      ...resumeInfo,
      skills: skillsList,
    });
  }, [skillsList]);

  return (
    <Card className="w-full mt-10 transform transition-all duration-300 shadow-lg hover:shadow-xl border-t-4 border-t-red-600">
      <CardHeader className="space-y-1 bg-gradient-to-r from-red-50 to-red-100 rounded-t-lg p-5">
        <CardTitle className="flex items-center gap-2 text-xl  bg-gradient-to-r from-red-600 to-yellow-600 bg-clip-text text-transparent">
          <RocketIcon className="h-5 w-5 text-red-500" />
          Skills
        </CardTitle>
        <CardDescription className="text-red-600">
          Add Your top professional key skills
        </CardDescription>
      </CardHeader>
      <CardContent className="p-6 bg-white">
        <div>
          {skillsList?.map((item: any, index: number) => (
            <div
              key={index}
              className="flex justify-between mb-2 border rounded-lg p-3"
            >
              <div>
                <label className="text-xs">Name</label>
                <Input
                  className="w-full"
                  defaultValue={item.name}
                  onChange={(e) => handleChange(index, "name", e.target.value)}
                />
              </div>
              <Rating
                style={{ maxWidth: 120 }}
                value={item.rating}
                onChange={(v: any) => handleChange(index, "rating", v)}
              />
            </div>
          ))}
        </div>
        <div className="flex justify-between">
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={AddNewSkills}
              className="text-primary"
            >
              + Add More Skill
            </Button>
            <Button
              variant="outline"
              onClick={RemoveSkills}
              className="text-primary"
            >
              - Remove
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default Skills;
