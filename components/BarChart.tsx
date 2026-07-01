export default function BarChart({
  data,
  title,
}: {
  data: { label: string; value: number }[];
  title?: string;
}) {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <div>
      {title && (
        <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-500">
          {title}
        </p>
      )}
      <div className="flex h-36 items-end gap-2 sm:gap-3">
        {data.map((d) => (
          <div key={d.label} className="group flex flex-1 flex-col items-center gap-2">
            <span className="text-[10px] font-semibold text-emerald-300 opacity-0 transition-opacity group-hover:opacity-100">
              {d.value.toLocaleString()}
            </span>
            <div
              className="w-full rounded-t-md bg-gradient-to-t from-emerald-600/60 to-emerald-400 transition-all duration-300 group-hover:from-emerald-500 group-hover:to-emerald-300"
              style={{ height: `${Math.max(6, (d.value / max) * 100)}%` }}
            />
            <span className="text-[10px] text-slate-500">{d.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
