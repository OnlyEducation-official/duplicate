"use client";
import React, { useState } from "react";
import { Mail, Phone, ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";

const handleUserSubscribe = async (email: string, mobile?: string) => {
  try {
    // Use environment variable for Google Form URL
    const GOOGLE_FORM_URL = process.env.NEXT_PUBLIC_GOOGLE_FORM_URL;

    if (!GOOGLE_FORM_URL) {
      throw new Error(
        "Google Form URL is not defined in environment variables",
      );
    }

    // Create form data
    const formData = new FormData();
    formData.append("entry.136503648", email); // Replace with your email field entry ID
    formData.append("entry.348447297", mobile || ""); // Replace with your mobile field entry ID

    const response = await fetch(GOOGLE_FORM_URL, {
      method: "POST",
      mode: "no-cors",
      body: formData,
    });

    toast.success("Successfully subscribed to our newsletter!");
    return response;
  } catch (error) {
    toast.error("Subscription failed. Please try again.");
    throw error;
  }
};

const NewsLetter = () => {
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email) return;

    setIsLoading(true);
    try {
      await handleUserSubscribe(email, mobile);
      setEmail("");
      setMobile("");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="bg-gradient-to-br from-white to-gray-50 shadow-lg border-0  md:px-8 lg:px-12">
      <CardContent className="p-8">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center px-4 py-1 rounded-full bg-orange-100 text-orange-600 text-sm font-medium mb-4">
            Stay Connected
          </div>
          <h2 className="text-3xl font-semibold text-gray-900 mb-3">
            Join Our Newsletter
          </h2>
          <p className="text-gray-600">
            Get updates about colleges, exams, and opportunities
          </p>
        </div>

        <form onSubmit={handleSubmit} className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="relative lg:col-span-5">
              <Mail className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
              <Input
                type="email"
                placeholder="Your email address *"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-10 h-12 bg-white border-gray-200 focus:border-orange-500 focus:ring-orange-500"
                required
              />
            </div>

            <div className="relative lg:col-span-4">
              <Phone className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
              <Input
                type="tel"
                placeholder="Your mobile number (optional)"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                className="pl-10 h-12 bg-white border-gray-200 focus:border-orange-500 focus:ring-orange-500"
                pattern="[0-9]{10}"
                title="Please enter a valid 10-digit mobile number"
              />
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="h-12 bg-orange-500 hover:bg-orange-600 text-white font-medium transition-colors lg:col-span-3"
            >
              {isLoading ? (
                "Subscribing..."
              ) : (
                <span className="flex items-center justify-center">
                  Subscribe Now
                  <ArrowRight className="w-4 h-4 ml-2" />
                </span>
              )}
            </Button>
          </div>

          <p className="text-center text-sm text-gray-500 mt-4">
            We respect your privacy and will never share your information
          </p>
        </form>
      </CardContent>
    </Card>
  );
};

export default NewsLetter;
