export interface OtpFormInput {
  phone: string;
  otp: string;
}

export interface PhoneFormInput {
  phone: string;
}

export interface SignupFormData {
  fullName: string;
  email: string;
  phone: string;
  city: string;

  educationLevel: string;
  targatedYear: string;
  streamInterested: string;
  courseInterested: string;

  counseling?: boolean;
  onlineDegree?: boolean;
  studyAbroad?: boolean;
  certification?: boolean;

  terms: boolean;
}

export interface LeadFormData {
  fullName: string;
  email: string;
  city: string;

  educationLevel: string;
  targatedYear: string;
  streamInterested: string;
  courseInterested: string;

  verified?: boolean;
  terms: boolean;
}