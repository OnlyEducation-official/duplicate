
"use client";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  FacebookShareButton,
  FacebookShareCount,
  LinkedinShareButton,
  WhatsappShareButton,
  TwitterShareButton,
  WhatsappIcon,
  LinkedinIcon,
  FacebookIcon,
  TwitterIcon,
} from "react-share";
import {  Share2 } from "lucide-react";

interface Props {
  url: string;
}

export const ShareComponent = ({ url }: Props) => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <div className="flex items-center">

      <Share2 className="w-4 h-4 mr-1" />Share
        </div>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-52">
        <DropdownMenuItem className="flex justify-between">
          <div className=" text-blue-500">
            <FacebookShareButton url={url} className="flex gap-x-2">
              <FacebookIcon size={"35px"} />
              Facebook
            </FacebookShareButton>
          </div>
          <div>
            <FacebookShareCount
              url={url}
              className="Demo__some-network__share-count"
            >
              {(count) => count}
            </FacebookShareCount>
          </div>
        </DropdownMenuItem>
        <DropdownMenuItem className="text-blue-700">
          <div className=" justify-start ">
            <LinkedinShareButton url={url} className="flex gap-x-2">
              <LinkedinIcon size={"35px"} />
              LinkedIn
            </LinkedinShareButton>
          </div>
        </DropdownMenuItem>
        <DropdownMenuItem className="text-green-700">
          <div className=" justify-start ">
            <WhatsappShareButton url={url} className="flex gap-x-2">
              <WhatsappIcon size={"35px"} />
              Whatsapp
            </WhatsappShareButton>
          </div>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <div className=" justify-start ">
            <TwitterShareButton url={url} className="flex gap-x-2">
              <TwitterIcon size={"35px"} />
              Twitter
            </TwitterShareButton>
          </div>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
