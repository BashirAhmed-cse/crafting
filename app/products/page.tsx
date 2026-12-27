import type { Metadata } from "next";
import { Library } from "@/components/library";
import { Page } from "@/components/ui";
import { cards } from "@/lib/cards";

export const metadata: Metadata = { title: "পণ্য" };
export default function Products() {
  return (
    <Page wide>
      <h1 className="mb-5 text-[32px]">সব পণ্য</h1>
      <Library items={cards} />
    </Page>
  );
}
