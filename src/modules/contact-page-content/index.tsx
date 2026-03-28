import React from "react";
import { Phone, Mail, MapPin, LucideIcon } from "lucide-react";
import Link from "next/link";

interface ContactCardProps {
  icon: React.ReactElement<LucideIcon>;
  content: string;
  bgColor: string;
}

const ContactUsPage = () => {
  return (
    <div className="max-w-4xl mx-auto p-4 text-center text-black  md:h-[42dvh] flex flex-col justify-center items-center ">
      <div className=" w-fit bg-orange-200 text-black px-4 py-1 rounded-full mb-4">
        CONTACT INFORMATION
      </div>
      <h1 className="text-4xl md:text-5xl font-bold mb-8">
        Come and visit our office
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link href="tel:022 4500 8619">
          <ContactCard
            icon={<Phone className="w-6 h-6" />}
            content="022 4500 8619"
            bgColor="bg-purple-200"
          />
        </Link>
        <Link href="mailto:info@onlyeducation.in">
          <ContactCard
            icon={<Mail className="w-6 h-6" />}
            content="info@onlyeducation.in"
            bgColor="bg-pink-200"
          />
        </Link>
        <Link
          target="_blank"
          href={"https://maps.app.goo.gl/GpxwLqdf486kfd6k8"}
        >
          <ContactCard
            icon={<MapPin className="w-6 h-6" />}
            content="Navi Mumbai, MH"
            bgColor="bg-yellow-200"
          />
        </Link>
      </div>
    </div>
  );
};

const ContactCard: React.FC<ContactCardProps> = ({
  icon,
  content,
  bgColor,
}) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md flex flex-col items-center">
      <div className={`${bgColor} p-3 rounded-full mb-4`}>{icon}</div>
    
      <p >{content}</p>
    </div>
  );
};


export default ContactUsPage;
