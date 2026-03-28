import React, { useContext } from "react";
import { ResumeInfoContext } from "../../context/ResumeInfoContext";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { User, Briefcase, MapPin, Phone, Mail, CircleUser } from "lucide-react";

// Define the field name type as a string literal union of all possible field names
type FieldName = "firstName" | "lastName" | "jobTitle" | "address" | "phone" | "email";

// Define the ResumeInfoType interface with all expected properties
export interface ResumeInfoType {
  firstName?: string;
  lastName?: string;
  jobTitle?: string;
  address?: string;
  phone?: string;
  email?: string;
}

// Define our input field type
interface InputField {
  label: string;
  name: FieldName;
  icon: React.ReactNode;
  required: boolean;
  colSpan: number;
}

const PersonalDetail = () => {
  const { resumeInfo, setResumeInfo } = useContext(ResumeInfoContext);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setResumeInfo({
      ...resumeInfo,
      [name]: value,
    });
  };

  const inputFields: InputField[] = [
    {
      label: "First Name",
      name: "firstName",
      icon: <User className="w-4 h-4 text-blue-500" />,
      required: true,
      colSpan: 1,
    },
    {
      label: "Last Name",
      name: "lastName",
      icon: <User className="w-4 h-4 text-blue-500" />,
      required: true,
      colSpan: 1,
    },
    {
      label: "Job Title",
      name: "jobTitle",
      icon: <Briefcase className="w-4 h-4 text-purple-500" />,
      required: true,
      colSpan: 2,
    },
    {
      label: "Address",
      name: "address",
      icon: <MapPin className="w-4 h-4 text-emerald-500" />,
      required: false,
      colSpan: 2,
    },
    {
      label: "Phone",
      name: "phone",
      icon: <Phone className="w-4 h-4 text-indigo-500" />,
      required: false,
      colSpan: 1,
    },
    {
      label: "Email",
      name: "email",
      icon: <Mail className="w-4 h-4 text-cyan-500" />,
      required: false,
      colSpan: 1,
    },
  ];

  // Function to safely get a field value
  const getFieldValue = (fieldName: FieldName): string | undefined => {
    return resumeInfo?.[fieldName];
  };

  return (
    <Card className="w-full mt-10 transform transition-all duration-300 shadow-lg hover:shadow-xl border-t-4 border-t-blue-500">
      <CardHeader className="space-y-1 bg-gradient-to-r from-blue-50 to-purple-50 rounded-t-lg p-5">
        <CardTitle className="flex items-center gap-2 text-xl  bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          <CircleUser className="h-6 w-6 text-blue-500" />
          Personal Details
        </CardTitle>
        <CardDescription className="text-blue-600">
          Let's start with your basic information
        </CardDescription>
      </CardHeader>
      <CardContent className="p-6 bg-white">
        <form className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            {inputFields.map((field) => (
              <div
                key={field.name}
                className={`space-y-2 ${
                  field.colSpan === 2 ? "col-span-2" : ""
                }`}
              >
                <label className="text-sm font-medium flex items-center gap-2 text-gray-700">
                  {field.icon}
                  {field.label}
                  {field.required && (
                    <span className="text-red-500 animate-pulse">*</span>
                  )}
                </label>
                <div className="relative group">
                  <Input
                    name={field.name}
                    defaultValue={getFieldValue(field.name)}
                    required={field.required}
                    onChange={handleInputChange}
                    className="transition-all duration-200 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 hover:border-gray-300"
                    placeholder={`Enter your ${field.label.toLowerCase()}`}
                  />
                  <div className="absolute inset-0 border border-transparent group-hover:border-blue-500/10 pointer-events-none rounded-md transition-all duration-200" />
                </div>
              </div>
            ))}
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default PersonalDetail;