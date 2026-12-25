import { pageMetadata } from "@/lib/seo";
import { HomePage } from "@/components/home-page";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata("/", "Felipe Maffezzolli · Empresas e tecnologia", SITE.description);

export default function Page() {
  return <HomePage />;
}
