export default function Avatar({
  name,
  gradient,
  size = "md",
  ring = false,
}: {
  name: string;
  gradient: string;
  size?: "sm" | "md" | "lg" | "xl";
  ring?: boolean;
}) {
  const initials = name
    .split(" ")
    .filter((w) => w.length > 2 || w === name.split(" ")[0])
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

  const sizes = {
    sm: "h-8 w-8 text-xs",
    md: "h-11 w-11 text-sm",
    lg: "h-16 w-16 text-lg",
    xl: "h-24 w-24 text-2xl",
  };

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br font-bold text-white ${gradient} ${sizes[size]} ${
        ring ? "ring-2 ring-emerald-400/50 ring-offset-2 ring-offset-black" : ""
      }`}
    >
      {initials}
    </span>
  );
}
