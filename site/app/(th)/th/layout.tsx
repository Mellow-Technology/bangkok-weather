import { Document, pageMetadata } from "@/components/Document";
import { th } from "@/content/th";

export const metadata = pageMetadata(th);

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Document lang="th">{children}</Document>;
}
