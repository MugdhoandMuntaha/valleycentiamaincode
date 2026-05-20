import { createClient } from './client';

// ============================================================================
// TYPES
// ============================================================================

export interface HeroSlide {
    id: string;
    title: string;
    subtitle: string | null;
    cta_text: string | null;
    cta_link: string | null;
    image_url: string;
    image_alt: string | null;
    background_color: string | null;
    text_color: string | null;
}

export interface ProductCard {
    id: string;
    slug: string;
    name: string;
    subtitle: string | null;
    short_description: string | null;
    base_price: number;
    compare_at_price: number | null;
    discount_percent: number;
    rating_avg: number;
    review_count: number;
    in_stock: boolean;
    is_featured: boolean;
    concerns: string[] | null;
    tags: string[] | null;
    brand_name: string | null;
    brand_slug: string | null;
    category_name: string | null;
    category_slug: string | null;
    primary_image_url: string | null;
    badges: { badge: string; label: string | null; color: string | null }[] | null;
}

export interface Brand {
    id: string;
    name: string;
    slug: string;
    tagline: string | null;
    description: string | null;
    logo_url: string | null;
    accent_color: string | null;
}

export interface HomepageSection {
    id: string;
    section_type: string;
    title: string;
    subtitle: string | null;
    badge_text: string | null;
    cta_text: string | null;
    cta_link: string | null;
    products: SectionProductCard[];
}

export interface SectionProductCard extends ProductCard {
    custom_badge_text: string | null;
    custom_badge_color: string | null;
    section_sort_order: number;
    // Computed fields for frontend compatibility
    coupon_price: number | null;
    coupon_code: string | null;
}

export interface ProductDetail {
    id: string;
    slug: string;
    name: string;
    subtitle: string | null;
    short_description: string | null;
    description: string | null;
    how_to_use: string | null;
    ingredients: string | null;
    base_price: number;
    compare_at_price: number | null;
    discount_percent: number;
    rating_avg: number;
    review_count: number;
    in_stock: boolean;
    concerns: string[] | null;
    tags: string[] | null;
    brand_name: string | null;
    brand_slug: string | null;
    category_name: string | null;
    category_slug: string | null;
    images: { url: string; alt: string | null }[] | null;
    sizes: { id: string; label: string; ml: string | null; price: number; is_default: boolean }[] | null;
    key_benefits: { icon: string; title: string; desc: string }[] | null;
    highlights: string[] | null;
}

// ============================================================================
// CLIENT HELPERS
// ============================================================================

function getBrowserClient() {
    return createClient();
}

// ============================================================================
// HERO SLIDES
// ============================================================================

export async function getHeroSlides(): Promise<HeroSlide[]> {
    const supabase = getBrowserClient();
    const { data, error } = await supabase
        .from('hero_slides')
        .select('id, title, subtitle, cta_text, cta_link, image_url, image_alt, background_color, text_color')
        .eq('is_active', true)
        .order('sort_order', { ascending: true });

    if (error) {
        console.error('Error fetching hero slides:', error);
        return [];
    }
    return data || [];
}

// ============================================================================
// BRANDS
// ============================================================================

export async function getBrands(): Promise<Brand[]> {
    const supabase = getBrowserClient();
    const { data, error } = await supabase
        .from('brands')
        .select('id, name, slug, tagline, description, logo_url, accent_color')
        .eq('is_active', true)
        .order('sort_order', { ascending: true });

    if (error) {
        console.error('Error fetching brands:', error);
        return [];
    }
    return data || [];
}

// ============================================================================
// HOMEPAGE SECTIONS (with products)
// ============================================================================

