// This route is to redirect to new route `/news/${params.slug}`
import { permanentRedirect } from "next/navigation";
export default async function Blog({ 
    params 
}: 
{ 
    params: { 
        slug: string 
    }
}) 
{
    permanentRedirect(`/news/${params.slug}`);
    
}