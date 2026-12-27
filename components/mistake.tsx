import { mistakes } from "@/content/mistakes";
import type { MistakeId } from "@/content/types";
import { Figure, More, Rows, Tag } from "./ui";

export function MistakeBody({ id }: { id: MistakeId }) {
  const m = mistakes[id];
  return (
    <>
      <Rows rows={[["দেখতে কেমন", m.looks], ["কেন হয়", m.why], ["চিনবেন", m.spot], ["ঠিক করবেন", m.fix], ["খুলতে হবে?", m.undo], ["পরের বার", m.prevent]]} />
      {m.diagram && <div className="mt-2 max-w-xs"><Figure d={m.diagram} compact /></div>}
      {!m.fromHandbook && (
        <div className="mt-3">
          <Tag s="prototype" />
          <p className="mt-1 text-[14px] text-soft">এই পরামর্শ হ্যান্ডবুকে নেই, পরীক্ষা করা বাকি।</p>
        </div>
      )}
    </>
  );
}
export const Mistakes = ({ ids }: { ids: MistakeId[] }) => (
  <div className="space-y-3">{ids.map((id) => <More key={id} title={mistakes[id].name}><MistakeBody id={id} /></More>)}</div>
);
