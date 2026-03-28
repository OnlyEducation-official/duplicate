type Category = "Engineering" | "Medical" | "Management";

interface CollegePair {
  title: string;
  logo?: string;
  rating: number;
  slug:string;
}

interface Suggestion {
  pair: CollegePair[];
}

type SuggestionsByCategory = {
  [K in Category]: Suggestion[];
};

export const suggestions: SuggestionsByCategory = {
  Engineering: [
    {
      pair: [
        {
          title: "IIT Bombay - Indian Institute of Technology - [IITB], Mumbai",
          slug:"iit-bombay-indian-institute-of-technology-iitb-mumbai",
          logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/Indian_Institute_of_Technology_Bombay_Logo_6690d9c5d6.svg",
          rating: 4.8,
        },
        {
          title: "IIT Madras - Indian Institute of Technology - [IITM], Chennai",
          slug:"iit-madras-indian-institute-of-technology-iitm-chennai",
          logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/small_cropped_245_2451831_iit_madras_logo_7dacc7f10f.png",
          rating: 4.7,
        },
      ],
    },
    {
      pair: [
        {
          title: "National Institute of Technology - [NITC], Calicut",
          slug:"national-institute-of-technology-nitc-calicut",
          logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/thumbnail_NIT_Calicut_logo_f5655ba83b.jpeg",
          rating: 4.2,
        },
        {
          title: "NIT Trichy, Tiruchirappalli",
          slug:"nit-trichy-tiruchirappalli",
          logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/thumbnail_N_I_T_Triuchirappalli_cf009a6289.png",
          rating: 4.5,
        },
      ],
    },
    {
      pair: [
        {
          title: "Vellore Institute of Technology - [VIT University], Vellore",
          slug:"vellore-institute-of-technology-vit-university-vellore",
          logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/small_Vellore_Institute_of_Technology_seal_2017_svg_0edf91e29e.png",
          rating: 4.0,
        },
        {
          title: "BITS Pilani (Pilani Campus), Pilani",
          slug:"bits-pilani-pilani-campus-pilani",
          logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/thumbnail_BITS_Pilani_logo_e854ad94fd.png",
          rating: 4.6,
        },
      ],
    },
    {
      pair: [
        {
          title: "IIT Ropar - Indian Institute of Technology - [IITR], Ropar",
          slug:"iit-ropar-indian-institute-of-technology-iitr-ropar",
          logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/thumbnail_Indian_Institute_of_Technology_Ropar_logo_28734a5711.png",
          rating: 4.8,
        },
        {
          title: "IIT Roorkee - Indian Institute of Technology - [IITR], Roorkee",
          slug:"iit-roorkee-indian-institute-of-technology-iitr-roorkee",
          logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/thumbnail_image_Photoroom_7_badcb04077.png",
          rating: 4.7,
        },
      ],
    },
    {
      pair: [
        {
          title: "NIT Warangal, Warangal",
          slug:"nit-warangal-warangal",
          logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/thumbnail_NIT_Warangal_21ee4e2b83.jpeg",
          rating: 4.4,
        },
        {
          title: "National Institute of Technology - [NITK], Surathkal",
          slug:"national-institute-of-technology-nitk-surathkal",
          logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/thumbnail_NIT_SURATHKAL_LOGO_74355929ec.jpg",
          rating: 4.5,
        },
      ],
    },

    {
      pair: [
        {
          title: "International Institute of Information Technology - [IIIT], Hyderabad",
          slug:"international-institute-of-information-technology-iiit-hyderabad",
          logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/thumbnail_International_Institute_of_Information_Technology_Hyderabad_logo_612892f314.png",
          rating: 4.6,
        },
        {
          title: "IIT Kharagpur - Indian Institute of Technology - [IITKGP],Kharagpur",
          slug:"iit-kharagpur-indian-institute-of-technology-iitkgp-kharagpur",
          logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/small_iit_kharagpur_logo_0a105d734d.jpg",
          rating: 4.7,
        },
      ],
    },
    {
      pair: [
        {
          title: "Manipal Institute of Technology - [MIT], Manipal",
          slug:"manipal-institute-of-technology-mit-manipal",
          logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/thumbnail_M_I_T_Manipal_logo_f35d564862.jpeg",
          rating: 4.2,
        },
        {
          title: "SRM Institute of Science and Technology - [SRM IST], Tiruchirappalli",
          slug:"srm-institute-of-science-and-technology-srm-ist-tiruchirappalli",
          logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/thumbnail_SRM_LOGO_8b28a4c4e0.png",
          rating: 4.1,
        },
      ],
    },
    {
      pair: [
        {
          title: "Amity University, Noida",
          slug:"amity-university-noida",
          logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/thumbnail_Amity_University_logo_6e63d520fd.jpeg",
          rating: 3.9,
        },
        {
          title: "Lovely Professional University - [LPU], Jalandhar",
          slug:"lovely-professional-university-lpu-jalandhar",
          logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/thumbnail_LPU_logo_39c949c604.jpg",
          rating: 4.0,
        },
      ],
    },
  ],

  Medical: [
    {
      pair: [
        {
          title: "All India Institute of Medical Sciences - [AIIMS], New Delhi",
          slug:"all-india-institute-of-medical-sciences-aiims-new-delhi",
          logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/thumbnail_AIIMS_Delhi_logo_dfac8cb045.png",
          rating: 4.9,
        },
        {
          title: "All India Institute of Medical Sciences - [AIIMS], Rishikesh",
          slug:"all-india-institute-of-medical-sciences-aiims-rishikesh",
          logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/thumbnail_AIIMS_Rishikesh_logo_c2677e2ad1.jpeg",
          rating: 4.6,
        },
      ],
    },
    {
      pair: [
        {
          title: "Armed Forces Medical College - [AFMC], Pune",
          slug:"armed-forces-medical-college-afmc-pune",
          logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/thumbnail_AFMC_Pune_logo_95a6880338.jpeg",
          rating: 4.5,
        },
        {
          title: "Kasturba Medical College - [KMC],Mangalore",
          slug:"kasturba-medical-college-kmc-mangalore",
          logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/thumbnail_KMC_Mangalore_logo_a894a2185e.jpeg",
          rating: 4.4,
        },
      ],
    },
    {
      pair: [
        {
          title: "Christian Medical College - [CMC], Vellore",
          slug:"christian-medical-college-cmc-vellore",
          logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/thumbnail_CMC_Punjab_logo_fec6bb9b83.jpeg",
          rating: 4.7,
        },
        {
          title: "Madras Medical College - [MMC], Chennai",
          slug:"madras-medical-college-mmc-chennai",
          logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/thumbnail_MMC_Chennai_logo_4b0669c1c7.png",
          rating: 4.3,
        },
      ],
    },
    {
      pair: [
        {
          title: "St John's Medical College,Bangalore",
          slug:"st-johns-medical-college-bangalore",
          logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/thumbnail_St_John_s_Medical_College_Bangalore_logo_d79f2562f6.png",
          rating: 4.6,
        },
        {
          title: "Maulana Azad Medical College - [MAMC],New Delhi",
          slug:"maulana-azad-medical-college-mamc-new-delhi",
          logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/thumbnail_MAMC_Delhi_logo_f4776300f6.png",
          rating: 4.8,
        },
      ],
    },
    {
      pair: [
        {
          title: "Jawaharlal Institute of Post Graduate Medical Education and Research - [JIPMER], Pondicherry",
          slug:"jawaharlal-institute-of-post-graduate-medical-education-and-research-jipmer-pondicherry",
          logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/thumbnail_JIPMER_Puducherry_logo_7f3f825d28.png",
          rating: 4.7,
        },
        {
          title:"King George's Medical University - [KGMU],Lucknow",
          slug:"king-georges-medical-university-kgmu-lucknow",
          logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/thumbnail_KGMU_Lucknow_logo_6551b03f77.jpeg",
          rating: 4.5,
        },
      ],
    },
    {
      pair: [
        {
          title: "Lady Hardinge Medical College - [LHMC], New Delhi",
          slug:"lady-hardinge-medical-college-lhmc-new-delhi",
          logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/thumbnail_LHMC_New_Delhi_logo_a44d789efb.jpeg",
          rating: 4.4,
        },
        {
          title: "National Institute of Mental Health and Neuro Sciences - [NIMHANS], Bangalore",
          slug:"national-institute-of-mental-health-and-neuro-sciences-nimhans-bangalore",
          logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/thumbnail_NIMHANS_Bangalore_logo_fb43cb9a72.jpeg",
          rating: 4.6,
        },
      ],
    },
    {
      pair: [
        {
          title: "Madras Medical College - [MMC], Chennai",
          slug:"madras-medical-college-mmc-chennai",
          logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/thumbnail_MMC_Chennai_logo_4b0669c1c7.png",
          rating: 4.7,
        },
        {
          title:"Sree Chitra Tirunal Institute for Medical Sciences and Technology - [SCTIMST], Thiruvananthapuram",
          slug:"sree-chitra-tirunal-institute-for-medical-sciences-and-technology-sctimst-thiruvananthapuram",
          logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/thumbnail_SCTIMS_KERALA_logo_464d2d0ae8.png",
          rating: 4.5,
        },
      ],
    },
    {
      pair: [
        {
          title: "JSS Medical College and Hospital - [JSSMCH],Mysore",
          slug:"jss-medical-college-and-hospital-jssmch-mysore",
          logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/thumbnail_JSS_Medical_college_Mysore_logo_b40088c7e0.png",
          rating: 4.3,
        },
        {
          title: "PSG Institute of Medical Sciences and Research - [PSGIMSR], Coimbatore",
          slug:"psg-institute-of-medical-sciences-and-research-psgimsr-coimbatore",
          logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/thumbnail_PSG_I_MS_R_Coimbatore_logo_d7f3b4b176.png",
          rating: 4.4,
        },
      ],
    },
  ],

  Management: [
    {
      pair: [
        {
          title: "IIMA - Indian Institute of Management,Ahmedabad",
          slug:"iima-indian-institute-of-management-ahmedabad",
          logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/small_IIMA_LOGO_BLACK_0727d759cb.png",
          rating: 4.9,
        },
        {
          title: "IIM Bangalore - Indian Institute of Management,Bangalore",
          slug:"iim-bangalore-indian-institute-of-management-bangalore",
          logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/small_IIM_Bangalore_Logo_svg_ca5c55e47e.png",
          rating: 4.8,
        },
      ],
    },
    {
      pair: [
        {
          title: "Indian Institute of Management - [IIM],Kashipur",
          slug:"indian-institute-of-management-iim-kashipur",
          logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/thumbnail_1678950321_removebg_preview_97ad6aa1f0.png",
          rating: 4.2,
        },
        {
          title: "IIML - Indian Institute of Management,Lucknow",
          slug:"iiml-indian-institute-of-management-lucknow",
          logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/thumbnail_images_removebg_preview_5_ebb7a5175a.png",
          rating: 4.3,
        },
      ],
    },
    {
      pair: [
        {
          title: "XLRI,Jamshedpur",
          slug:"xlri-jamshedpur",
          logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/small_xlri_jamshedpur_logo_00b6272bda.png",
          rating: 4.7,
        },
        {
          title: "IIMC - Indian Institute of Management,Kolkata",
          slug:"iimc-indian-institute-of-management-kolkata",
          logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/IIM_Calcutta_Logo_a12d337691.svg",
          rating: 4.8,
        },
      ],
    },
    {
      pair: [
        {
          title: "FMS Delhi Faculty of Management Studies,New Delhi",
          slug:"fms-delhi-faculty-of-management-studies-new-delhi",
          logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/thumbnail_fmsdelhi_ffc922c207.png",
          rating: 4.5,
        },
        {
          title: "JBIMS Mumbai,Mumbai",
          slug:"jbims-mumbai-mumbai",
          logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/small_JBIMS_1_51b3a5fae7.png",
          rating: 4.4,
        },
      ],
    },

    {
      pair: [
        {
          title: "SP Jain [SPJIMR],Mumbai",
          slug:"sp-jain-spjimr-mumbai",
          logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/small_SP_JIMR_1_615af8ac07.png",
          rating: 4.6,
        },
        {
          title: "TISS Tata Institute of Social Sciences, Mumbai",
          slug:"tiss-tata-institute-of-social-sciences-mumbai",
          logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/thumbnail_SIBM_Pune_logo_28c32f3f37.jpg",
          rating: 4.3,
        },
      ],
    },

    {
      pair: [
        {
          title: "ISB Hyderabad Indian School of Business,Hyderabad",
          slug:"isb-hyderabad-indian-school-of-business-hyderabad",
          logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/isb_logo_cd7e932cab.png",
          rating: 4.8,
        },
        {
          title: "IIFT Delhi Indian Institute of Foreign Trade, New Delhi",
          slug:"iift-delhi-indian-institute-of-foreign-trade-new-delhi",
          logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/thumbnail_SVKM_Mumbai_logo_e4b126b42d.png",
          rating: 4.5,
        },
      ],
    },
    {
      pair: [
        {
          title: "MDI Gurgaon,Gurgaon",
          slug:"mdi-gurgaon",
          logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/thumbnail_MDI_Gurgaon_logo_b8a689383e.jpg",
          rating: 4.6,
        },
        {
          title:"Shailesh J. Mehta School of Management, IIT Bombay - [SJMSOM], Mumbai",
          slug:"shailesh-j-mehta-school-of-management-iit-bombay-sjmsom-mumbai",
          logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/thumbnail_GL_gurgaon_logo_9b3086ff91.png",
          rating: 4.3,
        },
      ],
    },

    {
      pair: [
        {
          title: "Symbiosis Institute of Business Management - [SIBM],Pune",
          slug:"symbiosis-institute-of-business-management-sibm-pune",
          logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/thumbnail_SIBM_Pune_logo_28c32f3f37.jpg",
          rating: 4.2,
        },
        {
          title: "Indian Institute of Management - [IIMU],Udaipur",
          slug:"indian-institute-of-management-iimu-udaipur",
          logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/thumbnail_christ_univsersity_afbcafb799.png",
          rating: 4.3,
        },
      ],
    },
  ],
};

export const categories: Category[] = ["Engineering", "Medical", "Management"];


export type { Category, CollegePair, Suggestion, SuggestionsByCategory };