export default function Spinner() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <span className="h-9 w-9 animate-spin rounded-full border-2 border-white/10 border-t-emerald-400" />
    </div>
  );
}
