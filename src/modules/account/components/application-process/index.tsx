import { ImageExtended } from "@/modules/common/extended-image/extended-image";
import { BookCheck, BookOpenCheck, School } from "lucide-react";

export default function Journey() {
  return (
    <section className="relative ">
      <div className=" z-30 relative ">
        <div className="container grid grid-cols-1 lg:grid-cols-2 py-6">
          <div className="relative">
            <iframe
            className="w-full md:w-[90%] md:h-80 h-60"
              width="560"
              height="315"
              src="https://www.youtube.com/embed/w6U5-ivxT9I?si=aWWkvw977My87WIl"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            ></iframe>
          </div>
          <div className="text-white mt-6 md:mt-0">
            <h3 className="font-semibold text-3xl mb-2">Your Journey to Success Begins Here</h3>
            <p className="text-base">
              Our professional team guides students throughout the application
              process, ensuring they understand each step and have the relevant
              documents ready. This assistance simplifies the typically
              difficult and stressful admissions process, allowing students to
              focus on their academic and personal development.
              <br />
              We understand that each student has distinct aspirations and
              requirements, and our staff works directly with them and their
              families to give professional advise on how to choose the finest
              educational institutions that match their interests and career
              objectives. Only Education helps students at every level of their
              academic career, from beginning research to admission to top
              colleges.
            </p>
          </div>
        </div>
        <div className="absolute w-full h-full aspect-video -z-10 top-0">
          <ImageExtended
            src="https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/bg_image_6cfc4c2821.png"
            alt=""
            fill={true}
            className="object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
}

export  function Advantage(){
return(
    <section className=" py-9 border-b bg-orange-50">
    <div className="container">
    <h4 className="capitalize   font-semibold mb-4 text-dark md:text-3xl text-xl sm:text-2xl pl-2 lg:pl-0">
    Your Gateway to Success      </h4>
      <div className="grid md:grid-cols-4 sm:grid-cols-2 grid-cols-1 gap-4 text-center">
    <div className="rounded-lg border bg-card text-card-foreground shadow-sm  py-6 px-4 flex flex-col justify-center items-center text-center">
    <School  className="border-orange-400 h-20 w-14 text-orange-400"/>
    <h5 className="font-semibold text-lg text-dark">Find Over 25000+ Colleges <br/>in India
    </h5>
    </div>
    <div className="rounded-lg border bg-card text-card-foreground shadow-sm  py-6 px-4 flex flex-col justify-center items-center">
    <BookOpenCheck  className="border-orange-400 h-20 w-14 text-orange-400"/>
    <h5 className="font-semibold text-lg text-dark">Find Over 250+ Exams<br/> in India
    </h5>
    </div>
    <div className="rounded-lg border bg-card text-card-foreground shadow-sm  py-6 px-4 flex flex-col justify-center items-center">
    <BookCheck  className="border-orange-400 h-20 w-14 text-orange-400"/>
    
    <h5 className="font-semibold text-lg text-dark">Find Over 11000+ Courses<br/> in India
    </h5>
    </div>
    <div className="rounded-lg border bg-card text-card-foreground shadow-sm  py-6 px-4 flex flex-col justify-center gap-5 items-center">
    <TopRank  />
    
    <h5 className="font-semibold text-lg text-dark">Find Top Ranked Colleges
    </h5>
    </div>
    
      </div>
    </div>
    </section>
)
}



export function TopRank () {
  return (
    <div>
    <svg width="200" height="50" viewBox="0 0 120 100" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="40" width="20" height="60" fill="rgb(251 146 60)" />
  
  <rect x="50" y="20" width="20" height="80" fill="rgb(251 146 60)" />
  
  <rect x="90" y="50" width="20" height="50" fill="rgb(251 146 60)" />
  
  <defs>
    <path id="star" d="M0,-5 L1.5,-1.5 L5.5,-1.5 L2.5,1.5 L3.5,5.5 L0,3 L-3.5,5.5 L-2.5,1.5 L-5.5,-1.5 L-1.5,-1.5 Z" fill="rgb(251 146 60)" />
  </defs>
  
  <use href="#star" transform="translate(20 35) scale(1.2)" />
  <use href="#star" transform="translate(60 15) scale(1.2)" />
  <use href="#star" transform="translate(100 45) scale(1.2)" />
</svg>

    </div>
  )
}

