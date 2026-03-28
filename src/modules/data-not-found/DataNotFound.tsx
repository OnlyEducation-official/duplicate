import React from "react";
import Link from "next/link";

const DataNotFound = () => {
  return (
    <section className="min-h-[70vh] flex items-center justify-center px-4 py-10 bg-gray-50">
      <div className="w-full max-w-2xl rounded-2xl bg-white p-6 sm:p-10 shadow-sm border border-gray-200">

        {/* Icon */}
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-gray-100">
          <span className="text-2xl font-bold text-gray-700">404</span>
        </div>

        {/* Title */}
        <h1 className="text-center text-xl sm:text-2xl font-semibold text-gray-900">
          Sorry, the page you requested was not found.
        </h1>

        {/* Description */}
        <p className="mt-3 text-center text-sm sm:text-base text-gray-600 leading-relaxed">
          Please check the URL for proper spelling and capitalization.
          You may try links for the following university categories on{" "}
          <Link
            href='www.onlyeducation.in'
          >
            <span className="font-medium underline cursor-pointer text-blue-500">
              www.onlyeducation.in
            </span>.
          </Link>
        </p>

        {/* Category Links */}
        <div className="mt-8">
          <p className="text-sm font-semibold text-gray-900 mb-4 text-center sm:text-left">
            Explore By Stream:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

            <Link
              href="/universities/engineering"
              className="rounded-xl border border-gray-200 px-4 py-3 text-sm font-medium text-gray-900 hover:bg-gray-100 transition"
            >
              Engineering
            </Link>

            <Link
              href="/universities/management"
              className="rounded-xl border border-gray-200 px-4 py-3 text-sm font-medium text-gray-900 hover:bg-gray-100 transition"
            >
              Management
            </Link>

            <Link
              href="/universities/medical"
              className="rounded-xl border border-gray-200 px-4 py-3 text-sm font-medium text-gray-900 hover:bg-gray-100 transition"
            >
              Medical
            </Link>

            <Link
              href="/universities/dental"
              className="rounded-xl border border-gray-200 px-4 py-3 text-sm font-medium text-gray-900 hover:bg-gray-100 transition"
            >
              Dental
            </Link>

            <Link
              href="/universities/law"
              className="rounded-xl border border-gray-200 px-4 py-3 text-sm font-medium text-gray-900 hover:bg-gray-100 transition"
            >
              Law
            </Link>

            <Link
              href="/universities/media"
              className="rounded-xl border border-gray-200 px-4 py-3 text-sm font-medium text-gray-900 hover:bg-gray-100 transition"
            >
              Media & Communication
            </Link>

          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          <Link
            href="/"
            className="inline-flex w-full items-center justify-center rounded-xl bg-gray-900 px-4 py-3 text-sm font-semibold text-white hover:bg-black transition"
          >
            Go to Homepage
          </Link>

          <Link
            href="/contact"
            className="inline-flex w-full items-center justify-center rounded-xl border border-gray-300 px-4 py-3 text-sm font-semibold text-gray-900 hover:bg-gray-100 transition"
          >
            Contact Support
          </Link>
        </div>

      </div>
    </section>
  );
};

export default DataNotFound;