import { Link } from "react-router";

interface PaginationProps {
  total: number;
  currentPage: number;
  totalPages: number;
}

export function Pagination({
  total,
  currentPage,
  totalPages,
}: PaginationProps) {
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="text-gray-600 text-sm">
        <span className="font-semibold">{total.toLocaleString()}</span> total
        Pokémon
        {" · "}
        Page <span className="font-semibold">{currentPage}</span> of{" "}
        <span className="font-semibold">{totalPages}</span>
      </div>
      <div className="flex gap-2 flex-wrap justify-center">
        <PreviousButton currentPage={currentPage} />
        <NextButton currentPage={currentPage} totalPages={totalPages} />
      </div>
    </div>
  );
}

function PreviousButton({ currentPage }: { currentPage: number }) {
  const isDisabled = currentPage <= 1;

  return (
    <Link
      to={{
        pathname: ".",
        search: new URLSearchParams({
          page: Math.max(1, currentPage - 1).toString(),
        }).toString(),
      }}
      className={`px-4 py-2 rounded w-24 text-center ${
        isDisabled
          ? "bg-gray-300 text-gray-500 cursor-not-allowed"
          : "bg-blue-500 text-white hover:bg-blue-600"
      }`}
      onClick={(e) => isDisabled && e.preventDefault()}
    >
      Previous
    </Link>
  );
}

function NextButton({
  currentPage,
  totalPages,
}: {
  currentPage: number;
  totalPages: number;
}) {
  const isDisabled = currentPage >= totalPages;

  return (
    <Link
      to={{
        pathname: ".",
        search: new URLSearchParams({
          page: String(currentPage + 1),
        }).toString(),
      }}
      className={`px-4 py-2 rounded w-24 text-center ${
        isDisabled
          ? "bg-gray-300 text-gray-500 cursor-not-allowed"
          : "bg-blue-500 text-white hover:bg-blue-600"
      }`}
      onClick={(e) => isDisabled && e.preventDefault()}
    >
      Next
    </Link>
  );
}
