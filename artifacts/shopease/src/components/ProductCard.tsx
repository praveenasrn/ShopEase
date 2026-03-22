import { Link } from "wouter";
import { ShoppingCart, Star } from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import { Product } from "@workspace/api-client-react";
import { useAddToCart } from "@/hooks/use-cart";
import { useState } from "react";

export function ProductCard({ product }: { product: Product }) {
  const addToCart = useAddToCart();
  const [isAdding, setIsAdding] = useState(false);

  const handleAdd = async (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent navigating to product detail
    setIsAdding(true);
    try {
      await addToCart.mutateAsync({ data: { productId: product.id, quantity: 1 } });
    } finally {
      setIsAdding(false);
    }
  };

  return (
    <Link href={`/products/${product.id}`} className="group block">
      <div className="bg-white rounded-2xl p-4 transition-all duration-300 hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] border border-transparent hover:border-border h-full flex flex-col">
        {/* Image Container */}
        <div className="aspect-[4/5] w-full overflow-hidden rounded-xl bg-secondary mb-4 relative">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
          />
          {/* Quick Add Button - appears on hover */}
          <div className="absolute bottom-4 left-0 right-0 px-4 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
            <button
              onClick={handleAdd}
              disabled={isAdding || product.stock === 0}
              className="w-full bg-white/90 backdrop-blur-sm text-primary font-semibold py-3 rounded-lg shadow-lg flex items-center justify-center gap-2 hover:bg-white active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isAdding ? (
                <div className="w-5 h-5 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
              ) : (
                <>
                  <ShoppingCart className="w-4 h-4" />
                  {product.stock > 0 ? "Add to Cart" : "Out of Stock"}
                </>
              )}
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-col flex-1">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              {product.category}
            </span>
            <div className="flex items-center gap-1 text-amber-500">
              <Star className="w-3.5 h-3.5 fill-current" />
              <span className="text-xs font-medium text-foreground">{product.rating.toFixed(1)}</span>
            </div>
          </div>
          
          <h3 className="font-display font-semibold text-lg text-foreground mb-2 line-clamp-2 leading-tight">
            {product.name}
          </h3>
          
          <div className="mt-auto pt-2 flex items-center justify-between">
            <span className="font-bold text-xl text-primary">
              {formatCurrency(product.price)}
            </span>
            {product.stock < 5 && product.stock > 0 && (
              <span className="text-xs font-medium text-destructive bg-destructive/10 px-2 py-1 rounded-md">
                Only {product.stock} left
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