export async function getHomepageSections(): Promise<HomepageSection[]> {
    const supabase = getBrowserClient();

    // 1. Get sections
    const { data: sections, error: secError } = await supabase
        .from('homepage_sections')
        .select('id, section_type, title, subtitle, badge_text, cta_text, cta_link')
        .eq('is_active', true)
        .order('sort_order', { ascending: true });

    if (secError || !sections) {
        console.error('Error fetching homepage sections:', secError);
        return [];
    }

    // 2. For each product section, get linked products
    const productSections = sections.filter(s =>
        ['best_sellers', 'new_launches', 'power_care_duos'].includes(s.section_type)
    );

    const result: HomepageSection[] = [];

    for (const section of sections) {
        if (!productSections.includes(section)) {
            result.push({ ...section, products: [] });
            continue;
        }

        // Get section-product links
        const { data: links } = await supabase
            .from('homepage_section_products')
            .select('product_id, sort_order, custom_badge_text, custom_badge_color')
            .eq('section_id', section.id)
            .order('sort_order', { ascending: true });

        if (!links || links.length === 0) {
            result.push({ ...section, products: [] });
            continue;
        }

        const productIds = links.map(l => l.product_id);

        // Get product cards via the view
        const { data: products } = await supabase
            .from('v_product_cards')
            .select('*')
            .in('id', productIds);

        // Get coupon info for these products
        const { data: coupons } = await supabase
            .from('product_coupons')
            .select('product_id, coupon_price, coupon_id')
            .in('product_id', productIds);

        // Get coupon codes
        let couponMap: Record<string, { price: number; code: string }> = {};
        if (coupons && coupons.length > 0) {
            const couponIds = [...new Set(coupons.map(c => c.coupon_id))];
            const { data: couponDetails } = await supabase
                .from('coupons')
                .select('id, code')
                .in('id', couponIds);

            const codeMap: Record<string, string> = {};
            couponDetails?.forEach(c => { codeMap[c.id] = c.code; });

            coupons.forEach(c => {
                if (!couponMap[c.product_id] || c.coupon_price < couponMap[c.product_id].price) {
                    couponMap[c.product_id] = { price: c.coupon_price, code: codeMap[c.coupon_id] || '' };
                }
            });
        }

        // Merge and sort
        const sectionProducts: SectionProductCard[] = (products || []).map(p => {
            const link = links.find(l => l.product_id === p.id);
            const coupon = couponMap[p.id];
            return {
                ...p,
                custom_badge_text: link?.custom_badge_text || null,
                custom_badge_color: link?.custom_badge_color || null,
                section_sort_order: link?.sort_order || 0,
                coupon_price: coupon?.price || null,
                coupon_code: coupon?.code || null,
            };
        }).sort((a, b) => a.section_sort_order - b.section_sort_order);

        result.push({ ...section, products: sectionProducts });
    }

    return result;
}

// ============================================================================
// PRODUCT CARDS (for shop page)
// ============================================================================

export interface ProductFilters {
    category?: string;
    brand?: string;
    concern?: string;
    type?: string;
    sort?: string;
    search?: string;
}

export async function getProductCards(filters?: ProductFilters): Promise<ProductCard[]> {
    const supabase = getBrowserClient();
    let query = supabase.from('v_product_cards').select('*');

    if (filters?.category) {
        query = query.eq('category_slug', filters.category);
    }
    if (filters?.brand) {
        query = query.eq('brand_slug', filters.brand);
    }
    if (filters?.concern) {
        query = query.contains('concerns', [filters.concern]);
    }
    if (filters?.type) {
        query = query.eq('category_slug', filters.type);
    }
    if (filters?.search) {
        query = query.ilike('name', `%${filters.search}%`);
    }

    // Sorting
    if (filters?.sort === 'price-low') {
        query = query.order('base_price', { ascending: true });
    } else if (filters?.sort === 'price-high') {
        query = query.order('base_price', { ascending: false });
    } else if (filters?.sort === 'top-rated') {
        query = query.order('rating_avg', { ascending: false });
    } else if (filters?.sort === 'newest') {
        query = query.order('created_at', { ascending: false });
    } else {
        query = query.order('is_featured', { ascending: false }).order('rating_avg', { ascending: false });
    }

    const { data, error } = await query;

    if (error) {
        console.error('Error fetching product cards:', error);
        return [];
    }
    return data || [];
}

// ============================================================================
// PRODUCT DETAIL (for PDP)
// ============================================================================

export async function getProductBySlug(slug: string): Promise<ProductDetail | null> {
    const supabase = getBrowserClient();
    const { data, error } = await supabase
        .from('v_product_detail')
        .select('*')
        .eq('slug', slug)
        .eq('is_active', true)
        .single();

    if (error || !data) {
        console.error('Error fetching product detail:', error);
        return null;
    }
    return data;
}

// ============================================================================
// RELATED PRODUCTS
// ============================================================================

export async function getRelatedProducts(slug: string, limit: number = 4): Promise<ProductCard[]> {
    const supabase = getBrowserClient();

    // First get the current product's category
    const { data: current } = await supabase
        .from('products')
        .select('id, category_id')
        .eq('slug', slug)
        .single();

    if (!current) return [];

    const { data, error } = await supabase
        .from('v_product_cards')
        .select('*')
        .eq('category_slug', current.category_id ? undefined : '')
        .neq('id', current.id)
        .limit(limit);

    if (error) {
        // Fallback: just get any products except current
        const { data: fallback } = await supabase
            .from('v_product_cards')
            .select('*')
            .neq('slug', slug)
            .order('rating_avg', { ascending: false })
            .limit(limit);
        return fallback || [];
    }
    return data || [];
}

