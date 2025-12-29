import { useParams, useNavigate } from "react-router";
import { twMerge } from "tailwind-merge";
import { usePokemonDetailQuery } from "../api/pokemon/queries";
import {
  TypeBadge,
  getTypeBgClass,
  getTypeBorderClass,
} from "../shared/PokemonTypeHelpers";

export default function PokemonDetail() {
  const { name } = useParams();
  const navigate = useNavigate();
  const { data, isPending, isError, error } = usePokemonDetailQuery(name!);

  const handleBack = () => {
    if (window.history.state && window.history.state.idx > 0) {
      navigate(-1);
    } else {
      navigate("/");
    }
  };
  if (isPending) return <div className={twMerge("p-6")}>Loading {name}...</div>;
  if (isError)
    return (
      <div className={twMerge("p-6 text-red-600")}>Error: {error.message}</div>
    );

  const mainType = data.types[0]?.type.name;

  return (
    <div className={twMerge("min-h-screen bg-gray-100 p-2 sm:p-6")}>
      <button
        onClick={handleBack}
        className={twMerge(
          "inline-block mb-6 text-lg text-gray-800 hover:text-gray-600 transition-colors cursor-pointer"
        )}
      >
        ← Back to list
      </button>

      <div
        className={twMerge(
          "max-w-lg mx-auto rounded-3xl p-4 sm:p-6 shadow-2xl",
          getTypeBgClass(mainType)
        )}
      >
        {/* Pokemon Name & Types */}
        <div className={twMerge("mb-6")}>
          <h1
            className={twMerge(
              "capitalize text-5xl font-bold mb-4 text-white drop-shadow-lg"
            )}
          >
            {data.name}
          </h1>
          <div className={twMerge("flex gap-2")}>
            {data.types.map((t: any) => (
              <TypeBadge key={t.type.name} type={t.type.name} />
            ))}
          </div>
        </div>

        {/* Pokemon Image */}
        <div
          className={twMerge("bg-white/20 rounded-2xl p-6 mb-6 text-center")}
        >
          <img
            src={
              data.sprites.other["official-artwork"].front_default ||
              data.sprites.front_default
            }
            alt={data.name}
            className={twMerge(
              "w-full max-w-70 h-auto mx-auto drop-shadow-2xl"
            )}
          />
        </div>

        {/* Stats Section */}
        <div className={twMerge("bg-white rounded-2xl p-6 mb-4")}>
          <h2
            className={twMerge(
              "text-xl font-semibold mb-4 pb-2 border-b-2",
              getTypeBorderClass(mainType)
            )}
          >
            Base Stats
          </h2>
          {data.stats.map((s: any) => (
            <div key={s.stat.name} className={twMerge("mb-3")}>
              <div className={twMerge("flex justify-between mb-1 text-sm")}>
                <span className={twMerge("capitalize text-gray-600")}>
                  {s.stat.name.replace("-", " ")}
                </span>
                <span className={twMerge("font-bold text-gray-800")}>
                  {s.base_stat}
                </span>
              </div>
              <div
                className={twMerge(
                  "bg-gray-200 rounded-lg h-2 overflow-hidden"
                )}
              >
                <div
                  className={twMerge(
                    "h-full rounded-lg",
                    getStatBarClass(s.base_stat)
                  )}
                  style={{
                    width: `${Math.min((s.base_stat / 200) * 100, 100)}%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Abilities Section */}
        <div className={twMerge("bg-white rounded-2xl p-6 mb-4")}>
          <h2
            className={twMerge(
              "text-xl font-semibold mb-4 pb-2 border-b-2",
              getTypeBorderClass(mainType)
            )}
          >
            Abilities
          </h2>
          <div className={twMerge("flex flex-wrap gap-2")}>
            {data.abilities.map((a: any) => (
              <span
                key={a.ability.name}
                className={twMerge(
                  "capitalize px-4 py-2 rounded-lg text-sm font-medium",
                  a.is_hidden
                    ? "bg-purple-100 text-purple-800 border-2 border-purple-300"
                    : "bg-gray-100 text-gray-800 border-2 border-gray-300"
                )}
              >
                {a.ability.name.replace("-", " ")}
                {a.is_hidden && " (Hidden)"}
              </span>
            ))}
          </div>
        </div>

        {/* Info Grid */}
        <div
          className={twMerge("bg-white rounded-2xl p-6 grid grid-cols-2 gap-4")}
        >
          <InfoItem
            label="Height"
            value={`${(data.height / 10).toFixed(1)} m`}
          />
          <InfoItem
            label="Weight"
            value={`${(data.weight / 10).toFixed(1)} kg`}
          />
        </div>
      </div>
    </div>
  );
}

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div className={twMerge("text-center")}>
      <div className={twMerge("text-xs text-gray-400 mb-1")}>{label}</div>
      <div className={twMerge("text-lg font-bold text-gray-800")}>{value}</div>
    </div>
  );
}

function getStatBarClass(value: number): string {
  if (value >= 120) return "bg-gradient-to-r from-green-500 to-green-600";
  if (value >= 90) return "bg-gradient-to-r from-blue-500 to-blue-600";
  if (value >= 60) return "bg-gradient-to-r from-yellow-500 to-yellow-600";
  return "bg-gradient-to-r from-red-500 to-red-600";
}
