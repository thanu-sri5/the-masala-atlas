import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { useMotionPreferences } from '../hooks/useMotionPreferences';
import { SmartImage } from './SmartImage';

interface HeroSlide {
  id: string;
  kicker: string;
  headline: string;
  subtitle: string;
  ctaLabel: string;
  ctaTo: string;
  secondaryLabel: string;
  secondaryTo: string;
  bgImage: string;
  pouchImage: string;
  pouchName: string;
  pouchSubtitle: string;
  pouchPrice: number;
  pouchDiscount?: number;
  pouchSlug: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    kicker: 'THE MASALA ATLAS · Discover India, One Spice at a Time',
    headline: 'Discover the Magic of Indian Spices.',
    subtitle:
      'Photorealistic, resealable matte spice pouches crafted around India’s cherished biryani and regional curry traditions.',
    ctaLabel: 'Shop All 8 Masalas',
    ctaTo: '/shop',
    secondaryLabel: 'Explore India',
    secondaryTo: '/explore-india',
    bgImage: '/src/assets/images/hero_masala_spices_1796627081291.jpg',
    pouchImage: '/src/assets/images/chicken_biryani_pouch_1796630378061.jpg',
    pouchName: 'Chicken Biryani Masala',
    pouchSubtitle: '100g & 200g Resealable Pouch',
   pouchPrice: 165,
pouchDiscount: 10,
pouchSlug: 'chicken-biryani-masala',
  },
  {
    id: 'slide-2',
    kicker: 'Royal Dum & Deccan Collection',
    headline: 'Authentic Biryani, Extraordinary Flavour.',
    subtitle:
      'From Chicken and Mutton Biryani Masalas to herbaceous Karnataka Donne and rustic Naati Style blends.',
    ctaLabel: 'Shop Biryani Collection',
    ctaTo: '/shop?category=Biryani%20Masalas',
    secondaryLabel: 'View Biryani Recipes',
    secondaryTo: '/recipes#hyderabadi-chicken-biryani',
    bgImage: '/src/assets/images/chicken_biryani_masala_1796627081919.jpg',
    pouchImage: '/src/assets/images/mutton_biryani_pouch_1796630378567.jpg',
    pouchName: 'Mutton Biryani Masala',
    pouchSubtitle: 'Slow-Braised Whole Spice Blend',
    pouchPrice: 185,
    pouchSlug: 'mutton-biryani-masala',
  },
  {
    id: 'slide-3',
    kicker: 'Karnataka, Andhra, Tamil Coast & Maharashtra',
    headline: "Explore India's Regional Spice Collection.",
    subtitle:
      'Every blend highlights regional kitchen character—cracked black pepper, Guntur red chillies, fenugreek, and green cardamom.',
    ctaLabel: 'Explore Regional Flavours',
    ctaTo: '/explore-india',
    secondaryLabel: 'View Andhra Masala',
    secondaryTo: '/product/andhra-style-masala',
    bgImage: '/src/assets/images/donne_biryani_masala_1796627082874.jpg',
    pouchImage: '/src/assets/images/donne_biryani_pouch_1796630379326.jpg',
    pouchName: 'Donne Biryani Masala',
    pouchSubtitle: 'Herbaceous Karnataka Blend',
    pouchPrice: 175,
    pouchSlug: 'donne-biryani-masala',
  },
  {
    id: 'slide-4',
    kicker: 'Coastal Tamarind & Everyday Kitchen Craft',
    headline: 'Bring Traditional Flavours to Your Kitchen.',
    subtitle:
      'Balanced Fish Masala, homestyle Chicken Masala, and dark-roasted Mutton Masala for vibrant family meals.',
    ctaLabel: 'Browse Curry Masalas',
    ctaTo: '/shop?category=Coastal%20%26%20Curry%20Masalas',
    secondaryLabel: 'Fish Curry Recipe',
    secondaryTo: '/recipes#coastal-fish-curry',
    bgImage: '/src/assets/images/coastal_fish_masala_1796627084384.jpg',
    pouchImage: '/src/assets/images/fish_masala_pouch.jpg',
    pouchName: 'Fish Masala',
    pouchSubtitle: 'Coastal Tamarind & Fenugreek Blend',
    pouchPrice: 155,
    pouchSlug: 'fish-masala',
  },
  {
    id: 'slide-5',
    kicker: 'Interactive Ingredient Storytelling',
    headline: 'The Art of Authentic Indian Cooking.',
    subtitle:
      'Click any masala product to unlock animated spice ingredient exploration and paired step-by-step recipes.',
    ctaLabel: 'Explore Andhra Style Masala',
    ctaTo: '/product/andhra-style-masala',
    secondaryLabel: 'Read Brand Story',
    secondaryTo: '/about',
    bgImage: '/src/assets/images/andhra_spiced_curry_1796627083486.jpg',
    pouchImage: '/src/assets/images/andhra_masala_pouch_1796630380193.jpg',
    pouchName: 'Andhra Style Masala',
    pouchSubtitle: 'Bold Sun-Dried Red Chilli Blend',
    pouchPrice: 169,
    pouchSlug: 'andhra-style-masala',
  },
];

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? '8%' : '-8%',
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? '-8%' : '8%',
    opacity: 0,
  }),
};

