import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { ShoppingBag, User, LogOut, Package, Menu, X, Settings } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { useCart } from "@/hooks/use-cart";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function Layout({ children }: { children: ReactNode }) {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { data: cart } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  const cartItemCount = cart?.items?.reduce((sum, item) => sum + item.quantity, 0) || 0;

  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#F9FAFB]">
      <header className="sticky top-0 z-50 glass-panel border-b-0 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white font-display font-bold text-xl group-hover:rotate-12 transition-transform duration-300">
                S
              </div>
              <span className="font-display font-bold text-2xl tracking-tight text-primary">
                ShopEase
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              <Link href="/" className={cn("text-sm font-medium transition-colors hover:text-primary", location === "/" ? "text-primary" : "text-muted-foreground")}>
                Home
              </Link>
              <Link href="/products" className={cn("text-sm font-medium transition-colors hover:text-primary", location === "/products" ? "text-primary" : "text-muted-foreground")}>
                Shop
              </Link>
              {isAdmin && (
                <Link href="/admin" className={cn("text-sm font-medium transition-colors hover:text-primary flex items-center gap-1", location === "/admin" ? "text-primary" : "text-muted-foreground")}>
                  <Settings className="w-4 h-4" /> Admin
                </Link>
              )}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-2 sm:gap-4">
              <Link href="/cart" className="relative p-2 text-muted-foreground hover:text-primary transition-colors rounded-full hover:bg-secondary">
                <ShoppingBag className="w-6 h-6" />
                {cartItemCount > 0 && (
                  <span className="absolute top-1 right-1 w-5 h-5 bg-primary text-white text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-white shadow-sm">
                    {cartItemCount}
                  </span>
                )}
              </Link>

              {isAuthenticated ? (
                <div className="hidden sm:flex items-center gap-4 ml-2 pl-4 border-l border-border">
                  <Link href="/orders" className="text-sm font-medium text-muted-foreground hover:text-primary flex items-center gap-2">
                    <Package className="w-4 h-4" /> Orders
                  </Link>
                  <button 
                    onClick={logout}
                    className="text-sm font-medium text-muted-foreground hover:text-destructive flex items-center gap-2 transition-colors"
                  >
                    <LogOut className="w-4 h-4" /> Logout
                  </button>
                </div>
              ) : (
                <div className="hidden sm:flex items-center gap-3 ml-2 pl-4 border-l border-border">
                  <Link href="/login" className="text-sm font-medium text-muted-foreground hover:text-primary">
                    Log in
                  </Link>
                  <Link href="/register" className="text-sm font-medium px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-all shadow-sm hover:shadow active:scale-95">
                    Sign up
                  </Link>
                </div>
              )}

              {/* Mobile menu button */}
              <button 
                className="md:hidden p-2 text-muted-foreground"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden bg-white border-t border-border overflow-hidden"
            >
              <div className="px-4 pt-2 pb-6 space-y-1 flex flex-col">
                <Link href="/" onClick={closeMenu} className="px-3 py-3 text-base font-medium text-foreground rounded-lg hover:bg-secondary">Home</Link>
                <Link href="/products" onClick={closeMenu} className="px-3 py-3 text-base font-medium text-foreground rounded-lg hover:bg-secondary">Shop</Link>
                {isAdmin && (
                  <Link href="/admin" onClick={closeMenu} className="px-3 py-3 text-base font-medium text-foreground rounded-lg hover:bg-secondary">Admin Dashboard</Link>
                )}
                
                <div className="h-px bg-border my-2" />
                
                {isAuthenticated ? (
                  <>
                    <div className="px-3 py-2 text-sm text-muted-foreground">Logged in as {user?.name}</div>
                    <Link href="/orders" onClick={closeMenu} className="px-3 py-3 text-base font-medium text-foreground rounded-lg hover:bg-secondary flex items-center gap-2">
                      <Package className="w-5 h-5" /> My Orders
                    </Link>
                    <button onClick={() => { logout(); closeMenu(); }} className="w-full text-left px-3 py-3 text-base font-medium text-destructive rounded-lg hover:bg-destructive/10 flex items-center gap-2">
                      <LogOut className="w-5 h-5" /> Logout
                    </button>
                  </>
                ) : (
                  <div className="flex flex-col gap-2 pt-2">
                    <Link href="/login" onClick={closeMenu} className="px-3 py-3 text-center text-base font-medium text-foreground bg-secondary rounded-lg">
                      Log in
                    </Link>
                    <Link href="/register" onClick={closeMenu} className="px-3 py-3 text-center text-base font-medium bg-primary text-primary-foreground rounded-lg">
                      Sign up
                    </Link>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-1 w-full relative">
        {children}
      </main>

      <footer className="bg-white border-t border-border py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-display font-bold">S</div>
              <span className="font-display font-bold text-xl tracking-tight">ShopEase</span>
            </Link>
            <p className="text-muted-foreground max-w-sm">
              Premium minimalist e-commerce experience. Curated products for the modern lifestyle.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-foreground mb-4">Shop</h3>
            <ul className="space-y-3">
              <li><Link href="/products" className="text-muted-foreground hover:text-primary transition-colors">All Products</Link></li>
              <li><Link href="/products?category=Electronics" className="text-muted-foreground hover:text-primary transition-colors">Electronics</Link></li>
              <li><Link href="/products?category=Clothing" className="text-muted-foreground hover:text-primary transition-colors">Clothing</Link></li>
              <li><Link href="/products?category=Home" className="text-muted-foreground hover:text-primary transition-colors">Home & Garden</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-foreground mb-4">Account</h3>
            <ul className="space-y-3">
              <li><Link href="/login" className="text-muted-foreground hover:text-primary transition-colors">Log In</Link></li>
              <li><Link href="/register" className="text-muted-foreground hover:text-primary transition-colors">Register</Link></li>
              <li><Link href="/orders" className="text-muted-foreground hover:text-primary transition-colors">My Orders</Link></li>
              <li><Link href="/cart" className="text-muted-foreground hover:text-primary transition-colors">Cart</Link></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-border text-center text-muted-foreground text-sm">
          &copy; {new Date().getFullYear()} ShopEase. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
