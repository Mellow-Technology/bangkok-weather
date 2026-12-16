import { Document, pageMetadata } from "@/components/Document";
import { en } from "@/content/en";

export const metadata = pageMetadata(en);

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Document lang="en">{children}</Document>;
}
