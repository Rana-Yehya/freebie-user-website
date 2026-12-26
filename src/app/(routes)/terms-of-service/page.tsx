import {Policy} from "@/components/shared/pages";
import {termsSections} from "@/lib/policies";
export const metadata={title:"Terms of purchase",alternates:{canonical:"/terms-of-service"}};
export default function Page(){return <Policy title={["Terms of purchase","شروط الشراء"]} sections={termsSections}/>}
