import { Link } from "react-router-dom";
import { FiEdit2, FiTrash2, FiEye } from "react-icons/fi";
import { getImageUrl } from "../utils/constants.js";

const ProductCard = ({ product, onDelete }) => {
  return (
    <div className="card accent-bar overflow-hidden group hover:border-signal-700 transition-colors">
      <div className="relative h-40 bg-raised">
        <img
          src={getImageUrl(product.image)}
          alt={product.name}
          className="w-full h-full object-cover opacity-90"
        />
        <span
          className={`absolute top-2 right-2 text-[10px] font-semibold px-2 py-1 uppercase tracking-widest ${
            product.status === "Active"
              ? "bg-signal-500 text-white"
              : "bg-raised text-ash border border-line"
          }`}
        >
          {product.status}
        </span>
      </div>

      <div className="p-4">
        <p className="text-[11px] text-signal-400 font-semibold uppercase tracking-widest">
          {product.category}
        </p>
        <h3 className="font-semibold text-bone truncate mt-1">
          {product.name}
        </h3>

        <div className="flex items-baseline gap-2 mt-2 data-figure">
          <span className="font-bold text-bone">₹{product.finalPrice}</span>
          {product.discountPercentage > 0 && (
            <span className="text-xs text-ash line-through">
              ₹{product.price}
            </span>
          )}
        </div>
        <p className="text-xs text-ash mt-1 data-figure">
          STOCK {String(product.stock).padStart(3, "0")}
        </p>

        <div className="flex items-center gap-2 mt-3">
          <Link
            to={`/products/${product._id}`}
            className="btn-outline !py-1.5 !px-2.5 text-xs flex-1 justify-center"
          >
            <FiEye size={14} /> View
          </Link>
          <Link
            to={`/products/edit/${product._id}`}
            className="btn-outline !py-1.5 !px-2.5 text-xs flex-1 justify-center"
          >
            <FiEdit2 size={14} /> Edit
          </Link>
          <button
            onClick={() => onDelete(product._id)}
            className="btn-danger !py-1.5 !px-2.5 text-xs"
          >
            <FiTrash2 size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
