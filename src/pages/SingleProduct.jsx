import { useEffect, useState } from "react";
import { useParams, NavLink, useNavigate } from "react-router-dom";
import { useOutletContext } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../features/product/productSlice";
import { fetchExchangeRate } from "../features/product/exchangeSlice";
import { addToCart } from "../features/cart/cartSlice";

export default function SingleProduct() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { currency } = useOutletContext();
  const { id } = useParams();

  const { items } = useSelector((state) => state.product);
  const { rate: usdToInr } = useSelector((state) => state.exchange);
  const { isAuthenticated } = useSelector((state) => state.auth);

  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  // 🔥 Find product from Redux store
  const product = items.find((item) => item.id === Number(id));

  useEffect(() => {
    if (items.length === 0) {
      dispatch(fetchProducts());
    }
    dispatch(fetchExchangeRate());
    setAddedToCart(false);
  }, [dispatch, id]);

  if (!product)
    return (
      <p className="text-center mt-20 text-gray-600 text-lg animate-pulse">
        Loading...
      </p>
    );

  const price =
    currency === "INR"
      ? (product.price * (usdToInr || 82)).toFixed(2)
      : product.price.toFixed(2);

  const currencySymbol = currency === "INR" ? "₹" : "$";

  const handleIncrease = () => setQuantity((prev) => prev + 1);
  const handleDecrease = () =>
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      localStorage.setItem(
        "pendingAddToCart",
        JSON.stringify({ product, quantity })
      );
      navigate("/LoginPage");
      return;
    }

    if (addedToCart) {
      alert("You’ve already added this product to your cart!");
      return;
    }

    for (let i = 0; i < quantity; i++) {
      dispatch(addToCart(product));
    }

    setAddedToCart(true);
  };

  return (
    <div className="p-4 md:p-10 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
      <NavLink
        to="/"
        className="inline-flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 bg-blue-100 text-blue-700 font-semibold rounded-xl shadow-sm hover:bg-blue-200 hover:shadow-md transition-all duration-300 mb-6 mt-16"
      >
        <span className="text-xl">←</span> Back to Products
      </NavLink>

      <div className="bg-white rounded-3xl shadow-lg hover:shadow-2xl p-6 md:p-10 flex flex-col md:flex-row items-center gap-6 md:gap-10 w-full min-w-0 transition-all duration-300">
        <div className="flex justify-center w-full md:w-1/2 mb-6 md:mb-0">
          <img
            src={product.image}
            alt={product.title}
            className="h-64 sm:h-72 md:h-96 w-full max-w-xs sm:max-w-sm md:max-w-md object-contain drop-shadow-md transition-transform duration-500 hover:scale-105"
          />
        </div>

        <div className="flex-1 flex flex-col w-full min-w-0 space-y-4">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-800">
            {product.title}
          </h1>
          <p className="text-gray-600 text-sm sm:text-base">
            {product.description}
          </p>

          <div className="pt-3">
            <p className="text-red-600 text-2xl sm:text-3xl font-bold mb-1 sm:mb-2">
              {currencySymbol}
              {price}
            </p>
            <p className="text-xs sm:text-sm text-gray-500 italic">
              Category: {product.category}
            </p>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 mt-4">
            <button
              onClick={handleDecrease}
              className="bg-gray-200 text-gray-700 px-2 sm:px-3 py-1 sm:py-2 rounded-lg font-bold text-lg sm:text-xl hover:bg-gray-300 transition"
            >
              −
            </button>

            <span className="text-lg sm:text-xl font-semibold">
              {quantity}
            </span>

            <button
              onClick={handleIncrease}
              className="bg-gray-200 text-gray-700 px-2 sm:px-3 py-1 sm:py-2 rounded-lg font-bold text-lg sm:text-xl hover:bg-gray-300 transition"
            >
              +
            </button>
          </div>

          <button
            onClick={handleAddToCart}
            disabled={addedToCart}
            className={`mt-6 px-4 py-2.5 font-semibold rounded-xl shadow transition-all duration-300 cursor-pointer w-full text-center block
              ${
                addedToCart
                  ? "bg-green-500 text-white hover:bg-green-600 shadow-md"
                  : "bg-blue-600 text-white hover:bg-blue-700 hover:shadow-lg"
              }`}
          >
            {addedToCart ? "✅ Added to Cart" : "Add to Cart 🛒"}
          </button>
        </div>
      </div>
    </div>
  );
}
