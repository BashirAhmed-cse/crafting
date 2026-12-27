import Link from "next/link";
import { Page, primary } from "@/components/ui";

export default function NotFound() {
  return (
    <Page>
      <h1 className="text-[32px]">এই পাতা নেই</h1>
      <p className="mb-6 mt-2">ঠিকানাটি হয়তো বদলে গেছে। পণ্যের তালিকা থেকে আবার শুরু করুন।</p>
      <Link href="/" className={primary}>পণ্য দেখুন</Link>
    </Page>
  );
}
