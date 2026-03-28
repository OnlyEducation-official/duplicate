"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface Testimonial {
  id: number;
  content: string;
  author: string;
  logo: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    content:
      "I was struggling to find the right direction for my MBA applications. Only Education helped me discover my strengths and craft a compelling story. Their expertise and encouragement made the process enjoyable and rewarding. I couldn't have done it without their guidance!",
    author: "Saggam Praveena",
    logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/saggam_praveena_3ed69b70c5.png",
  },
  {
    id: 2,
    content:
      "Only Education turned my aspiration of studying law abroad into a reality! Their team's extensive knowledge and personalized support navigated me through the complex application process with ease. I'm forever grateful for their guidance and care.",
    author: "Swapnil Madgude",
    logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/swapnil_madgude_5909dc6f12.png",
  },
  {
    id: 3,

    content:
      "The educational counseling session for the BAF course was extremely helpful. The counselor provided detailed insights about the curriculum, job prospects, and future scope. They helped me understand the differences between BAF and other commerce programs.",
    author: "Shahrukh Shaikh",
    logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/shahrukh_shaikh_e65149e95b.png",
  },
  {
    id: 4,
    content:
      "Only Education International Pvt Ltd is an educational institution that plays a crucial role in education and The staff is friendly and accessible, and that the consultants helped them with their study programs, university selection, and visa processes.Thank you Only Education.",
    author: "Arsh Shaikh",
    logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/Arsh_shaikh_e000e791a9.png",
  },
  {
    id: 5,
    content:
      "Only Education Firm is a true lifesaver! Their guidance and expertise helped me get into my dream design school. Mr. Dev and his team are top-notch professionals in the field",
    author: "Prem Bakwad",
    logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/prem_bakwad_472f622fe4.png",
  },

  {
    id: 6,
    content:
      "I can't thank Only Education Firm enough for their guidance. Their personalized approach helped me secure a spot at my top-choice design college. Mr. Dev truly knows the industry inside out!",
    author: "Piyush Tomar",
    logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/piyush_tomar_bfeafd2ee8.png",
  },
  {
    id: 7,
    content:
      "This firm's in-depth knowledge of engineering programs abroad is truly unparalleled, and their ability to find the perfect fit for me was impressive and greatly appreciated! Their application process was remarkably smooth, efficient, and well-organized.",
    author: "Santosh Sawant",
    logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/santosh_sawant_c7481c724f.png",
  },
  {
    id: 8,
    content:
      "Only Education's expert guidance helped me get into a top MBA college in Navi Mumbai! Their website and counseling team were invaluable resources.",
    author: "Rutik Shirke",
    logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/rutik_shirke_9060a1a2b5.png",
  },
  {
    id: 9,
    content:
      "I had a smooth experience to my daughter law course application thanks to counselor. Their insights were helped me navigate the process with ease.",
    author: "Rehana Choudhari",
    logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/Rehana_chaoudhari_6c1776d4a6.png",
  },
  {
    id: 10,
    content:
      "We were looking for proper counsellor where we can get guidance as well as help for admission, my friend recommended Only Education firm which Vashi,and actually help me in counselling and for admission process also for MBBS. Very Greatful!",
    author: "Satish Sagat",
    logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/satish_sagat_3fb0d2bb51.png",
  },
  {
    id: 11,
    content:
      "The MBBS admissions process was much smoother with the help of OnlyEducation Counseling. Their expert guidance made all the difference",
    author: "Amit Khengare",
    logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/amit_khengare_9377cb1c0a.png",
  },
  {
    id: 12,
    content:
      "I am thankful to the entire team of Only Education. They have been very supportive and helped me my brother admission  thoroughly. Special thanks to Dev sir and Team  for their counseling  guidance.",
    author: "Anil Badapure",
    logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/Anil_badapure_c878c27fb1.png",
  },
];

export function Testimonials() {
  const [currentPage, setCurrentPage] = useState(0);
  const testimonialsPerPage = 3;
  const totalPages = Math.ceil(testimonials.length / testimonialsPerPage);

  const nextPage = () => {
    setCurrentPage((prevPage) => (prevPage + 1) % totalPages);
  };

  const prevPage = () => {
    setCurrentPage((prevPage) => (prevPage - 1 + totalPages) % totalPages);
  };

  const currentTestimonials = testimonials.slice(
    currentPage * testimonialsPerPage,
    (currentPage + 1) * testimonialsPerPage,
  );

  return (
    <section className=" border-b md:px-8 lg:px-12 ">
      <div className=" mh-auto flex items-center justify-center py-5 sm:py-9 md:py-9">
        <div className="container max-w-[1300px] px-4">
          <div className="flex justify-center mb-6">
            <h2 className=" text-dark  md:text-3xl text-xl sm:text-2xl pl-2 lg:pl-0 font-bold inline-block">
              Wall of Trust
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {currentTestimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="group  p-6 rounded-2xl shadow-sm hover:shadow-xl 
                relative overflow-hidden transition-all duration-300 ease-in-out 
                h-full flex flex-col justify-between hover:-translate-y-2 
                hover:bg-gray-50 cursor-pointer"
              >
                <Quote
                  className="text-gray-200 absolute top-2 left-2 w-8 h-8 
                transition-all duration-300 group-hover:scale-110 
                group-hover:text-gray-300"
                />
                <div className="relative z-10">
                  <p
                    className="text-gray-800  pt-3 text-lg font-light leading-relaxed mb-6 
                  transition-all duration-300 group-hover:text-gray-900"
                  >
                    {testimonial.content}
                  </p>
                </div>
                <div className="flex items-center mt-4">
                  <div className="transform transition-transform duration-300 group-hover:scale-105">
                    <Avatar
                      className="h-11 w-11 mr-4 ring-2 ring-gray-100 
                    group-hover:ring-gray-200"
                    >
                      <AvatarImage
                        // src={`https://api.dicebear.com/7.x/initials/svg?seed=${testimonial.author}`}
                        src={testimonial.logo}
                        alt={testimonial.author}
                      />
                      <AvatarFallback className="bg-gray-100 group-hover:bg-gray-50">
                        {testimonial.author
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                  </div>
                  <div
                    className="flex flex-col transition-all duration-300 
                  group-hover:translate-x-1"
                  >
                    <h3
                      className="text-gray-900 font-medium mb-1 
                    group-hover:text-gray-800"
                    >
                      {testimonial.author}
                    </h3>
                    <div className="flex space-x-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={11}
                          className="fill-yellow-400 text-yellow-400 
                          transition-all duration-300 group-hover:scale-110"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-center items-center space-x-4">
            <button
              onClick={prevPage}
              className="p-2 rounded-full bg-gray-100 text-gray-600 
              hover:bg-gray-200 hover:scale-110 hover:shadow-md 
              transition-all duration-300 active:scale-95"
              aria-label="Previous page"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex space-x-3">
              {[...Array(totalPages)].map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentPage(index)}
                  className={`h-2 rounded-full transition-all duration-300 
                  hover:scale-110 ${
                    currentPage === index
                      ? "w-8 bg-gray-500 hover:bg-gray-700"
                      : "w-2 bg-gray-300 hover:bg-gray-400"
                  }`}
                  aria-label={`Go to page ${index + 1}`}
                />
              ))}
            </div>
            <button
              onClick={nextPage}
              className="p-2 rounded-full bg-gray-100 text-gray-600 
              hover:bg-gray-200 hover:scale-110 hover:shadow-md 
              transition-all duration-300 active:scale-95"
              aria-label="Next page"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
