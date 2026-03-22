import { useState } from "react";
import { motion } from "framer-motion";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { useProducts } from "@/hooks/use-products";
import { ProductCard } from "@/components/ProductCard";
import { Loader } from "@/components/Loader";

const CATEGORIES = ["All", "Electronics", "Clothing", "Books", "Home & Garden", "Sports", "Beauty"];

export default function Products() {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [page, setPage] = useState(1);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Debounce search input
  useState(() => {
    const handler = setTimeout(() => setDebouncedSearch(search), 500);
    return () => clearTimeout(handler);
  }, [search]);

  const queryParams = {
    page,
    limit: 12,
    ...(debouncedSearch && { search: debouncedSearch }),
    ...(category !== "All" && { category })
  };

  const { data, isLoading } = useProducts(queryParams);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Header & Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground">Our Collection</h1>
          <p className="text-muted-foreground mt-1">Showing {data?.total || 0} items</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm"
            />
          </div>
          <button 
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className="md:hidden p-2.5 bg-white border border-border rounded-xl shadow-sm text-foreground"
          >
            <SlidersHorizontal className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className={`md:w-64 flex-shrink-0 ${isFilterOpen ? 'block' : 'hidden md:block'}`}>
          <div className="bg-white rounded-2xl p-6 border border-border shadow-sm sticky top-24">
            <div className="flex items-center justify-between mb-4 md:hidden">
              <h2 className="font-semibold">Filters</h2>
              <button onClick={() => setIsFilterOpen(false)}><X className="w-5 h-5 text-muted-foreground"/></button>
            </div>
            
            <h3 className="font-display font-semibold text-lg mb-4">Categories</h3>
            <ul className="space-y-2">
              {CATEGORIES.map(c => (
                <li key={c}>
                  <button
                    onClick={() => { setCategory(c); setPage(1); setIsFilterOpen(false); }}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                      category === c 
                        ? "bg-primary text-white shadow-md" 
                        : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                    }`}
                  >
                    {c}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          {isLoading ? (
            <Loader />
          ) : data?.products.length === 0 ? (
            <div className="bg-white rounded-2xl border border-border border-dashed p-12 text-center">
              <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4 text-muted-foreground">
                <Search className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-foreground">No products found</h3>
              <p className="text-muted-foreground mt-2">Try adjusting your search or category filters.</p>
              <button 
                onClick={() => { setSearch(""); setCategory("All"); }}
                className="mt-6 text-primary font-semibold hover:underline"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {data?.products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {/* Pagination */}
              {data && data.pages > 1 && (
                <div className="flex justify-center mt-12 gap-2">
                  <button 
                    disabled={page === 1}
                    onClick={() => setPage(p => Math.max(1, p - 1))}
                    className="px-4 py-2 rounded-lg border border-border bg-white text-sm font-medium disabled:opacity-50 hover:bg-secondary transition-colors"
                  >
                    Previous
                  </button>
                  <span className="flex items-center px-4 text-sm font-medium text-muted-foreground">
                    Page {page} of {data.pages}
                  </span>
                  <button 
                    disabled={page === data.pages}
                    onClick={() => setPage(p => Math.min(data.pages, p + 1))}
                    className="px-4 py-2 rounded-lg border border-border bg-white text-sm font-medium disabled:opacity-50 hover:bg-secondary transition-colors"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </motion.div>
  );
}
