import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Heart, ShoppingBag, Sparkles } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { useMotionPreferences } from '../hooks/useMotionPreferences';
import { SmartImage } from './SmartImage';

interface ProductCardProps {
  product: Product;
  onExploreIngredients?: (product: Product) => void;
}

export function ProductCard({ product, onExploreIngredients }: ProductCardProps) {
  const { addToCart, isWishlisted, toggleWishlist } = useCart();
  const { enablePointerEffects } = useMotionPreferences();
  const cardRef = useRef<HTMLElement | null>(null);
  const [tiltStyle, setTiltStyle] = useState<React.CSSProperties>({});
  const [justAdded, setJustAdded] = useState(false);

  const saved = isWishlisted(product.id);
  const discount = product.discountPercentage ?? 0;

const discountedPrice =
  product.price * (1 - discount / 100);

const hasDiscount = discount > 0 && discount <= 100;

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!enablePointerEffects || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * 7;
    const rotateX = (0.5 - y) * 7;
    setTiltStyle({
      transform: `perspective(950px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(
        2
      )}deg) translateY(-5px)`,
      transition: 'transform 120ms cubic-bezier(0.16, 1, 0.3, 1)',
    });
  };

  const handlePointerLeave = () => {
    if (!enablePointerEffects) return;
    setTiltStyle({
      transform: 'perspective(950px) rotateX(0deg) rotateY(0deg) translateY(0px)',
      transition: 'transform 350ms cubic-bezier(0.16, 1, 0.3, 1)',
    });
  };

  const handleAdd = () => {
    addToCart(product, product.defaultPackSize, 1);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={tiltStyle}
      className="group flex flex-col bg-white rounded-xl border border-[#193B2B]/12 overflow-hidden shadow-[0_6px_24px_-10px_rgba(25,59,43,0.1)] hover:shadow-[0_20px_42px_-14px_rgba(25,59,43,0.22)] transition-shadow duration-300 will-change-transform"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#ECE2CF]">
        <Link to={`/product/${product.slug}`} className="block w-full h-full">
          <SmartImage
            src={product.image}
            alt={`${product.name} — THE MASALA ATLAS`}
            className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-108"
            label={product.name}
          />
        </Link>

        {/* Wishlist Toggle Button */}
        <button
          type="button"
          onClick={() => toggleWishlist(product)}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          aria-pressed={saved}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full inline-flex items-center justify-center shadow-sm border transition-all cursor-pointer ${
            saved
              ? 'bg-[#9D352A] text-white border-[#9D352A]'
              : 'bg-white/90 text-[#25251F] border-[#193B2B]/15 hover:bg-white hover:text-[#9D352A]'
          }`}
        >
          <Heart className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
        </button>

        {/* Quick Animated Ingredient Trigger */}
        {onExploreIngredients && (
          <button
            type="button"
            onClick={() => onExploreIngredients(product)}
            className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#193B2B]/90 hover:bg-[#193B2B] text-[#F7F1E5] text-[11px] font-medium backdrop-blur-sm border border-[#C49A45]/45 shadow-sm transition-all opacity-95 group-hover:opacity-100 cursor-pointer"
          >
            <Sparkles className="w-3 h-3 text-[#C49A45]" />
            <span>Explore Ingredients</span>
          </button>
        )}
      </div>

      <div className="flex flex-col flex-1 p-5">
        <p className="text-[11px] font-semibold tracking-[0.08em] uppercase text-[#5E7059] truncate">
          {product.category} · 100g &amp; 200g
        </p>

        <Link to={`/product/${product.slug}`} className="mt-1.5 block">
          <h3 className="font-serif-display text-xl font-semibold text-[#25251F] group-hover:text-[#193B2B] transition-colors leading-snug">
            {product.name}
          </h3>
        </Link>

        <p className="mt-2 text-sm text-[#25251F]/75 leading-relaxed line-clamp-2 flex-1">
          {product.shortDescription}
        </p>

        <div className="mt-4 pt-3.5 border-t border-[#193B2B]/10 flex items-baseline justify-between gap-3">
          <div>
  {hasDiscount ? (
    <>
      <span className="text-lg font-bold text-[#193B2B] tabular-nums">
        ₹{discountedPrice.toFixed(2)}
      </span>

      <span className="ml-1.5 text-xs text-gray-500 line-through">
        ₹{product.price}
      </span>

      <span className="block text-xs font-semibold text-green-700">
        {discount}% OFF
      </span>
    </>
  ) : (
    <span className="text-lg font-bold text-[#193B2B] tabular-nums">
      ₹{product.price}
    </span>
  )}

  <span className="ml-1.5 text-xs text-[#5E7059]">Demo · 100g</span>
</div>
          <span className="text-xs font-medium text-[#9D352A] whitespace-nowrap">
            {product.heatLevel} Heat
          </span>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <Link
            to={`/product/${product.slug}`}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg border border-[#193B2B]/20 text-xs font-medium text-[#193B2B] hover:bg-[#F7F1E5] transition-colors whitespace-nowrap"
          >
            <span>View Details</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>

          <button
            type="button"
            onClick={handleAdd}
            className={`inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg text-xs font-medium transition-all duration-200 whitespace-nowrap cursor-pointer ${
              justAdded
                ? 'bg-[#C49A45] text-[#193B2B]'
                : 'bg-[#193B2B] text-[#F7F1E5] hover:bg-[#132C20] active:scale-[0.98]'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Added</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Add to Cart</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
