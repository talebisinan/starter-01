import { Pagination } from "../shared/Pagination";
import { usePokemonListQuery } from "../api/pokemon/queries";
import { Link, useSearchParams } from "react-router";

export default function PokemonList() {
  const [searchParams] = useSearchParams();

  const page = Number(searchParams.get("page")) || 1;
  const limit = Number(searchParams.get("limit")) || 10;
  const offset = (page - 1) * limit;

  const { data, isPending, isError, error } = usePokemonListQuery({
    limit,
    offset,
  });
  if (isPending) return <div className="p-6">Loading Pokemon...</div>;

  if (isError)
    return <div className="p-6 text-red-600">Error: {error.message}</div>;

  const totalPages = Math.ceil(data.total / limit);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">
        Pokédex
      </h1>
      <ul className="grid grid-cols-[repeat(auto-fill,minmax(18rem,1fr))] gap-6 max-w-7xl mx-auto mb-8">
        {data.results.map((pokemon) => (
          <li key={pokemon.name}>
            <PokemonCard id={pokemon.id} name={pokemon.name} />
          </li>
        ))}
      </ul>
      <Pagination
        total={data.total}
        currentPage={page}
        totalPages={totalPages}
      />
    </div>
  );
}

const PokemonCard: React.FC<{ id: string; name: string }> = ({ id, name }) => {
  const spriteUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

  return (
    <Link
      to={`/pokemon/${name}`}
      className="block bg-linear-to-br from-blue-400 to-purple-500 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105"
    >
      {/* Header with ID */}
      <div className="flex justify-between items-start mb-4">
        <span className="text-white/80 font-bold text-lg">
          #{id.padStart(3, "0")}
        </span>
      </div>

      {/* Pokemon Image */}
      <div className="bg-white/20 rounded-xl p-4 mb-4">
        <img
          src={spriteUrl}
          alt={name}
          className="w-full h-40 object-contain drop-shadow-lg"
          loading="lazy"
        />
      </div>

      {/* Pokemon Name */}
      <h3 className="capitalize text-2xl font-bold text-white text-center drop-shadow-md">
        {name}
      </h3>
    </Link>
  );
};
