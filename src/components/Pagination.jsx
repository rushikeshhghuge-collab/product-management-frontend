import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const Pagination = ({ page, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex items-center justify-center gap-1 mt-6">
      <button
        className="btn-outline !px-2"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
      >
        <FiChevronLeft />
      </button>
      {pages.map((p) => (
        <button
          key={p}
          onClick={() => onPageChange(p)}
          className={`w-9 h-9 text-sm font-medium data-figure transition-colors ${
            p === page
              ? "bg-signal-500 text-white"
              : "text-ash border border-line hover:border-signal-500 hover:text-signal-400"
          }`}
        >
          {p}
        </button>
      ))}
      <button
        className="btn-outline !px-2"
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
      >
        <FiChevronRight />
      </button>
    </div>
  );
};

export default Pagination;
