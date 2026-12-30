import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Mistakes } from "@/components/mistake";
import { StepList, TenRowsNote } from "@/components/progress";
import { Back, Dot, Figure, H2, List, Page, Rows, secondary, Tag } from "@/components/ui";
import { productById, products } from "@/content/products";
import { bn, CORD_NAME, JUTE_NAME, metres } from "@/lib/bn";
import { wallsOf } from "@/lib/cards";

export const generateStaticParams = () => products.flatMap((p) => p.components.map((c) => ({ id: p.id, part: c.id })));
export async function generateMetadata({ params }: PageProps<"/products/[id]/parts/[part]">): Promise<Metadata> {
  const { id, part } = await params;
  const p = productById(id);
  return { title: `${p?.components.find((c) => c.id === part)?.nameBn ?? ""}, ${p?.name ?? ""}` };
}
export default async function Part({ params }: PageProps<"/products/[id]/parts/[part]">) {
  const { id, part } = await params;
  const p = productById(id);
  const n = p?.components.findIndex((c) => c.id === part) ?? -1;
  if (!p || n < 0) notFound();
  const c = p.components[n];
  const next = p.components[n + 1];
  const steps = p.steps.filter((s) => s.part === c.id);
  const walls = wallsOf(p);
  const onlyWall = p.id === "trio" ? walls.filter((w) => w.label === c.nameBn) : c.id === "wall" ? walls : [];
  const turns = c.disc ? c.disc.turns : c.id === "base" || p.id === "trio" || p.id === "quartet" ? p.base?.turns : undefined;
  return (
    <Page cord={p.material}>
      <Back href={`/products/${p.id}/components`}>{p.name}: সব অংশ</Back>
      <p className="mt-2 text-soft">অংশ {bn(n + 1)}/{bn(p.components.length)} <span lang="en">({c.name})</span></p>
      <h1 className="text-[32px]">{c.nameBn}{c.count ? `, ${c.count}` : ""}</h1>
      <div className="mt-5"><Figure d={c.preview} /></div>
      <H2>এক নজরে</H2>
      <Rows
        rows={[
          ...(p.material ? [["উপাদান", JUTE_NAME] as [string, string]] : []),
          ["প্রস্তাবিত মাপ", c.dims.join(", ")],
          ["কর্ড", <span key="c" className="space-y-1">{c.cords.map((x) => <span key={x.cord} className="flex items-center gap-2"><Dot c={x.cord} />{CORD_NAME[x.cord]}{x.meters !== null && `, আনুমানিক ${metres(x.meters)}`}</span>)}{c.cordNote && <span className="block text-[15px] text-soft">{c.cordNote}</span>}</span>],
          ["কোথা থেকে শুরু", c.start],
          ["কর্ড বসবে", c.position],
          ["সেলাইয়ের দিক", c.direction],
        ]}
      />
      <div className="mt-3 flex flex-wrap gap-2"><Tag s="proposed" /><Tag s="estimated" /></div>
      {(turns || onlyWall.length > 0) && <div className="mt-6"><TenRowsNote product={p.id} base={p.material && c.nameBn} turns={turns} walls={onlyWall} /></div>}
      <H2>বানানোর ধাপ</H2>
      <StepList product={p.id} steps={steps.map(({ id: x, title }) => ({ id: x, title }))} />
      <H2>কোথায় থেমে মাপবেন</H2>
      <div className="mb-3"><Tag s="proposed" /></div>
      <List items={c.checkpoints} />
      <H2>যে ভুল হতে পারে</H2>
      <Mistakes ids={c.mistakes} />
      <H2>শেষে এই অংশ মিলিয়ে নিন</H2>
      <div className="mb-3"><Tag s="proposed" /></div>
      <List items={c.inspect} />
      <nav className="mt-12 grid border-t border-line pt-6" aria-label="পরের অংশ">
        <Link href={next ? `/products/${p.id}/parts/${next.id}` : `/products/${p.id}/assembly`} className={secondary}>{next ? `পরের অংশ: ${next.nameBn}` : "সব অংশ হলে: জোড়া দিন"}</Link>
      </nav>
    </Page>
  );
}
