import type { CommunitySnippet } from "../../types/post";

interface Props {
  selectedId: number | null;
  onSelect: (id: number | null) => void;
  communities: CommunitySnippet[];
}

export const CommunitySelector = ({
  selectedId,
  onSelect,
  communities,
}: Props) => (
  <div className="flex flex-col gap-3">
    <label className="text-[10px] font-black text-base-primary uppercase tracking-widest ml-1 opacity-70">
      Paylaşım Hedefi
    </label>

    <div className="flex overflow-x-auto gap-2 pb-3 no-scrollbar select-none">
      <button
        type="button"
        onClick={() => onSelect(null)}
        className={`shrink-0 px-5 py-2.5 rounded-xl text-xs font-black border transition-all ${
          selectedId === null
            ? "bg-base-primary text-base-text-900 border-base-primary shadow-lg shadow-base-primary-soft"
            : "bg-base-surface-100 text-base-text-400 border-base-border-subtle hover:border-base-primary/50"
        }`}
      >
        GENEL
      </button>

      {communities.map((c) => (
        <button
          key={c.id}
          type="button"
          onClick={() => onSelect(c.id)}
          className={`shrink-0 px-4 py-2.5 rounded-xl text-xs font-black border flex items-center gap-2 transition-all ${
            selectedId === c.id
              ? "bg-base-primary text-base-text-900 border-base-primary shadow-lg shadow-base-primary-soft"
              : "bg-base-surface-100 text-base-text-400 border-base-border-subtle hover:border-base-primary/50"
          }`}
        >
          <div
            className={`w-5 h-5 rounded-md flex items-center justify-center text-[10px] font-black ${
              selectedId === c.id
                ? "bg-base-text-900 text-base-primary"
                : "bg-base-surface-200 text-base-text-400"
            }`}
          >
            {c.name[0].toUpperCase()}
          </div>
          <span className="uppercase">{c.name}</span>
        </button>
      ))}
    </div>
  </div>
);
