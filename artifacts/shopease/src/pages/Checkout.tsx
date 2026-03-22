import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Lock, CreditCard } from "lucide-react";
import { useCart } from "@/hooks/use-cart";
import { useCreateOrder } from "@/hooks/use-orders";
import { formatCurrency } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

const shippingSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  address: z.string().min(5, "Address is required"),
  city: z.string().min(2, "City is required"),
  postalCode: z.string().min(3, "Postal code is required"),
  country: z.string().min(2, "Country is required"),
});

type ShippingForm = z.infer<typeof shippingSchema>;

export default function Checkout() {
  const [, setLocation] = useLocation();
  const { data: cart } = useCart();
  const createOrder = useCreateOrder();
  const { toast } = useToast();
  const [orderComplete, setOrderComplete] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<ShippingForm>({
    resolver: zodResolver(shippingSchema)
  });

  if (orderComplete) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center py-24 px-4 text-center">
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6 shadow-inner">
          <CheckCircle2 className="w-12 h-12" />
        </motion.div>
        <h1 className="text-4xl font-display font-bold mb-4">Order Placed Successfully!</h1>
        <p className="text-xl text-muted-foreground mb-8 max-w-md">
          Thank you for your purchase. We've sent a confirmation email with your order details.
        </p>
        <button 
          onClick={() => setLocation("/orders")}
          className="bg-primary text-primary-foreground px-8 py-4 rounded-xl font-bold hover:shadow-lg transition-all"
        >
          View My Orders
        </button>
      </div>
    );
  }

  if (!cart || cart.items.length === 0) {
    setLocation("/cart");
    return null;
  }

  const onSubmit = async (data: ShippingForm) => {
    try {
      await createOrder.mutateAsync({ data: { shippingAddress: data } });
      setOrderComplete(true);
    } catch (err: any) {
      toast({
        title: "Order failed",
        description: err.message || "Something went wrong processing your order.",
        variant: "destructive"
      });
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center gap-2 mb-8 text-primary">
        <Lock className="w-5 h-5" />
        <h1 className="text-3xl font-display font-bold">Secure Checkout</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
        <div className="lg:col-span-3">
          <div className="bg-white rounded-2xl border border-border p-6 sm:p-8 shadow-sm">
            <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm">1</span>
              Shipping Information
            </h2>
            
            <form id="checkout-form" onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Full Name</label>
                <input {...register("fullName")} className="w-full px-4 py-3 rounded-xl bg-secondary border border-border focus:ring-2 focus:ring-primary/20 focus:border-primary focus:bg-white transition-all outline-none" placeholder="John Doe" />
                {errors.fullName && <p className="text-destructive text-sm mt-1">{errors.fullName.message}</p>}
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Address</label>
                <input {...register("address")} className="w-full px-4 py-3 rounded-xl bg-secondary border border-border focus:ring-2 focus:ring-primary/20 focus:border-primary focus:bg-white transition-all outline-none" placeholder="123 Main St, Apt 4B" />
                {errors.address && <p className="text-destructive text-sm mt-1">{errors.address.message}</p>}
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">City</label>
                  <input {...register("city")} className="w-full px-4 py-3 rounded-xl bg-secondary border border-border focus:ring-2 focus:ring-primary/20 focus:border-primary focus:bg-white transition-all outline-none" placeholder="New York" />
                  {errors.city && <p className="text-destructive text-sm mt-1">{errors.city.message}</p>}
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Postal Code</label>
                  <input {...register("postalCode")} className="w-full px-4 py-3 rounded-xl bg-secondary border border-border focus:ring-2 focus:ring-primary/20 focus:border-primary focus:bg-white transition-all outline-none" placeholder="10001" />
                  {errors.postalCode && <p className="text-destructive text-sm mt-1">{errors.postalCode.message}</p>}
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Country</label>
                <input {...register("country")} className="w-full px-4 py-3 rounded-xl bg-secondary border border-border focus:ring-2 focus:ring-primary/20 focus:border-primary focus:bg-white transition-all outline-none" placeholder="United States" />
                {errors.country && <p className="text-destructive text-sm mt-1">{errors.country.message}</p>}
              </div>
            </form>

            <div className="h-px bg-border my-8" />
            
            <h2 className="text-xl font-semibold mb-6 flex items-center gap-2 text-muted-foreground">
              <span className="w-8 h-8 rounded-full bg-secondary text-muted-foreground flex items-center justify-center text-sm">2</span>
              Payment Method
            </h2>
            <div className="p-6 border border-dashed border-border rounded-xl bg-secondary/50 flex flex-col items-center justify-center text-center">
              <CreditCard className="w-8 h-8 text-muted-foreground mb-3" />
              <p className="font-medium text-foreground">Demo Environment</p>
              <p className="text-sm text-muted-foreground">No actual payment is required. Place your order to continue.</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl border border-border p-6 shadow-sm sticky top-24">
            <h3 className="font-display font-bold text-xl mb-4">In Your Cart</h3>
            <div className="space-y-4 mb-6 max-h-60 overflow-y-auto pr-2">
              {cart.items.map(item => (
                <div key={item.product.id} className="flex gap-4">
                  <div className="w-16 h-16 rounded-lg bg-secondary overflow-hidden flex-shrink-0 border border-border">
                    <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold truncate">{item.product.name}</p>
                    <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                    <p className="text-sm font-medium mt-1">{formatCurrency(item.product.price)}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="h-px bg-border my-4" />
            
            <div className="space-y-3 mb-6 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-medium">{formatCurrency(cart.total)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span className="font-medium text-green-600">Free</span>
              </div>
            </div>
            
            <div className="flex justify-between items-center mb-8">
              <span className="font-bold text-lg">Total to Pay</span>
              <span className="text-2xl font-display font-bold text-primary">{formatCurrency(cart.total)}</span>
            </div>
            
            <button 
              type="submit"
              form="checkout-form"
              disabled={createOrder.isPending}
              className="w-full bg-primary text-primary-foreground py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-primary/90 hover:shadow-xl hover:-translate-y-1 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {createOrder.isPending ? "Processing..." : `Pay ${formatCurrency(cart.total)}`}
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
