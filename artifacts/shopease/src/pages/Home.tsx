import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Truck, RefreshCcw } from "lucide-react";
import { Link } from "wouter";
import { useProducts } from "@/hooks/use-products";
import { ProductCard } from "@/components/ProductCard";
import { Loader } from "@/components/Loader";

export default function Home() {
  const { data: productsData, isLoading } = useProducts({ limit: 4 });

  const features = [
    { icon: Truck, title: "Free Shipping", desc: "On all orders over $100" },
    { icon: ShieldCheck, title: "Secure Payment", desc: "100% secure checkout" },
    { icon: RefreshCcw, title: "Easy Returns", desc: "30-day return policy" },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="pb-16"
    >
      {/* Hero Section */}
      <section className="relative px-4 sm:px-6 lg:px-8 py-8 sm:py-12 max-w-7xl mx-auto">
        <div className="relative rounded-[2rem] overflow-hidden bg-primary text-white shadow-2xl h-[500px] sm:h-[600px] flex items-center">
          <div className="absolute inset-0">
            {/* Unsplash fallback in case generated image fails or while loading */}
            {/* clean minimalist desktop workspace minimal objects */}
            <img 
              src={`${import.meta.env.BASE_URL}images/hero-banner.png`}
              alt="Premium lifestyle products" 
              className="w-full h-full object-cover object-center opacity-60 mix-blend-overlay"
              onError={(e) => {
                e.currentTarget.src = "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1920&q=80";
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/50 to-transparent" />
          </div>
          
          <div className="relative z-10 p-8 sm:p-16 max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <span className="inline-block py-1 px-3 rounded-full bg-white/10 backdrop-blur-md text-sm font-semibold tracking-wider mb-6 border border-white/20">
                NEW COLLECTION
              </span>
              <h1 className="text-4xl sm:text-6xl font-display font-bold leading-[1.1] mb-6 text-balance">
                Elevate your everyday lifestyle.
              </h1>
              <p className="text-lg sm:text-xl text-primary-foreground/80 mb-8 max-w-md text-balance">
                Discover our curated selection of premium products designed for modern living.
              </p>
              <Link 
                href="/products" 
                className="inline-flex items-center gap-2 bg-white text-primary px-8 py-4 rounded-xl font-bold hover:scale-105 hover:shadow-xl transition-all duration-300 active:scale-95"
              >
                Shop Now <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 bg-white border-y border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-border">
            {features.map((f, i) => (
              <div key={i} className="flex items-center gap-4 px-4 py-4 md:py-0 md:px-8 md:justify-center">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-primary flex-shrink-0">
                  <f.icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{f.title}</h3>
                  <p className="text-sm text-muted-foreground">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-display font-bold text-foreground">Featured Products</h2>
            <p className="text-muted-foreground mt-2">Handpicked quality items just for you.</p>
          </div>
          <Link href="/products" className="hidden sm:flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {isLoading ? (
          <Loader />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {productsData?.products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
        
        <div className="mt-8 sm:hidden text-center">
          <Link href="/products" className="inline-flex items-center justify-center w-full gap-2 text-primary bg-secondary px-6 py-3 rounded-xl font-semibold">
            View All Products
          </Link>
        </div>
      </section>
    </motion.div>
  );
}
