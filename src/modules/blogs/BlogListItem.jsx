import Link from "next/link";
import { Merriweather } from "next/font/google";
import { ImageExtended } from "../common/extended-image/extended-image";
import { Button } from "@/components/ui/button";
import {
  Card,
} from "@/components/ui/card";

export default function PostList({ post, href }) {
  
  const image =  post.image?.formats?.small?.url || post.image?.url;

  return (
    <Link href={`${href}/${post.slug}`} className="">
      <Card className="border-slate-200 border flex hover:shadow-sm  transition-shadow h-36 sm:h-36 mb-3">
        <div className="w-28 sm:w-40 relative flex-shrink-0">
          <ImageExtended
          blurDataURL={post.image.blurhash}
          placeholder={"blur"}
            src={image}
            alt={post.title}
            className="object-cover rounded-l-lg h-24 sm:h-36"
            fill={true}
            priority={true}
          />
        </div>
        
        <div className="flex flex-col flex-1 p-2 sm:p-4">
          <div className="flex-1 min-h-0"> {/* Added min-h-0 to prevent content overflow */}
            <h2 className="text-sm sm:text-lg font-semibold mb-1 line-clamp-2">
              {post.title}
            </h2>
            <p className="text-muted-foreground text-[11px] sm:text-[12px] pl-1 line-clamp-2 sm:line-clamp-2">
              {post.description}
            </p>
          </div>
          
          <div className="flex justify-end mt-1 sm:mt-2"> {/* Added margin-top instead of margin-bottom */}
            <Button 
              className="text-[10px] sm:text-xs bg-slate-50 text-blue-500 hover:bg-blue-500 hover:text-white h-6 sm:h-7 px-2 sm:px-3"
              size="sm"
            >
              Read Now
            </Button>
          </div>
        </div>
      </Card>
    </Link>
  );
}