export function ProjectBuilding({ floors }: { floors: number }) {
  return (
    <div className="flex h-40 items-end justify-center gap-2" aria-hidden="true">
      {[floors - 2, floors, floors - 1].map((f, i) => (
        <div key={i} className="flex w-12 origin-bottom flex-col-reverse gap-1 rounded-t-sm bg-secondary p-1.5 transition-transform duration-700 motion-safe:group-hover:scale-y-110">
          {Array.from({ length: Math.max(1, f) }).map((_, k) => (
            <div key={k} className="grid grid-cols-3 gap-1">
              {[0, 1, 2].map((w) => <span key={w} className="h-2 rounded-[1px] bg-gold/70 motion-safe:animate-[flicker_3s_ease-in-out_infinite]" style={{ animationDelay: `${(k * 3 + w + i) * 0.27}s` }} />)}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}