// Simpler related products that just excludes current product
export async function getRelatedProductsSimple(currentSlug: string, limit: number = 4): Promise<ProductCard[]> {
    const supabase = getBrowserClient();
    const { data, error } = await supabase
        .from('v_product_cards')
        .select('*')
        .neq('slug', currentSlug)
        .order('rating_avg', { ascending: false })
        .limit(limit);

    if (error) {
        console.error('Error fetching related products:', error);
        return [];
    }
    return data || [];
}

// ============================================================================
// SEARCH PRODUCTS (for header)
// ============================================================================

export async function searchProducts(query: string): Promise<ProductCard[]> {
    if (!query.trim()) return [];
    const supabase = getBrowserClient();
    const { data, error } = await supabase
        .from('v_product_cards')
        .select('*')
        .or(`name.ilike.%${query}%,short_description.ilike.%${query}%`)
        .order('rating_avg', { ascending: false })
        .limit(10);

    if (error) {
        console.error('Error searching products:', error);
        return [];
    }
    return data || [];
}

// ============================================================================
// WISHLIST
// ============================================================================

export async function getWishlist(userId: string): Promise<string[]> {
    const supabase = getBrowserClient();
    const { data, error } = await supabase
        .from('wishlist_items')
        .select('product_id')
        .eq('user_id', userId);

    if (error) {
        console.error('Error fetching wishlist:', error);
        return [];
    }
    return (data || []).map(item => item.product_id);
}

export async function addToWishlist(userId: string, productId: string): Promise<{ error: string | null }> {
    const supabase = getBrowserClient();
    const { error } = await supabase
        .from('wishlist_items')
        .upsert({ user_id: userId, product_id: productId }, { onConflict: 'user_id,product_id' });

    if (error) {
        console.error('Error adding to wishlist:', error);
        return { error: error.message };
    }
    return { error: null };
}

export async function removeFromWishlist(userId: string, productId: string): Promise<{ error: string | null }> {
    const supabase = getBrowserClient();
    const { error } = await supabase
        .from('wishlist_items')
        .delete()
        .eq('user_id', userId)
        .eq('product_id', productId);

    if (error) {
        console.error('Error removing from wishlist:', error);
        return { error: error.message };
    }
    return { error: null };
}

export async function getWishlistProducts(userId: string): Promise<ProductCard[]> {
    const supabase = getBrowserClient();
    const { data: wishlistItems, error: wishlistError } = await supabase
        .from('wishlist_items')
        .select('product_id')
        .eq('user_id', userId);

    if (wishlistError || !wishlistItems || wishlistItems.length === 0) return [];

    const productIds = wishlistItems.map(w => w.product_id);
    const { data, error } = await supabase
        .from('v_product_cards')
        .select('*')
        .in('id', productIds);

    if (error) {
        console.error('Error fetching wishlist products:', error);
        return [];
    }
    return data || [];
}

// ============================================================================
// REVIEWS & RATINGS
// ============================================================================

export interface Review {
    id: string;
    product_id: string;
    user_id: string;
    rating: number;
    title: string | null;
    body: string | null;
    is_verified: boolean;
    helpful_count: number;
    created_at: string;
    user_name?: string;
}

export async function getProductReviews(productId: string): Promise<Review[]> {
    const supabase = getBrowserClient();
    const { data, error } = await supabase
        .from('reviews')
        .select('*')
        .eq('product_id', productId)
        .eq('is_approved', true)
        .order('created_at', { ascending: false });

    if (error) {
        console.error('Error fetching reviews:', error);
        return [];
    }

    const reviews = (data || []) as Review[];

    // Fetch user display names
    for (const review of reviews) {
        const { data: profile } = await supabase
            .from('user_profiles')
            .select('display_name, full_name')
            .eq('id', review.user_id)
            .single();
        review.user_name = profile?.display_name || profile?.full_name || 'Anonymous';
    }

    return reviews;
}

export async function submitReview(data: {
    product_id: string;
    user_id: string;
    rating: number;
    title: string;
    body: string;
}): Promise<{ error: string | null }> {
    const supabase = getBrowserClient();

    const { error } = await supabase
        .from('reviews')
        .insert({
            product_id: data.product_id,
            user_id: data.user_id,
            rating: data.rating,
            title: data.title || null,
            body: data.body || null,
            is_verified: false,
            is_approved: false,
        });

    if (error) {
        console.error('Error submitting review:', error);
        return { error: error.message };
    }
    return { error: null };
}


