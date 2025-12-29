export const TypeBadge: React.FC<{ type: string; size?: "sm" | "md" }> = ({
  type,
  size = "md",
}) => {
  const sizeClasses =
    size === "sm" ? "px-2 py-1 text-[10px]" : "px-4 py-2 text-sm";

  return (
    <span
      className={`bg-white/30 backdrop-blur-md ${sizeClasses} rounded-2xl uppercase font-bold text-white border border-white/40`}
    >
      {type}
    </span>
  );
};

export function getTypeBgClass(type: string): string {
  const classes: Record<string, string> = {
    normal: "bg-gradient-to-br from-[#A8A878] to-[#9C9C6E]",
    fire: "bg-gradient-to-br from-[#F08030] to-[#D86820]",
    water: "bg-gradient-to-br from-[#6890F0] to-[#5078D8]",
    electric: "bg-gradient-to-br from-[#F8D030] to-[#E0B820]",
    grass: "bg-gradient-to-br from-[#78C850] to-[#60B040]",
    ice: "bg-gradient-to-br from-[#98D8D8] to-[#80C0C0]",
    fighting: "bg-gradient-to-br from-[#C03028] to-[#A82820]",
    poison: "bg-gradient-to-br from-[#A040A0] to-[#883088]",
    ground: "bg-gradient-to-br from-[#E0C068] to-[#C8A850]",
    flying: "bg-gradient-to-br from-[#A890F0] to-[#9078D8]",
    psychic: "bg-gradient-to-br from-[#F85888] to-[#E04070]",
    bug: "bg-gradient-to-br from-[#A8B820] to-[#90A010]",
    rock: "bg-gradient-to-br from-[#B8A038] to-[#A08828]",
    ghost: "bg-gradient-to-br from-[#705898] to-[#584080]",
    dragon: "bg-gradient-to-br from-[#7038F8] to-[#5820E0]",
    dark: "bg-gradient-to-br from-[#705848] to-[#584038]",
    steel: "bg-gradient-to-br from-[#B8B8D0] to-[#A0A0B8]",
    fairy: "bg-gradient-to-br from-[#EE99AC] to-[#D67894]",
  };
  return classes[type] || "bg-gradient-to-br from-gray-500 to-gray-700";
}

export function getTypeBorderClass(type: string): string {
  const classes: Record<string, string> = {
    normal: "border-[#A8A878]",
    fire: "border-[#F08030]",
    water: "border-[#6890F0]",
    electric: "border-[#F8D030]",
    grass: "border-[#78C850]",
    ice: "border-[#98D8D8]",
    fighting: "border-[#C03028]",
    poison: "border-[#A040A0]",
    ground: "border-[#E0C068]",
    flying: "border-[#A890F0]",
    psychic: "border-[#F85888]",
    bug: "border-[#A8B820]",
    rock: "border-[#B8A038]",
    ghost: "border-[#705898]",
    dragon: "border-[#7038F8]",
    dark: "border-[#705848]",
    steel: "border-[#B8B8D0]",
    fairy: "border-[#EE99AC]",
  };
  return classes[type] || "border-gray-500";
}
