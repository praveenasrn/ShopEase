import { motion } from "framer-motion";
import { Link, useLocation } from "wouter";
import { Package, ArrowRight, ChevronRight, Clock, CheckCircle2, XCircle } from "lucide-react";
import { useOrders } from "@/hooks/use-orders";
import { formatCurrency } from "@/lib/utils";
import { Loader } from "@/components/Loader";
import { format } from "date-fns";
import { useAuth } from "@/hooks/use-auth";

export default function Orders() {
  const { data: orders, isLoading } = useOrders();
  const { isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();

  if (!isAuthenticated) {
    setLocation("/login");
    return null;
  }

  if (isLoading) return <Loader />;

  if (!orders || orders.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <div className="w-24 h-24 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6 text-muted-foreground">
          <Package className="w-10 h-10" />
        </div>
        <h2 className="text-3xl font-display font-bold text-foreground mb-4">No orders yet</h2>
        <p className="text-muted-foreground mb-8 text-lg">When you place an order, it will appear here.</p>
        <Link href="/products" className="inline-flex items-center gap-2 bg-primary text-white px-8 py-3 rounded-xl font-bold hover:shadow-lg transition-all">
          Start Shopping
        </Link>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered': return 'text-green-600 bg-green-50 border-green-200';
      case 'cancelled': return 'text-destructive bg-destructive/10 border-destructive/20';
      case 'shipped': return 'text-blue-600 bg-blue-50 border-blue-200';
      default: return 'text-amber-600 bg-amber-50 border-amber-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'delivered': return <CheckCircle2 className="w-4 h-4" />;
      case 'cancelled': return <XCircle className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-display font-bold text-foreground mb-8">Order History</h1>
      
      <div className="space-y-6">
        {orders.map((order) => (
          <div key={order.id} className="bg-white rounded-2xl border border-border shadow-sm overflow-hidden hover:border-primary/30 transition-colors">
            {/* Header */}
            <div className="bg-secondary/50 p-4 sm:p-6 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 flex-1 text-sm">
                <div>
                  <p className="text-muted-foreground mb-1">Order Placed</p>
                  <p className="font-semibold text-foreground">{format(new Date(order.createdAt), "MMM d, yyyy")}</p>
                </div>
                <div>
                  <p className="text-muted-foreground mb-1">Total</p>
                  <p className="font-semibold text-foreground">{formatCurrency(order.totalPrice)}</p>
                </div>
                <div className="col-span-2 sm:col-span-2">
                  <p className="text-muted-foreground mb-1">Ship To</p>
                  <p className="font-semibold text-foreground truncate">{order.shippingAddress.fullName}</p>
                </div>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-xs text-muted-foreground mb-1">Order ID</p>
                <p className="font-mono text-sm">{order.id.slice(-8).toUpperCase()}</p>
              </div>
            </div>

            {/* Content */}
            <div className="p-4 sm:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="flex-1 min-w-0">
                <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border capitalize mb-4 ${getStatusColor(order.status)}`}>
                  {getStatusIcon(order.status)}
                  {order.status}
                </div>
                
                <div className="flex items-center gap-4 mt-2">
                  {order.items.slice(0, 3).map((item, i) => (
                    <div key={i} className="relative w-16 h-16 rounded-lg overflow-hidden border border-border bg-secondary">
                      <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                      <div className="absolute -top-2 -right-2 w-5 h-5 bg-foreground text-background text-[10px] font-bold rounded-full flex items-center justify-center">
                        {item.quantity}
                      </div>
                    </div>
                  ))}
                  {order.items.length > 3 && (
                    <div className="w-16 h-16 rounded-lg border border-dashed border-border flex items-center justify-center text-muted-foreground text-sm font-medium">
                      +{order.items.length - 3}
                    </div>
                  )}
                </div>
              </div>
              
              <Link 
                href={`/orders/${order.id}`}
                className="w-full md:w-auto text-center px-6 py-3 bg-secondary text-foreground font-semibold rounded-xl hover:bg-primary hover:text-white transition-colors flex items-center justify-center gap-2"
              >
                View Details <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
