import { useParams, Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, Package, Truck, CreditCard, MapPin } from "lucide-react";
import { useOrder } from "@/hooks/use-orders";
import { formatCurrency } from "@/lib/utils";
import { Loader } from "@/components/Loader";
import { format } from "date-fns";

export default function OrderDetail() {
  const { id } = useParams<{ id: string }>();
  const { data: order, isLoading, error } = useOrder(id!);

  if (isLoading) return <Loader />;

  if (error || !order) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <h2 className="text-2xl font-bold mb-4">Order not found</h2>
        <Link href="/orders" className="text-primary hover:underline flex items-center justify-center gap-2">
          <ArrowLeft className="w-4 h-4" /> Back to Orders
        </Link>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered': return 'bg-green-500';
      case 'cancelled': return 'bg-destructive';
      case 'shipped': return 'bg-blue-500';
      default: return 'bg-amber-500';
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link href="/orders" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Order History
      </Link>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground">Order Details</h1>
          <p className="text-muted-foreground mt-1 font-mono text-sm">ID: {order.id}</p>
        </div>
        <div className="text-left md:text-right">
          <p className="text-sm text-muted-foreground mb-1">Placed on</p>
          <p className="font-semibold">{format(new Date(order.createdAt), "MMMM d, yyyy 'at' h:mm a")}</p>
        </div>
      </div>

      {/* Status Bar */}
      <div className="bg-white rounded-2xl border border-border p-6 shadow-sm mb-8 flex items-center gap-4">
        <div className={`w-3 h-3 rounded-full ${getStatusColor(order.status)} animate-pulse`} />
        <div>
          <p className="text-sm text-muted-foreground">Order Status</p>
          <p className="text-xl font-bold capitalize text-foreground">{order.status}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Items */}
        <div className="md:col-span-2 space-y-6">
          <h2 className="text-xl font-semibold border-b border-border pb-4">Items Ordered</h2>
          <div className="space-y-6">
            {order.items.map((item, i) => (
              <div key={i} className="flex gap-4 bg-white p-4 rounded-xl border border-border shadow-sm">
                <div className="w-20 h-20 rounded-lg bg-secondary overflow-hidden flex-shrink-0">
                  <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground line-clamp-1">{item.product.name}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{item.product.category}</p>
                  <div className="flex justify-between items-center text-sm">
                    <span className="font-medium bg-secondary px-2 py-1 rounded-md">Qty: {item.quantity}</span>
                    <span className="font-bold">{formatCurrency(item.price)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Details Sidbear */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-border p-6 shadow-sm">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-muted-foreground" /> Shipping Address
            </h2>
            <div className="text-sm text-foreground space-y-1">
              <p className="font-semibold">{order.shippingAddress.fullName}</p>
              <p>{order.shippingAddress.address}</p>
              <p>{order.shippingAddress.city}, {order.shippingAddress.postalCode}</p>
              <p>{order.shippingAddress.country}</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-border p-6 shadow-sm">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-muted-foreground" /> Order Summary
            </h2>
            <div className="space-y-3 text-sm mb-4">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span>{formatCurrency(order.totalPrice)}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Shipping</span>
                <span>Free</span>
              </div>
            </div>
            <div className="pt-4 border-t border-border flex justify-between items-center">
              <span className="font-bold">Total</span>
              <span className="font-bold text-xl text-primary">{formatCurrency(order.totalPrice)}</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
