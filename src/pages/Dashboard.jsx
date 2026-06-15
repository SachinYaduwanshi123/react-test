import axios from "axios";
import { useEffect, useMemo, useState } from "react";
import { useAuth } from "./context/AuthContext";

const API_URL = "https://fakestoreapi.com/products";


const ITEMS_PER_PAGE = 5;
const GST_RATE = 0.18;
const DISCOUNT_RATE = 0.1;

const formatCurrency = (value) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);

const calculatePricing = (price) => {
  const discount = price * DISCOUNT_RATE;
  const gst = (price - discount) * GST_RATE;
  const total = price - discount + gst;

  return { discount, gst, total };
};

function Dashboard() {
  const { user, logout } = useAuth();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("all");
  const [sortBy, setSortBy] = useState("title-asc");
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");
        const response = await axios.get(API_URL);
        setProducts(response.data);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Unable to load products. Please try again later.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const categories = useMemo(
    () => ["all", ...new Set(products.map((product) => product.category))],
    [products],
  );

  const filteredProducts = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    return products
      .filter((product) => {
        const matchesSearch =
          product.title.toLowerCase().includes(normalizedSearch) ||
          product.category.toLowerCase().includes(normalizedSearch);
        const matchesCategory =
          category === "all" || product.category === category;

        return matchesSearch && matchesCategory;
      })
      .sort((a, b) => {
        if (sortBy === "price-asc") return a.price - b.price;
        if (sortBy === "price-desc") return b.price - a.price;
        if (sortBy === "rating-desc") return b.rating.rate - a.rating.rate;
        if (sortBy === "title-desc") return b.title.localeCompare(a.title);
        return a.title.localeCompare(b.title);
      });
  }, [category, products, searchTerm, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / ITEMS_PER_PAGE));
  const pageProducts = filteredProducts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [category, searchTerm, sortBy]);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  return (
    <main className="min-h-screen bg-slate-100 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-5 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <div>
            <p className="text-sm font-medium text-slate-500">
              Welcome {user?.email || "User"}
            </p>
            <h1 className="text-2xl font-bold tracking-normal text-slate-950">
              Product Dashboard
            </h1>
          </div>
          <button
            type="button"
            onClick={logout}
            className="w-full rounded-md bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700 sm:w-auto"
          >
            Logout
          </button>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-4 py-6 lg:px-8">
        <div className="grid gap-3 rounded-md border border-slate-200 bg-white p-4 md:grid-cols-[1fr_220px_220px]">
          <label className="flex flex-col gap-1 text-sm font-medium text-slate-700">
            Search products
            <input
              type="search"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search by title or category"
              className="rounded-md border border-slate-300 px-3 py-2 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </label>

          <label className="flex flex-col gap-1 text-sm font-medium text-slate-700">
            Category
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className="rounded-md border border-slate-300 px-3 py-2 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item === "all" ? "All categories" : item}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1 text-sm font-medium text-slate-700">
            Sort by
            <select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
              className="rounded-md border border-slate-300 px-3 py-2 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              <option value="title-asc">Name A-Z</option>
              <option value="title-desc">Name Z-A</option>
              <option value="price-asc">Price low to high</option>
              <option value="price-desc">Price high to low</option>
              <option value="rating-desc">Highest rated</option>
            </select>
          </label>
        </div>

        <div className="mt-6 overflow-hidden rounded-md border border-slate-200 bg-white">
          {loading && (
            <div className="flex min-h-80 items-center justify-center">
              <div className="h-12 w-12 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600" />
            </div>
          )}

          {!loading && error && (
            <div className="m-4 rounded-md border border-red-200 bg-red-50 p-4 text-red-700">
              {error}
            </div>
          )}

          {!loading && !error && (
            <>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
                  <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Product</th>
                      <th className="px-4 py-3 font-semibold">Category</th>
                      <th className="px-4 py-3 font-semibold">Price</th>
                      <th className="px-4 py-3 font-semibold">Discount</th>
                      <th className="px-4 py-3 font-semibold">GST</th>
                      <th className="px-4 py-3 font-semibold">Total</th>
                      <th className="px-4 py-3 font-semibold">Rating</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {pageProducts.map((product) => {
                      const pricing = calculatePricing(product.price);

                      return (
                        <tr key={product.id} className="align-top hover:bg-slate-50">
                          <td className="px-4 py-4">
                            <div className="flex min-w-72 items-center gap-3">
                              <img
                                src={product.image}
                                alt={product.title}
                                className="h-14 w-14 rounded-md border border-slate-200 object-contain p-1"
                              />
                              <span className="font-semibold text-slate-900">
                                {product.title}
                              </span>
                            </div>
                          </td>
                          <td className="px-4 py-4 capitalize text-slate-600">
                            {product.category}
                          </td>
                          <td className="px-4 py-4 font-medium">
                            {formatCurrency(product.price)}
                          </td>
                          <td className="px-4 py-4 text-emerald-700">
                            {formatCurrency(pricing.discount)}
                          </td>
                          <td className="px-4 py-4 text-slate-600">
                            {formatCurrency(pricing.gst)}
                          </td>
                          <td className="px-4 py-4 font-bold">
                            {formatCurrency(pricing.total)}
                          </td>
                          <td className="px-4 py-4 text-slate-600">
                            {product.rating.rate} ({product.rating.count})
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {pageProducts.length === 0 && (
                <div className="p-10 text-center text-slate-500">
                  No products match your search.
                </div>
              )}

              <div className="flex flex-col gap-3 border-t border-slate-200 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-slate-600">
                  Showing {pageProducts.length} of {filteredProducts.length} products
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
                    disabled={currentPage === 1}
                    className="rounded-md border border-slate-300 px-3 py-2 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Previous
                  </button>
                  <span className="min-w-24 text-center text-sm font-semibold">
                    Page {currentPage} of {totalPages}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setCurrentPage((page) => Math.min(totalPages, page + 1))
                    }
                    disabled={currentPage === totalPages}
                    className="rounded-md border border-slate-300 px-3 py-2 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Next
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </section>
    </main>
  );
}

export default Dashboard;
