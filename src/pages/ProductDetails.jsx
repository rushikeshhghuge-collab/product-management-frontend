import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import toast from "react-hot-toast";
import { FiEdit2, FiTrash2, FiArrowLeft } from "react-icons/fi";
import Navbar from "../components/Navbar.jsx";
import Loader from "../components/Loader.jsx";
import { getProductApi, deleteProductApi } from "../services/api.js";
import { getImageUrl } from "../utils/constants.js";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await getProductApi(id);
        setProduct(data.data);
      } catch (err) {
        toast.error("Product not found");
        navigate("/products");
      } finally {
        setLoading(false);
      }
    })();
  }, [id, navigate]);

  const handleDelete = async () => {
    if (!window.confirm("Delete this product? This cannot be undone.")) return;
    try {
      await deleteProductApi(id);
      toast.success("Product deleted");
      navigate("/products");
    } catch (err) {
      toast.error("Failed to delete product");
    }
  };

  if (loading) return <Loader label="Loading product..." />;
  if (!product) return null;

  return (
    <div>
      <Navbar title="Product Details" />
      <div className="p-8 max-w-4xl">
        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-sm text-ash hover:text-signal-400 mb-4"
        >
          <FiArrowLeft /> Back to products
        </Link>

        <div className="card p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
          <img
            src={getImageUrl(product.image)}
            alt={product.name}
            className="w-full h-72 object-cover bg-raised"
          />

          <div>
            <span
              className={`text-[10px] font-semibold px-2 py-1 uppercase tracking-widest ${
                product.status === "Active"
                  ? "bg-signal-500 text-white"
                  : "bg-raised text-ash border border-line"
              }`}
            >
              {product.status}
            </span>
            <h1 className="text-2xl font-bold text-bone mt-3">
              {product.name}
            </h1>
            <p className="text-sm text-signal-400 font-semibold uppercase tracking-widest mt-1">
              {product.category} {product.brand && `· ${product.brand}`}
            </p>

            <div className="flex items-baseline gap-3 mt-4 data-figure">
              <span className="text-3xl font-bold text-bone">
                ₹{product.finalPrice}
              </span>
              {product.discountPercentage > 0 && (
                <>
                  <span className="text-ash line-through">
                    ₹{product.price}
                  </span>
                  <span className="text-sm text-signal-400 font-medium">
                    {product.discountPercentage}% off
                  </span>
                </>
              )}
            </div>

            <p className="text-sm text-ash mt-2 data-figure">
              Stock available: {product.stock}
            </p>
            <p className="text-sm text-ash">
              Added on: {new Date(product.createdAt).toLocaleDateString()}
            </p>

            {product.description && (
              <p className="text-sm text-ash mt-4 leading-relaxed font-body normal-case">
                {product.description}
              </p>
            )}

            <div className="flex gap-3 mt-6">
              <Link
                to={`/products/edit/${product._id}`}
                className="btn-primary"
              >
                <FiEdit2 size={16} /> Edit
              </Link>
              <button onClick={handleDelete} className="btn-danger">
                <FiTrash2 size={16} /> Delete
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
