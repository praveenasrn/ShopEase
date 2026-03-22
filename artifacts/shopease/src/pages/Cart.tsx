import { motion } from "framer-motion";
import { Link, useLocation } from "wouter";
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from "lucide-react";
import { useCart, useUpdateCartItem, useRemoveFromCart, useClearCart } from "@/hooks/use-cart";
import { formatCurrency } from "@/lib/utils";
import { Loader } from "@/components/Loader";

export default function Cart() {
  const { data: cart, isLoading } = useCart();
  const updateItem = useUpdateCartItem();
  const removeItem = useRemoveFromCart();
  const clearCart = useClearCart();
  const [, setLocation] = useLocation();

  if (isLoading) return <Loader />;

  if (!cart || cart.items.length === 0) {
    return (
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto px-4 py-24 text-center">
        <div className="w-32 h-32 mx-auto mb-8 relative">
          <img 
            src={`${import.meta.env.BASE_URL}images/empty-cart.png`} 
            alt="Empty cart" 
            className="w-full h-full object-contain"
          />
        </div>
        <h2 className="text-3xl font-display font-bold text-foreground mb-4">Your cart is empty</h2>
        <p className="text-muted-foreground mb-8 text-lg">Looks like you haven't added anything to your cart yet.</p>
        <Link href="/products" className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-xl font-bold hover:shadow-lg hover:-translate-y-1 transition-all">
          Start Shopping <ArrowRight className="w-5 h-5" />
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-end justify-between mb-8">
        <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground">Shopping Cart</h1>
        <button 
          onClick={() => clearCart.mutate()}
          className="text-sm font-medium text-destructive hover:underline"
        >
          Clear Cart
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-6">
          {cart.items.map((item) => (
            <div key={item.product.id} className="flex gap-4 sm:gap-6 bg-white p-4 rounded-2xl border border-border shadow-sm">
              <Link href={`/products/${item.product.id}`} className="w-24 h-24 sm:w-32 sm:h-32 rounded-xl overflow-hidden bg-secondary flex-shrink-0">
                <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
              </Link>
              
              <div className="flex flex-col flex-1">
                <div className="flex justify-between items-start mb-2">
                  <Link href={`/products/${item.product.id}`} className="font-semibold text-lg hover:text-primary transition-colors line-clamp-2 pr-4">
                    {item.product.name}
                  </Link>
                  <span className="font-bold text-lg">{formatCurrency(item.product.price)}</span>
                </div>
                
                <p className="text-sm text-muted-foreground mb-auto">{item.product.category}</p>
                
                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center bg-secondary rounded-lg border border-border p-1">
                    <button 
                      onClick={() => updateItem.mutate({ productId: item.product.id, data: { productId: item.product.id, quantity: item.quantity - 1 } })}
                      disabled={item.quantity <= 1}
                      className="w-8 h-8 flex items-center justify-center text-foreground hover:bg-white rounded-md disabled:opacity-50 transition-colors shadow-sm"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-10 text-center font-semibold text-sm">{item.quantity}</span>
                    <button 
                      onClick={() => updateItem.mutate({ productId: item.product.id, data: { productId: item.product.id, quantity: item.quantity + 1 } })}
                      disabled={item.quantity >= item.product.stock}
                      className="w-8 h-8 flex items-center justify-center text-foreground hover:bg-white rounded-md disabled:opacity-50 transition-colors shadow-sm"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                  
                  <button 
                    onClick={() => removeItem.mutate({ productId: item.product.id })}
                    className="p-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg transition-colors"
                    title="Remove item"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl border border-border shadow-sm p-6 sm:p-8 sticky top-24">
            <h2 className="text-xl font-display font-bold mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal ({cart.items.reduce((acc, i) => acc + i.quantity, 0)} items)</span>
                <span className="font-medium text-foreground">{formatCurrency(cart.total)}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Shipping</span>
                <span className="text-green-600 font-medium">Free</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Tax</span>
                <span className="font-medium text-foreground">Calculated at checkout</span>
              </div>
            </div>
            
            <div className="h-px bg-border my-6" />
            
            <div className="flex justify-between items-center mb-8">
              <span className="text-lg font-bold">Estimated Total</span>
              <span className="text-2xl font-display font-bold text-primary">{formatCurrency(cart.total)}</span>
            </div>
            
            <button 
              onClick={() => setLocation("/checkout")}
              className="w-full bg-primary text-primary-foreground py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-primary/90 hover:shadow-xl hover:-translate-y-1 transition-all active:scale-95"
            >
              <ShoppingBag className="w-5 h-5" /> Proceed to Checkout
            </button>
            <Link href="/products" className="block text-center mt-4 text-sm text-muted-foreground hover:text-primary transition-colors">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
