// Navbar.js
import Link from "next/link";
import NavbarStyle from "./nav-bar/NavbarStyle"; // Import the client component
import Image from "next/image";
import Navigation from "@/components/nav-bar";
import { UserProfileButton } from "./components/UserProfileButton";
import { Button } from "@/components/ui/button";
import { checkAuth } from "@/lib/auth";
import MySideBar from "./components/Sidebar";
import { getUserPicture } from "@/app/data/services/get-user-loader";

export const Navbar = async () => {
  const { authenticated, user } = await checkAuth();

  const data = await getUserPicture(user?.id);
  const pictureURL = data.data?.formats?.small?.url;

  return (
    <NavbarStyle>
      {/* Wrap the content with the client component */}
      <div className="grid w-full grid-cols-[auto,1fr,auto]  h-full relative place-items-end  items-center gap-0  md:gap-4 z-[9999]">
        <Link
          className="h-full relative flex items-center "
          href="/"
        >
          <div className="relative  sm:w-28  h-9 w-24 sm:h-12">
            <Image
              src="https://only-education-strapi-media.s3.ap-south-1.amazonaws.com//logo_0814fec6fb.gif"
              alt="logo"
              width={100}
              height={100}
              className="w-auto h-auto"
              unoptimized
            />
          </div>
        </Link>
        <div className="w-full  ml-0 block sm:block h-full">
          <Navigation />
        </div>

        <div className="hidden h-full lg:flex items-center">
          {authenticated ? (
            <UserProfileButton firstName={user.fullName} email={user.email} pictureURL={pictureURL} />
          ) : (
            <div className="h-full flex items-center">
              <Link href="/sign-in">
                <Button
                  className="text-white text-sm border-orange-500 hover:bg-orange-400 font-sm bg-orange-500"
                  variant={"outline"}
                >
                  Login
                </Button>
              </Link>
            </div>
          )}
        </div>

        <div className="block lg:hidden w-fit">
          <MySideBar user={user} />
        </div>
      </div>
    </NavbarStyle>
  );
};

export default Navbar;

export const AuthLoader = () => {
  return (
    <div className="relative">
      <div className="w-5 h-5 border-orange-200 border-2 rounded-full"></div>
      <div className="w-5 h-5 border-orange-500 border-t-2 animate-spin rounded-full absolute left-0 top-0"></div>
    </div>
  );
};
