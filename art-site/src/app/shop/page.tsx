"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, X, Plus, Minus, Frame } from "lucide-react";
import type { Print, CartItem } from "@/lib/types";

export default function ShopPage() {
  const [prints, setPrints] = useState<Print[]>([]);
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    async function fetchPrints() {
      try {
        const res = await fetch("/api/prints");
        if (res.ok) {
          const data = await res.json();
          setPrints(data.prints || []);
        } else {
          setPrints([]);
        }
      } catch {
        setPrints([]);
      } finally {
        setLoading(false);
      }
    }
    fetchPrints();
  }, []);

  const addToCart = (print: Print) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.print.id === print.id);
      if (existing) {
        const remaining = getRemainingStock(print);
        if (existing.quantity >= remaining) return prev;
        return prev.map((item) =>
          item.print.id === print.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { print, quantity: 1 }];
    });
    setCartOpen(true);
  };

  const updateQuantity = (printId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.print.id !== printId) return item;
          const newQty = item.quantity + delta;
          const remaining = getRemainingStock(item.print);
          if (newQty > remaining) return item;
          return { ...item, quantity: newQty };
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (printId: string) => {
    setCart((prev) => prev.filter((item) => item.print.id !== printId));
  };

  const getRemainingStock = (print: Print): number => {
    if (print.quantity_limited === null) return 999;
    return print.quantity_limited - print.quantity_sold;
  };

  const cartTotal = cart.reduce(
    (sum, item) => sum + item.print.price * item.quantity,
    0
  );

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const cardVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.08, duration: 0.45, ease: "easeOut" },
    }),
  };

  return (
    <section className="pt-28 pb-20 px-6 min-h-screen bg-black">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12 flex items-start justify-between"
        >
          <div>
            <h1 className="text-5xl md:text-6xl font-serif font-light tracking-wide text-white">
              Limited Edition Prints
            </h1>
            <div className="mt-3 h-px w-24 bg-brand-silver" />
          </div>

          {/* Cart Button */}
          <button
            onClick={() => setCartOpen(true)}
            className="relative mt-2 p-3 border border-brand-gray-700 rounded-lg hover:border-brand-silver transition-colors"
          >
            <ShoppingCart size={20} className="text-brand-silver" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 w-5 h-5 bg-brand-silver text-black text-xs font-bold rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </motion.div>

        {/* Product Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="bg-brand-gray-900 border border-brand-gray-800 rounded-lg overflow-hidden animate-pulse"
              >
                <div className="w-full h-64 bg-brand-gray-800" />
                <div className="p-6 space-y-3">
                  <div className="h-5 bg-brand-gray-800 rounded w-3/4" />
                  <div className="h-4 bg-brand-gray-800 rounded w-1/2" />
                  <div className="h-4 bg-brand-gray-800 rounded w-1/4" />
                  <div className="h-10 bg-brand-gray-800 rounded w-full mt-4" />
                </div>
              </div>
            ))}
          </div>
        ) : prints.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {prints.map((print, i) => {
              const remaining = getRemainingStock(print);
              const inCart = cart.find((item) => item.print.id === print.id);
              const soldOut = remaining <= 0 || !print.available;

              return (
                <motion.div
                  key={print.id}
                  custom={i}
                  initial="hidden"
                  animate="visible"
                  variants={cardVariants}
                  className="group bg-brand-gray-900 border border-brand-gray-800 rounded-lg overflow-hidden hover:border-brand-silver/50 transition-all duration-300"
                >
                  {/* Image Placeholder */}
                  {print.image_url ? (
                    <div className="w-full h-64 overflow-hidden">
                      <img
                        src={print.image_url}
                        alt={print.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  ) : (
                    <div className="w-full h-64 bg-brand-gray-800 flex flex-col items-center justify-center gap-3 group-hover:bg-brand-gray-700 transition-colors duration-300">
                      <Frame size={40} className="text-gray-600" />
                      <span className="text-xs text-gray-600 uppercase tracking-wider">
                        Print Preview
                      </span>
                    </div>
                  )}

                  {/* Details */}
                  <div className="p-6">
                    <h2 className="text-lg font-serif font-light text-white mb-1 group-hover:text-brand-silver transition-colors">
                      {print.title}
                    </h2>
                    <p className="text-sm text-gray-500 mb-3">
                      {print.series} &middot; {print.year}
                    </p>

                    {/* Stock Badge */}
                    {print.quantity_limited !== null && !soldOut && (
                      <span className="inline-block px-2.5 py-0.5 text-xs rounded-full bg-brand-silver/10 text-brand-silver border border-brand-silver/20 mb-3">
                        Only {remaining} left
                      </span>
                    )}
                    {soldOut && (
                      <span className="inline-block px-2.5 py-0.5 text-xs rounded-full bg-red-900/30 text-red-400 border border-red-800/30 mb-3">
                        Sold Out
                      </span>
                    )}

                    {/* Price */}
                    <p className="text-xl font-light text-white mb-4">
                      ${(print.price / 100).toFixed(2)}
                    </p>

                    {/* Add to Cart */}
                    <button
                      onClick={() => addToCart(print)}
                      disabled={soldOut}
                      className={`w-full py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                        soldOut
                          ? "bg-brand-gray-800 text-gray-600 cursor-not-allowed"
                          : inCart
                          ? "bg-brand-silver/20 text-brand-silver border border-brand-silver/30 hover:bg-brand-silver/30"
                          : "bg-brand-silver text-black hover:bg-brand-silver-light"
                      }`}
                    >
                      {soldOut
                        ? "Sold Out"
                        : inCart
                        ? `In Cart (${inCart.quantity})`
                        : "Add to Cart"}
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="text-center py-20"
          >
            <h2 className="text-2xl font-serif font-light text-white mb-3">
              No prints available
            </h2>
            <p className="text-gray-500 max-w-md mx-auto">
              Limited edition prints will be available here soon. Each piece is
              archival quality and signed by the artist.
            </p>
          </motion.div>
        )}
      </div>

      {/* Cart Overlay */}
      <AnimatePresence>
        {cartOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/60 z-40"
              onClick={() => setCartOpen(false)}
            />

            {/* Cart Drawer */}
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 300 }}
              className="fixed top-0 right-0 h-full w-full max-w-md bg-brand-gray-900 border-l border-brand-gray-800 z-50 flex flex-col"
            >
              {/* Cart Header */}
              <div className="flex items-center justify-between px-6 py-5 border-b border-brand-gray-800">
                <h2 className="text-lg font-serif font-light text-white">
                  Your Cart
                </h2>
                <button
                  onClick={() => setCartOpen(false)}
                  className="p-1 text-gray-400 hover:text-white transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Cart Items */}
              <div className="flex-1 overflow-y-auto px-6 py-4">
                {cart.length === 0 ? (
                  <div className="text-center py-16">
                    <ShoppingCart
                      size={32}
                      className="mx-auto text-gray-600 mb-4"
                    />
                    <p className="text-gray-500 text-sm">Your cart is empty</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cart.map((item) => (
                      <div
                        key={item.print.id}
                        className="flex gap-4 p-4 bg-brand-gray-800/50 rounded-lg border border-brand-gray-800"
                      >
                        {/* Thumbnail */}
                        {item.print.image_url ? (
                          <img
                            src={item.print.image_url}
                            alt={item.print.title}
                            className="w-16 h-16 object-cover rounded"
                          />
                        ) : (
                          <div className="w-16 h-16 bg-brand-gray-700 rounded flex items-center justify-center">
                            <Frame size={16} className="text-gray-500" />
                          </div>
                        )}

                        {/* Info */}
                        <div className="flex-1 min-w-0">
                          <h3 className="text-sm font-serif text-white truncate">
                            {item.print.title}
                          </h3>
                          <p className="text-xs text-gray-500 mt-0.5">
                            ${(item.print.price / 100).toFixed(2)} each
                          </p>

                          {/* Quantity Controls */}
                          <div className="flex items-center gap-3 mt-2">
                            <button
                              onClick={() =>
                                updateQuantity(item.print.id, -1)
                              }
                              className="w-6 h-6 rounded border border-brand-gray-700 flex items-center justify-center text-gray-400 hover:border-brand-silver hover:text-white transition"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="text-sm text-white w-4 text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() =>
                                updateQuantity(item.print.id, 1)
                              }
                              className="w-6 h-6 rounded border border-brand-gray-700 flex items-center justify-center text-gray-400 hover:border-brand-silver hover:text-white transition"
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                        </div>

                        {/* Remove & Subtotal */}
                        <div className="flex flex-col items-end justify-between">
                          <button
                            onClick={() => removeFromCart(item.print.id)}
                            className="text-gray-600 hover:text-red-400 transition-colors"
                          >
                            <X size={14} />
                          </button>
                          <span className="text-sm text-white">
                            $
                            {(
                              (item.print.price * item.quantity) /
                              100
                            ).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Cart Footer */}
              {cart.length > 0 && (
                <div className="border-t border-brand-gray-800 px-6 py-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-400">Total</span>
                    <span className="text-xl font-light text-white">
                      ${(cartTotal / 100).toFixed(2)}
                    </span>
                  </div>
                  <button className="w-full py-3 bg-brand-silver text-black font-medium rounded-lg hover:bg-brand-silver-light transition-colors">
                    Checkout
                  </button>
                </div>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
