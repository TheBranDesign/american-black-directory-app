import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, Plus, Minus, ShoppingBag, CheckCircle2 } from 'lucide-react';

export interface CartItem {
  id: number;
  name: string;
  price: number;
  image: string;
  qty: number;
}

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (id: number, delta: number) => void;
  onRemove: (id: number) => void;
  onClear: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClear,
}) => {
  const [checkedOut, setCheckedOut] = useState(false);
  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 backdrop-blur-sm sm:items-center sm:p-4"
        >
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[85vh] w-full max-w-md flex-col rounded-t-3xl border border-white/15 bg-[#11161F] p-5 sm:rounded-3xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-[#D4A017]" />
                <h2 className="font-display text-lg font-extrabold text-white">Your ABD Bag</h2>
              </div>
              <button
                onClick={onClose}
                className="rounded-full bg-white/10 p-2 text-slate-300"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto py-4">
              {checkedOut ? (
                <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-400" />
                  <h3 className="mt-2 font-display text-lg font-bold text-white">
                    Order Request Ready!
                  </h3>
                  <p className="mt-1 text-xs text-slate-300">
                    Complete your checkout securely on AmericanBlackDirectory.com or contact
                    314-488-1161 for wholesale orders.
                  </p>
                  <a
                    href="https://americanblackdirectory.com/cart/"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-block rounded-xl bg-[#D4A017] px-5 py-2.5 text-xs font-bold text-[#11161F]"
                  >
                    Proceed to Official Store
                  </a>
                </div>
              ) : items.length === 0 ? (
                <div className="py-10 text-center">
                  <ShoppingBag className="mx-auto h-10 w-10 text-slate-600" />
                  <p className="mt-2 font-display text-base font-bold text-white">
                    Your bag is empty
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Explore Dr. Fresh Foods, Digital Books, or Listing Plans.
                  </p>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#161C26] p-3"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-14 w-14 shrink-0 rounded-xl object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <h4 className="line-clamp-1 font-display text-sm font-bold text-white">
                        {item.name}
                      </h4>
                      <p className="text-xs font-semibold text-[#E8BA3C]">
                        ${(item.price * item.qty).toFixed(2)}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => onUpdateQty(item.id, -1)}
                        className="rounded-lg bg-white/10 p-1.5 text-white"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="w-5 text-center text-xs font-bold text-white">
                        {item.qty}
                      </span>
                      <button
                        onClick={() => onUpdateQty(item.id, 1)}
                        className="rounded-lg bg-white/10 p-1.5 text-white"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                      <button
                        onClick={() => onRemove(item.id)}
                        className="ml-1 rounded-lg bg-red-500/15 p-1.5 text-red-400"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && !checkedOut && (
              <div className="space-y-3 border-t border-white/10 pt-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-400">Subtotal</span>
                  <span className="font-display text-lg font-extrabold text-white">
                    ${subtotal.toFixed(2)}
                  </span>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={onClear}
                    className="rounded-xl border border-white/15 px-4 py-3 text-xs font-bold text-slate-300"
                  >
                    Clear
                  </button>
                  <button
                    onClick={() => setCheckedOut(true)}
                    className="flex-1 rounded-xl bg-[#D4A017] py-3 font-label text-xs font-bold uppercase tracking-wide text-[#11161F]"
                  >
                    Checkout • ${subtotal.toFixed(2)}
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
