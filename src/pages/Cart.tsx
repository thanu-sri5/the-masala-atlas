import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useCart } from '../context/CartContext';
import { SectionHeading } from '../components/SectionHeading';
import { SmartImage } from '../components/SmartImage';

export function Cart() {
  const { items, totalQuantity, subtotal, updateQuantity, removeFromCart, clearCart } = useCart();
  const [demoConfirmed, setDemoConfirmed] = useState(false);
    const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState('');
  const [couponError, setCouponError] = useState('');

  useEffect(() => {
    document.title = 'Shopping Bag — THE MASALA ATLAS';
  }, []);

const demoShipping = subtotal >= 500 || subtotal === 0 ? 0 : 49;

const discountAmount =
  appliedCoupon === 'MASALA10'
    ? Number((subtotal * 0.10).toFixed(2))
    : 0;

const discountedSubtotal = subtotal - discountAmount;
const demoTotal = discountedSubtotal + demoShipping;
  const handleApplyCoupon = () => {
  const code = couponInput.trim().toUpperCase();

  if (code === 'MASALA10') {
    setAppliedCoupon(code);
    setCouponError('');
  } else {
    setAppliedCoupon('');
    setCouponError('Invalid coupon code. Please try MASALA10.');
  }
};

const handleRemoveCoupon = () => {
  setAppliedCoupon('');
  setCouponInput('');
  setCouponError('');
};

  const handleDemoOrderPreview = () => {
    setDemoConfirmed(true);
    clearCart();
  };

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="pb-8 border-b border-[#193B2B]/12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <SectionHeading
            kicker="Saved Locally in Your Browser"
            title="Your Shopping Bag"
            subtitle="Review your selected THE MASALA ATLAS demonstration spice pouches. No real payment or checkout is processed."
          />
          {items.length > 0 && (
            <p className="text-sm text-[#5E7059] tabular-nums">
              {totalQuantity} {totalQuantity === 1 ? 'item' : 'items'} in bag
            </p>
          )}
        </div>

        {demoConfirmed ? (
          <div className="mt-12 max-w-xl mx-auto bg-white rounded-2xl border border-[#193B2B]/12 p-8 sm:p-10 text-center shadow-sm">
            <CheckCircle2 className="w-10 h-10 text-[#193B2B] mx-auto" />
            <h2 className="mt-4 font-serif-display text-2xl font-semibold text-[#193B2B]">
              Demonstration Order Summary Cleared
            </h2>
            <p className="mt-2 text-sm text-[#25251F]/80 leading-relaxed">
              This is a frontend-only e-commerce assessment. No real payment was charged and no order was transmitted. Your local bag has been reset for fresh testing.
            </p>
            <Link
              to="/shop"
              className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#193B2B] text-[#F7F1E5] text-sm font-medium hover:bg-[#132C20] transition-colors"
            >
              <span>Continue Exploring Masalas</span>
            </Link>
          </div>
        ) : items.length === 0 ? (
          <div className="mt-14 max-w-xl mx-auto bg-white rounded-2xl border border-[#193B2B]/12 p-10 text-center shadow-sm">
            <div className="w-14 h-14 rounded-full bg-[#F7F1E5] text-[#193B2B] flex items-center justify-center mx-auto">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <h2 className="mt-5 font-serif-display text-2xl font-semibold text-[#193B2B]">
              Your Spice Bag is Empty
            </h2>
            <p className="mt-2 text-sm text-[#25251F]/75 leading-relaxed">
              Explore our eight photorealistic Indian biryani, curry, and regional masala pouches in 100g and 200g sizes.
            </p>
            <Link
              to="/shop"
              className="mt-7 inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#193B2B] text-[#F7F1E5] text-sm font-medium hover:bg-[#132C20] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Continue Shopping</span>
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Cart Items List */}
            <div className="lg:col-span-8 space-y-4">
              {items.map((item) => {
                const matchedProduct = PRODUCTS.find((p) => p.id === item.productId || p.slug === item.slug);
                const imageSrc =
                  item.image || matchedProduct?.image || '/src/assets/images/chicken_biryani_pouch_1796630378061.jpg';
                return (
                  <div
                    key={item.key}
                    className="bg-white rounded-xl border border-[#193B2B]/12 p-4 sm:p-5 flex flex-col sm:flex-row gap-4 sm:items-center justify-between shadow-sm"
                  >
                    <div className="flex items-center gap-4">
                      <Link
                        to={`/product/${item.slug}`}
                        className="w-24 h-20 rounded-lg overflow-hidden bg-[#ECE2CF] shrink-0 block"
                      >
                        <SmartImage
                          src={imageSrc}
                          alt={item.name}
                          className="w-full h-full"
                          label={item.name}
                        />
                      </Link>

                      <div>
                        <p className="text-xs text-[#9D352A] font-semibold">
                          {item.packSize} Demo Pouch
                        </p>
                        <Link
                          to={`/product/${item.slug}`}
                          className="font-serif-display text-lg font-semibold text-[#193B2B] hover:text-[#9D352A] transition-colors"
                        >
                          {item.name}
                        </Link>
                        <p className="mt-1 text-sm text-[#25251F]/75 tabular-nums">
                          Unit Price: ₹{item.unitPrice}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-5 pt-3 sm:pt-0 border-t sm:border-t-0 border-[#193B2B]/10">
                      <div className="inline-flex items-center border border-[#193B2B]/20 rounded-lg bg-[#F7F1E5]/70 px-1.5 h-10">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity - 1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="w-8 h-8 inline-flex items-center justify-center rounded text-[#193B2B] hover:bg-[#E8DEC9] transition-colors cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center text-sm font-semibold tabular-nums text-[#193B2B]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity + 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="w-8 h-8 inline-flex items-center justify-center rounded text-[#193B2B] hover:bg-[#E8DEC9] transition-colors cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-right min-w-[76px]">
                        <p className="text-base font-bold text-[#193B2B] tabular-nums">
                          ₹{item.unitPrice * item.quantity}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(item.key)}
                        aria-label={`Remove ${item.name} from bag`}
                        className="p-2 rounded-lg text-[#9D352A]/80 hover:text-[#9D352A] hover:bg-[#F7F1E5] transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#193B2B] hover:text-[#9D352A] transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Continue Shopping</span>
                </Link>
                <button
                  type="button"
                  onClick={clearCart}
                  className="text-xs font-medium text-[#9D352A] hover:underline cursor-pointer"
                >
                  Clear All Items
                </button>
              </div>
            </div>

            {/* Order Summary */}
            <aside className="lg:col-span-4 bg-white rounded-2xl border border-[#193B2B]/12 p-6 sm:p-7 shadow-sm lg:sticky lg:top-24">
              <h2 className="font-serif-display text-2xl font-semibold text-[#193B2B]">
                Bag Summary
              </h2>
              <div className="mt-5">
  <label className="block text-sm font-medium text-[#193B2B] mb-2">
    Have a Coupon Code?
  </label>

  <div className="flex gap-2">
    <input
      type="text"
      value={couponInput}
      onChange={(e) => {
        setCouponInput(e.target.value);
        setCouponError('');
      }}
      placeholder="Enter MASALA10"
      className="min-w-0 flex-1 border border-[#193B2B]/20 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#193B2B]"
    />

    <button
      type="button"
      onClick={handleApplyCoupon}
      className="px-4 py-2 rounded-lg bg-[#193B2B] text-white text-sm font-medium hover:bg-[#132C20]"
    >
      Apply
    </button>
  </div>

  {couponError && (
    <p className="mt-2 text-xs text-red-600">{couponError}</p>
  )}

  {appliedCoupon && (
    <div className="mt-2 flex items-center justify-between text-sm">
      <span className="text-green-700 font-medium">
        MASALA10 applied successfully!
      </span>
      <button
        type="button"
        onClick={handleRemoveCoupon}
        className="text-[#9D352A] underline"
      >
        Remove
      </button>
    </div>
  )}
</div>

              <dl className="mt-6 space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <dt className="text-[#25251F]/75">Total Quantity</dt>
                  <dd className="font-medium text-[#193B2B] tabular-nums">{totalQuantity}</dd>
                </div>
                {appliedCoupon && (
  <div className="flex items-center justify-between">
    <dt className="text-green-700">
      Coupon Discount (10%)
    </dt>
    <dd className="font-semibold text-green-700 tabular-nums">
      -₹{discountAmount}
    </dd>
  </div>
)}
                <div className="flex items-center justify-between">
                  <dt className="text-[#25251F]/75">Subtotal (Demo)</dt>
                  <dd className="font-medium text-[#193B2B] tabular-nums">₹{subtotal}</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-[#25251F]/75">Estimated Shipping (Demo)</dt>
                  <dd className="font-medium text-[#193B2B] tabular-nums">
                    {demoShipping === 0 ? 'Complimentary' : `₹${demoShipping}`}
                  </dd>
                </div>
                <div className="pt-4 border-t border-[#193B2B]/12 flex items-baseline justify-between">
                  <dt className="font-semibold text-[#193B2B]">Estimated Total</dt>
                  <dd className="text-xl font-bold text-[#193B2B] tabular-nums">
                    ₹{demoTotal}
                  </dd>
                </div>
              </dl>

              <p className="mt-4 text-xs text-[#5E7059] leading-relaxed">
                Free demonstration shipping applied automatically on bag totals of ₹500 or above.
              </p>

              <button
                type="button"
                onClick={handleDemoOrderPreview}
                className="mt-6 w-full py-3.5 px-5 rounded-lg bg-[#193B2B] text-[#F7F1E5] text-sm font-semibold hover:bg-[#132C20] transition-colors cursor-pointer"
              >
                Complete Demo Review (No Payment)
              </button>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
