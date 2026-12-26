import {Policy} from "@/components/shared/pages";
import {privacySections} from "@/lib/policies";
export const metadata={title:"Privacy policy",alternates:{canonical:"/privacy-policy"}};
export default function Page(){return <Policy title={["Privacy policy","سياسة الخصوصية"]} sections={privacySections}/>}
