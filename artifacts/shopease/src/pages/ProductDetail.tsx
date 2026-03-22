import { useParams } from "wouter";
import { motion } from "framer-motion";
import { Star, Truck, Shield, ArrowLeft, Minus, Plus } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";
import { useProduct } from "@/hooks/use-products";
import { useAddToCart } from "@/hooks/use-cart";
import { Loader } from "@/components/Loader";
import { formatCurrency, cn } from "@/lib/utils";

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const { data: product, isLoading, error } = useProduct(id!);
  const addToCart = useAddToCart();
  const [quantity, setQuantity] = useState(1);

  if (isLoading) return <Loader />;
  
  if (error || !product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <h2 className="text-2xl font-bold mb-4">Product not found</h2>
        <Link href="/products" className="text-primary hover:underline flex items-center justify-center gap-2">
          <ArrowLeft className="w-4 h-4" /> Back to Shop
        </Link>
      </div>
    );
  }

  const handleAdd = () => {
    addToCart.mutate({ data: { productId: product.id, quantity } });
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <Link href="/products" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Products
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
        {/* Images */}
        <div className="space-y-4">
          <div className="aspect-[4/5] md:aspect-square bg-secondary rounded-3xl overflow-hidden border border-border shadow-sm">
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>

        {/* Details */}
        <div className="flex flex-col">
          <span className="text-sm font-medium text-primary tracking-wider uppercase mb-2">
            {product.category}
          </span>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-4 leading-tight">
            {product.name}
          </h1>
          
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center gap-1 bg-amber-50 text-amber-600 px-3 py-1 rounded-full text-sm font-bold border border-amber-200">
              <Star className="w-4 h-4 fill-current" />
              {product.rating.toFixed(1)}
            </div>
            <span className="text-muted-foreground text-sm">
              ({product.numReviews} reviews)
            </span>
          </div>

          <div className="text-4xl font-display font-bold text-foreground mb-6">
            {formatCurrency(product.price)}
          </div>

          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            {product.description}
          </p>

          <div className="h-px w-full bg-border mb-8" />

          {/* Actions */}
          <div className="space-y-6 mb-10">
            <div className="flex items-center justify-between">
              <span className="font-medium text-foreground">Quantity</span>
              {product.stock > 0 ? (
                <span className="text-sm text-green-600 font-medium bg-green-50 px-2 py-1 rounded-md border border-green-200">In Stock ({product.stock})</span>
              ) : (
                <span className="text-sm text-destructive font-medium bg-destructive/10 px-2 py-1 rounded-md">Out of Stock</span>
              )}
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center bg-secondary rounded-xl border border-border p-1">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                  className="w-10 h-10 flex items-center justify-center text-foreground hover:bg-white rounded-lg disabled:opacity-50 transition-colors shadow-sm"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-12 text-center font-semibold text-lg">{quantity}</span>
                <button 
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  disabled={quantity >= product.stock}
                  className="w-10 h-10 flex items-center justify-center text-foreground hover:bg-white rounded-lg disabled:opacity-50 transition-colors shadow-sm"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button 
                onClick={handleAdd}
                disabled={product.stock === 0 || addToCart.isPending}
                className={cn(
                  "flex-1 py-4 px-8 rounded-xl font-bold text-lg transition-all duration-300 shadow-xl flex items-center justify-center gap-2",
                  product.stock > 0 
                    ? "bg-primary text-primary-foreground hover:-translate-y-1 hover:shadow-primary/25" 
                    : "bg-muted text-muted-foreground cursor-not-allowed"
                )}
              >
                {addToCart.isPending ? "Adding..." : product.stock > 0 ? "Add to Cart" : "Out of Stock"}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-auto">
            <div className="flex items-center gap-3 p-4 bg-secondary/50 rounded-xl border border-border">
              <Truck className="w-6 h-6 text-primary" />
              <div className="text-sm">
                <span className="block font-semibold">Free Shipping</span>
                <span className="text-muted-foreground">On orders over $100</span>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-secondary/50 rounded-xl border border-border">
              <Shield className="w-6 h-6 text-primary" />
              <div className="text-sm">
                <span className="block font-semibold">1 Year Warranty</span>
                <span className="text-muted-foreground">Manufacturer guaranteed</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </motion.div>
  );
}