export function HeroCarousel() {
  const { prefersReducedMotion } = useMotionPreferences();
  const [[currentIndex, direction], setSlide] = useState<[number, number]>([0, 1]);
  const [isPaused, setIsPaused] = useState(false);

  const paginate = (nextDirection: number) => {
    setSlide(([prev]) => [
      (prev + nextDirection + HERO_SLIDES.length) % HERO_SLIDES.length,
      nextDirection,
    ]);
  };

  const goToSlide = (targetIndex: number) => {
    setSlide(([prev]) => [targetIndex, targetIndex >= prev ? 1 : -1]);
  };

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;
    const interval = window.setInterval(() => {
      paginate(1);
    }, 4500);
    return () => window.clearInterval(interval);
  }, [isPaused, prefersReducedMotion]);

  const activeSlide = HERO_SLIDES[currentIndex];
const discount = activeSlide.pouchDiscount ?? 0;
const hasDiscount = discount > 0 && discount <= 100;

const discountedPrice = Number(
  (activeSlide.pouchPrice * (1 - discount / 100)).toFixed(2)
);
  return (
    <section
      aria-roledescription="carousel"
      aria-label="Promotional Indian spice banners"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      className="relative w-full overflow-hidden bg-[#193B2B] text-[#F7F1E5] border-b border-[#C49A45]/25"
    >
      {/* Background Photography Layer with Smooth Crossfade & Slide */}
      <div className="relative min-h-[520px] sm:min-h-[560px] lg:min-h-[590px] flex items-center">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={activeSlide.id}
            custom={direction}
            variants={prefersReducedMotion ? undefined : slideVariants}
            initial={prefersReducedMotion ? false : 'enter'}
            animate="center"
            exit={prefersReducedMotion ? undefined : 'exit'}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <SmartImage
              src={activeSlide.bgImage}
              alt={activeSlide.headline}
              loading="eager"
              className="w-full h-full object-cover"
            />
            {/* Editorial Deep Forest Scrim for Crisp WCAG Text Legibility */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#193B2B]/95 via-[#193B2B]/82 to-[#25251F]/55"
            />
          </motion.div>
        </AnimatePresence>

        {/* Foreground Content Container */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-10 py-14 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Promotional Copy */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#C49A45]">
                    {activeSlide.kicker}
                  </p>

                  <h1 className="mt-3.5 font-serif-display text-3xl sm:text-5xl lg:text-[54px] font-semibold text-[#F7F1E5] leading-[1.08] tracking-tight [text-wrap:balance]">
                    {activeSlide.headline}
                  </h1>

                  <p className="mt-4 sm:mt-5 text-base sm:text-lg text-[#F7F1E5]/85 leading-relaxed max-w-xl">
                    {activeSlide.subtitle}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-3.5">
                    <Link
                      to={activeSlide.ctaTo}
                      className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#C49A45] text-[#193B2B] text-sm font-semibold hover:bg-[#d5ac56] transition-all duration-200 shadow-md whitespace-nowrap"
                    >
                      <span>{activeSlide.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>

                    <Link
                      to={activeSlide.secondaryTo}
                      className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg border border-[#F7F1E5]/35 bg-[#193B2B]/40 backdrop-blur-sm text-[#F7F1E5] text-sm font-medium hover:bg-[#F7F1E5]/15 transition-colors whitespace-nowrap"
                    >
                      <span>{activeSlide.secondaryLabel}</span>
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right Featured Retail Pouch Spotlight Card */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide.pouchSlug}
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94, x: 20 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.94, x: -20 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full max-w-sm"
                >
                  <Link
                    to={`/product/${activeSlide.pouchSlug}`}
                    className="group block rounded-2xl overflow-hidden bg-[#F7F1E5] text-[#25251F] border-2 border-[#C49A45]/60 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.65)] transition-transform duration-300 hover:-translate-y-1.5"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#ECE2CF]">
                      <SmartImage
                        src={activeSlide.pouchImage}
                        alt={activeSlide.pouchName}
                        loading="eager"
                        className="w-full h-full group-hover:scale-105 transition-transform duration-500"
                        label={activeSlide.pouchName}
                      />
                    </div>
                    <div className="p-4 sm:p-5 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#9D352A]">
                          Featured Packet
                        </p>
                        <h2 className="font-serif-display text-lg font-semibold text-[#193B2B] truncate">
                          {activeSlide.pouchName}
                        </h2>
                        <p className="text-xs text-[#25251F]/70 mt-0.5">
                          {activeSlide.pouchSubtitle}
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                       {hasDiscount ? (
  <>
    <p className="text-lg font-bold text-[#193B2B] tabular-nums">
      ₹{discountedPrice.toFixed(2)}
    </p>
    <p className="text-xs text-gray-500 line-through">
      ₹{activeSlide.pouchPrice}
    </p>
    <p className="text-xs font-semibold text-green-700">
      {discount}% OFF
    </p>
  </>
) : (
  <p className="text-lg font-bold text-[#193B2B] tabular-nums">
    ₹{activeSlide.pouchPrice}
  </p>
)}
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#C49A45] group-hover:text-[#193B2B]">
                          View <ArrowRight className="w-3 h-3" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Left & Right Flipkart-style Arrow Controls */}
        <button
          type="button"
          onClick={() => {
            paginate(-1);
            setIsPaused(true);
          }}
          aria-label="Previous promotional banner"
          className="hidden sm:inline-flex items-center justify-center w-11 h-16 rounded-r-xl bg-[#25251F]/55 hover:bg-[#193B2B]/90 text-[#F7F1E5] border border-l-0 border-[#C49A45]/30 backdrop-blur-sm absolute left-0 top-1/2 -translate-y-1/2 z-20 transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <button
          type="button"
          onClick={() => {
            paginate(1);
            setIsPaused(true);
          }}
          aria-label="Next promotional banner"
          className="hidden sm:inline-flex items-center justify-center w-11 h-16 rounded-l-xl bg-[#25251F]/55 hover:bg-[#193B2B]/90 text-[#F7F1E5] border border-r-0 border-[#C49A45]/30 backdrop-blur-sm absolute right-0 top-1/2 -translate-y-1/2 z-20 transition-colors cursor-pointer"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Bottom Pagination Dots + Autoplay Indicator Bar */}
      <div className="relative z-20 bg-[#132C20] border-t border-[#C49A45]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2" role="tablist" aria-label="Banner slides">
            {HERO_SLIDES.map((slide, idx) => {
              const active = idx === currentIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Show banner ${idx + 1}: ${slide.headline}`}
                  onClick={() => {
                    goToSlide(idx);
                    setIsPaused(true);
                  }}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    active
                      ? 'w-8 bg-[#C49A45]'
                      : 'w-2.5 bg-[#F7F1E5]/30 hover:bg-[#F7F1E5]/60'
                  }`}
                />
              );
            })}
          </div>

          <div className="flex items-center gap-3 text-xs text-[#F7F1E5]/80">
            <span className="hidden sm:inline tabular-nums">
              {currentIndex + 1} / {HERO_SLIDES.length}
            </span>
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? 'Resume banner rotation' : 'Pause banner rotation'}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-[#F7F1E5]/20 hover:border-[#C49A45] text-[#F7F1E5] transition-colors cursor-pointer"
            >
              {isPaused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
              <span>{isPaused ? 'Play' : 'Auto'}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
