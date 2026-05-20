import HeroCarousel from '@/components/HeroCarousel';
import ProductCarouselSection from '@/components/ProductCarouselSection';
import BrandsThatLead from '@/components/BrandsThatLead';
import VisibleChange from '@/components/VisibleChange';
import { getHeroSlides, getHomepageSections, getBrands } from '@/lib/supabase/queries';
import type { SectionProductCard } from '@/lib/supabase/queries';
import type { SectionProduct } from '@/data/homeSections';

/** Map Supabase section products → the SectionProduct shape ProductCarouselSection expects */
function toSectionProduct(p: SectionProductCard): SectionProduct {
  const badges = p.badges as { badge: string; label: string | null; color: string | null }[] | null;
  const primaryBadge = badges?.find((b) => b.label) || badges?.[0];
  return {
    id: typeof p.id === 'string' ? parseInt(p.id.replace(/-/g, '').slice(0, 8), 16) : 0,
    slug: (p.slug as string) || '',
    image: (p.primary_image_url as string) || 'https://images.unsplash.com/photo-1526947425960-945c6e72858f?w=400&q=80',
    title: (p.name as string) || '',
    description: (p.short_description as string) || '',
    price: Number(p.base_price) || 0,
    originalPrice: p.compare_at_price ? Number(p.compare_at_price) : undefined,
    discountPercent: p.discount_percent ? Number(p.discount_percent) : undefined,
    couponPrice: p.coupon_price ? Number(p.coupon_price) : undefined,
    couponCode: (p.coupon_code as string) || undefined,
    rating: Number(p.rating_avg) || 0,
    reviewCount: formatReviewCount(Number(p.review_count) || 0),
    badge: primaryBadge?.label || undefined,
    badgeColor: primaryBadge?.color || undefined,
    extraBadge: (p.custom_badge_text as string) || undefined,
  };
}

function formatReviewCount(count: number): string {
  if (count >= 1000) return `${(count / 1000).toFixed(1)}K`;
  return String(count);
}

export default async function HomePage() {
  // Fetch all data server-side in parallel
  const [slides, sections, brands] = await Promise.all([
    getHeroSlides(),
    getHomepageSections(),
    getBrands(),
  ]);

  // Map hero slides
  const heroSlides = slides.map((s) => ({
    image: s.image_url,
    alt: s.image_alt || s.title,
    background: s.background_color || '#f0efed',
  }));

  // Extract sections by type
  const bestSellers = sections.find((s) => s.section_type === 'best_sellers');
  const newLaunches = sections.find((s) => s.section_type === 'new_launches');
  const powerDuos = sections.find((s) => s.section_type === 'power_care_duos');

  const bestSellerProducts = bestSellers?.products.map(toSectionProduct) || [];
  const newLaunchProducts = newLaunches?.products.map(toSectionProduct) || [];
  const powerCareDuoProducts = powerDuos?.products.map(toSectionProduct) || [];

  // Map brands for BrandsThatLead
  const brandCards = brands.map((b, i) => ({
    id: i + 1,
    name: b.name,
    tagline: b.tagline || '',
    image: b.logo_url || `https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&q=80`,
    background: getBrandGradient(b.slug),
  }));

  return (
    <>
      {/* ===== HERO CAROUSEL ===== */}
      <HeroCarousel slides={heroSlides} />

      {/* ===== BEST SELLERS ===== */}
      <ProductCarouselSection
        title={bestSellers?.title || 'Best Sellers Across Brands'}
        subtitle={bestSellers?.subtitle || 'The most-loved essentials, all in one place'}
        products={bestSellerProducts}
        viewAllHref="/shop?category=best-sellers"
      />

      {/* ===== POWER CARE DUOS ===== */}
      <ProductCarouselSection
        title={powerDuos?.title || 'Power Care Duos'}
        subtitle={powerDuos?.subtitle || 'Essentials that work from root to glow'}
        products={powerCareDuoProducts}
        viewAllHref="/shop?category=power-care-duos"
      />

      {/* ===== BRANDS THAT LEAD ===== */}
      <BrandsThatLead brands={brandCards} />

      {/* ===== NEW LAUNCHES ===== */}
      <ProductCarouselSection
        title={newLaunches?.title || 'New Launches'}
        subtitle={newLaunches?.subtitle || 'New formulas to love every day'}
        products={newLaunchProducts}
        viewAllHref="/shop?category=new-launches"
      />

      {/* ===== VISIBLE CHANGE / REAL STORIES ===== */}
      <VisibleChange />
    </>
  );
}

/** Returns a gradient string per brand slug */
function getBrandGradient(slug: string): string {
  const gradients: Record<string, string> = {
    'bare-anatomy': 'linear-gradient(135deg, #b8e0d2 0%, #d4edda 50%, #c9e4dc 100%)',
    'chemist-at-play': 'linear-gradient(135deg, #e8b4f8 0%, #d9a3f0 50%, #c98de8 100%)',
    'sun-scoop': 'linear-gradient(135deg, #f5e642 0%, #f0d800 50%, #e6cc00 100%)',
  };
  return gradients[slug] || 'linear-gradient(135deg, #c4a882 0%, #b89b72 50%, #a88d65 100%)';
}
