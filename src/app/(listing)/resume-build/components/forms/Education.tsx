import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { School } from "lucide-react";
import React, { useContext, useEffect, useState } from "react";
import { toast } from "sonner";
import { ResumeInfoContext } from "../../context/ResumeInfoContext";
import { Textarea } from "@headlessui/react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface EducationEntry {
  universityName: string;
  degree: string;
  major: string;
  startDate: string;
  endDate: string;
  description: string;
}

const initialEducationEntry: EducationEntry = {
  universityName: "",
  degree: "",
  major: "",
  startDate: "",
  endDate: "",
  description: "",
};

const Education: React.FC = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const { resumeInfo, setResumeInfo } = useContext<any>(ResumeInfoContext);
  const [educationalList, setEducationalList] = useState<EducationEntry[]>([
    initialEducationEntry,
  ]);

  useEffect(() => {
    if (
      Array.isArray(resumeInfo?.education) &&
      resumeInfo.education.length > 0
    ) {
      setEducationalList(resumeInfo.education);
    }
  }, []);

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    index: number
  ) => {
    const { name, value } = event.target;
    setEducationalList((prev) => {
      const newEntries = [...prev];
      newEntries[index] = { ...newEntries[index], [name]: value };
      return newEntries;
    });
  };

  const AddNewEducation = () => {
    setEducationalList([...educationalList, { ...initialEducationEntry }]);
  };

  const RemoveEducation = () => {
    setEducationalList((prev) => prev.slice(0, -1));
  };

  const onSave = () => {
    toast("Details updated!");
  };

  useEffect(() => {
    setResumeInfo({
      ...resumeInfo,
      education: educationalList,
    });
  }, [educationalList]);

  return (
    <Card className="w-full mt-10 transform transition-all duration-300 shadow-lg hover:shadow-xl border-t-4 border-t-orange-600">
      <CardHeader className="space-y-1 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-t-lg p-5">
        <CardTitle className="flex items-center gap-2 text-xl  bg-gradient-to-r from-orange-600 to-yellow-600 bg-clip-text text-transparent">
          <School className="h-5 w-5 text-orange-500" />
          Educational Details
        </CardTitle>
        <CardDescription className="text-orange-600">
          Add your education details
        </CardDescription>
      </CardHeader>
      <CardContent className="p-6 bg-white">
        <div>
          {educationalList.map((item, index) => (
            <div key={index}>
              <div className="grid grid-cols-2 gap-3 border p-3 my-5 rounded-lg">
                <div className="col-span-2">
                  <label>University Name</label>
                  <Input
                    name="universityName"
                    onChange={(e) => handleChange(e, index)}
                    value={item.universityName}
                  />
                </div>
                <div>
                  <label>Degree</label>
                  <Input
                    name="degree"
                    onChange={(e) => handleChange(e, index)}
                    value={item.degree}
                  />
                </div>
                <div>
                  <label>Specialization</label>
                  <Input
                    name="major"
                    onChange={(e) => handleChange(e, index)}
                    value={item.major}
                  />
                </div>
                <div>
                  <label>Start Date</label>
                  <Input
                    type="month"
                    name="startDate"
                    onChange={(e) => handleChange(e, index)}
                    value={item.startDate}
                  />
                </div>
                <div>
                  <label>End Date</label>
                  <Input
                    type="month"
                    name="endDate"
                    onChange={(e) => handleChange(e, index)}
                    value={item.endDate}
                  />
                </div>
                <div className="col-span-2">
                  <label>Description</label>
                  <Textarea
                    className="w-full border border-gray-500 rounded-md"
                    name="description"
                    onChange={(e) => handleChange(e, index)}
                    value={item.description}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-between">
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={AddNewEducation}
              className="text-primary"
            >
              + Add More Education
            </Button>
            <Button
              variant="outline"
              onClick={RemoveEducation}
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

export default Education;
