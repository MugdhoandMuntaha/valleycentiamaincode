import { createClient } from './client';

// ============================================================================
// TYPES
// ============================================================================

export interface AdminProduct {
    id: string;
    name: string;
    slug: string;
    subtitle: string | null;
    short_description: string | null;
    description: string | null;
    how_to_use: string | null;
    ingredients: string | null;
    base_price: number;
    compare_at_price: number | null;
    discount_percent: number;
    cost_price: number | null;
    sku: string | null;
    barcode: string | null;
    weight_grams: number | null;
    is_active: boolean;
    is_featured: boolean;
    in_stock: boolean;
    stock_quantity: number;
    low_stock_threshold: number;
    rating_avg: number;
    review_count: number;
    meta_title: string | null;
    meta_description: string | null;
    tags: string[] | null;
    concerns: string[] | null;
    brand_id: string | null;
    category_id: string | null;
    created_at: string;
    updated_at: string;
    // Joined
    brand_name?: string | null;
    category_name?: string | null;
    primary_image_url?: string | null;
}

export interface AdminProductFull extends AdminProduct {
    images: { id?: string; url: string; alt_text: string | null; is_primary: boolean; sort_order: number }[];
    sizes: { id?: string; label: string; ml_value: string | null; price: number; compare_at_price: number | null; sku_suffix: string | null; stock_quantity: number; is_default: boolean; is_active: boolean; sort_order: number }[];
    key_benefits: { id?: string; icon_name: string; title: string; description: string; sort_order: number }[];
    highlights: { id?: string; highlight: string; sort_order: number }[];
    badges: { id?: string; badge: string; custom_label: string | null; badge_color: string | null; is_primary: boolean }[];
}

export interface ProductFormData {
    name: string;
    slug: string;
    subtitle: string;
    short_description: string;
    description: string;
    how_to_use: string;
    ingredients: string;
    base_price: number;
    compare_at_price: number | null;
    discount_percent: number;
    cost_price: number | null;
    sku: string;
    barcode: string;
    weight_grams: number | null;
    is_active: boolean;
    is_featured: boolean;
    in_stock: boolean;
    stock_quantity: number;
    low_stock_threshold: number;
    meta_title: string;
    meta_description: string;
    tags: string[];
    concerns: string[];
    brand_id: string | null;
    category_id: string | null;
    images: { url: string; alt_text: string; is_primary: boolean; sort_order: number }[];
    sizes: { label: string; ml_value: string; price: number; compare_at_price: number | null; sku_suffix: string; stock_quantity: number; is_default: boolean; is_active: boolean; sort_order: number }[];
    key_benefits: { icon_name: string; title: string; description: string; sort_order: number }[];
    highlights: { highlight: string; sort_order: number }[];
    badges: { badge: string; custom_label: string; badge_color: string; is_primary: boolean }[];
}

export interface BrandOption {
    id: string;
    name: string;
    slug: string;
}

export interface CategoryOption {
    id: string;
    name: string;
    slug: string;
    parent_id: string | null;
}

// ============================================================================
// HELPERS
// ============================================================================

function getSupabase() {
    return createClient();
}

// ============================================================================
// READ — LIST ALL PRODUCTS
// ============================================================================

export async function getAdminProducts(): Promise<AdminProduct[]> {
    const supabase = getSupabase();

    const { data: products, error } = await supabase
        .from('products')
        .select(`
            *,
            brands!left(name),
            categories!left(name)
        `)
        .order('created_at', { ascending: false });

    if (error) {
        console.error('Error fetching admin products:', error);
        return [];
    }

    // Get primary images for all products
    const productIds = (products || []).map(p => p.id);
    const { data: images } = await supabase
        .from('product_images')
        .select('product_id, url')
        .in('product_id', productIds)
        .eq('is_primary', true);

    const imageMap: Record<string, string> = {};
    images?.forEach(img => { imageMap[img.product_id] = img.url; });

    return (products || []).map(p => ({
        ...p,
        brand_name: (p.brands as Record<string, string> | null)?.name || null,
        category_name: (p.categories as Record<string, string> | null)?.name || null,
        primary_image_url: imageMap[p.id] || null,
    }));
}

// ============================================================================
// READ — SINGLE PRODUCT WITH ALL RELATIONS
// ============================================================================

export async function getAdminProductById(id: string): Promise<AdminProductFull | null> {
    const supabase = getSupabase();

    // Get base product
    const { data: product, error } = await supabase
        .from('products')
        .select(`
            *,
            brands!left(name),
            categories!left(name)
        `)
        .eq('id', id)
        .single();

    if (error || !product) {
        console.error('Error fetching product:', error);
        return null;
    }

    // Parallel fetch all relations
    const [imagesRes, sizesRes, benefitsRes, highlightsRes, badgesRes] = await Promise.all([
        supabase.from('product_images').select('*').eq('product_id', id).order('sort_order'),
        supabase.from('product_sizes').select('*').eq('product_id', id).order('sort_order'),
        supabase.from('product_key_benefits').select('*').eq('product_id', id).order('sort_order'),
        supabase.from('product_highlights').select('*').eq('product_id', id).order('sort_order'),
        supabase.from('product_badges').select('*').eq('product_id', id),
    ]);

    return {
        ...product,
        brand_name: (product.brands as Record<string, string> | null)?.name || null,
        category_name: (product.categories as Record<string, string> | null)?.name || null,
        primary_image_url: imagesRes.data?.find(i => i.is_primary)?.url || imagesRes.data?.[0]?.url || null,
        images: imagesRes.data || [],
        sizes: sizesRes.data || [],
        key_benefits: benefitsRes.data || [],
        highlights: highlightsRes.data || [],
        badges: badgesRes.data || [],
    };
}

// ============================================================================
// CREATE PRODUCT
// ============================================================================

export async function createProduct(data: ProductFormData): Promise<{ id: string | null; error: string | null }> {
    const supabase = getSupabase();

    // 1. Insert product
    const { data: product, error: productError } = await supabase
        .from('products')
        .insert({
            name: data.name,
            slug: data.slug,
            subtitle: data.subtitle || null,
            short_description: data.short_description || null,
            description: data.description || null,
            how_to_use: data.how_to_use || null,
            ingredients: data.ingredients || null,
            base_price: data.base_price,
            compare_at_price: data.compare_at_price || null,
            discount_percent: data.discount_percent || 0,
            cost_price: data.cost_price,
            sku: data.sku || null,
            barcode: data.barcode || null,
            weight_grams: data.weight_grams,
            is_active: data.is_active,
            is_featured: data.is_featured,
            in_stock: data.in_stock,
            stock_quantity: data.stock_quantity || 0,
            low_stock_threshold: data.low_stock_threshold || 5,
            meta_title: data.meta_title || null,
            meta_description: data.meta_description || null,
            tags: data.tags.length > 0 ? data.tags : null,
            concerns: data.concerns.length > 0 ? data.concerns : null,
            brand_id: data.brand_id,
            category_id: data.category_id,
        })
        .select('id')
        .single();

    if (productError || !product) {
        return { id: null, error: productError?.message || 'Failed to create product' };
    }

    const productId = product.id;

    // 2. Insert related data in parallel
    const promises: PromiseLike<unknown>[] = [];

    if (data.images.length > 0) {
        promises.push(
            supabase.from('product_images').insert(
                data.images.map(img => ({ ...img, product_id: productId }))
            ).then()
        );
    }

    if (data.sizes.length > 0) {
        promises.push(
            supabase.from('product_sizes').insert(
                data.sizes.map(s => ({ ...s, product_id: productId }))
            ).then()
        );
    }

    if (data.key_benefits.length > 0) {
        promises.push(
            supabase.from('product_key_benefits').insert(
                data.key_benefits.map(b => ({ ...b, product_id: productId }))
            ).then()
        );
    }

    if (data.highlights.length > 0) {
        promises.push(
            supabase.from('product_highlights').insert(
                data.highlights.map(h => ({ ...h, product_id: productId }))
            ).then()
        );
    }

    if (data.badges.length > 0) {
        promises.push(
            supabase.from('product_badges').insert(
                data.badges.map(b => ({ ...b, product_id: productId }))
            ).then()
        );
    }

    await Promise.all(promises);

    return { id: productId, error: null };
}

// ============================================================================
// UPDATE PRODUCT
// ============================================================================

export async function updateProduct(id: string, data: ProductFormData): Promise<{ error: string | null }> {
    const supabase = getSupabase();

    // 1. Update base product
    const { error: productError } = await supabase
        .from('products')
        .update({
            name: data.name,
            slug: data.slug,
            subtitle: data.subtitle || null,
            short_description: data.short_description || null,
            description: data.description || null,
            how_to_use: data.how_to_use || null,
            ingredients: data.ingredients || null,
            base_price: data.base_price,
            compare_at_price: data.compare_at_price || null,
            discount_percent: data.discount_percent || 0,
            cost_price: data.cost_price,
            sku: data.sku || null,
            barcode: data.barcode || null,
            weight_grams: data.weight_grams,
            is_active: data.is_active,
            is_featured: data.is_featured,
            in_stock: data.in_stock,
            stock_quantity: data.stock_quantity || 0,
            low_stock_threshold: data.low_stock_threshold || 5,
            meta_title: data.meta_title || null,
            meta_description: data.meta_description || null,
            tags: data.tags.length > 0 ? data.tags : null,
            concerns: data.concerns.length > 0 ? data.concerns : null,
            brand_id: data.brand_id,
            category_id: data.category_id,
        })
        .eq('id', id);

    if (productError) {
        return { error: productError.message };
    }

    // 2. Delete all related data and re-insert (simplest approach for nested arrays)
    await Promise.all([
        Promise.resolve(supabase.from('product_images').delete().eq('product_id', id)),
        Promise.resolve(supabase.from('product_sizes').delete().eq('product_id', id)),
        Promise.resolve(supabase.from('product_key_benefits').delete().eq('product_id', id)),
        Promise.resolve(supabase.from('product_highlights').delete().eq('product_id', id)),
        Promise.resolve(supabase.from('product_badges').delete().eq('product_id', id)),
    ]);

    // 3. Re-insert related data
    const promises: PromiseLike<unknown>[] = [];

    if (data.images.length > 0) {
        promises.push(
            supabase.from('product_images').insert(
                data.images.map(img => ({ ...img, product_id: id }))
            ).then()
        );
    }

    if (data.sizes.length > 0) {
        promises.push(
            supabase.from('product_sizes').insert(
                data.sizes.map(s => ({ ...s, product_id: id }))
            ).then()
        );
    }

    if (data.key_benefits.length > 0) {
        promises.push(
            supabase.from('product_key_benefits').insert(
                data.key_benefits.map(b => ({ ...b, product_id: id }))
            ).then()
        );
    }

    if (data.highlights.length > 0) {
        promises.push(
            supabase.from('product_highlights').insert(
                data.highlights.map(h => ({ ...h, product_id: id }))
            ).then()
        );
    }

    if (data.badges.length > 0) {
        promises.push(
            supabase.from('product_badges').insert(
                data.badges.map(b => ({ ...b, product_id: id }))
            ).then()
        );
    }

    await Promise.all(promises);

    return { error: null };
}

// ============================================================================
// DELETE PRODUCT
// ============================================================================

export async function deleteProduct(id: string): Promise<{ error: string | null }> {
    const supabase = getSupabase();

    const { error } = await supabase
        .from('products')
        .delete()
        .eq('id', id);

    if (error) {
        return { error: error.message };
    }
    return { error: null };
}

// ============================================================================
// BRANDS & CATEGORIES (for dropdowns)
// ============================================================================

export async function getBrandsAndCategories(): Promise<{ brands: BrandOption[]; categories: CategoryOption[] }> {
    const supabase = getSupabase();

    const [brandsRes, categoriesRes] = await Promise.all([
        supabase.from('brands').select('id, name, slug').eq('is_active', true).order('name'),
        supabase.from('categories').select('id, name, slug, parent_id').eq('is_active', true).order('name'),
    ]);

    return {
        brands: brandsRes.data || [],
        categories: categoriesRes.data || [],
    };
}

// ============================================================================
// BRAND TYPES
// ============================================================================

export interface AdminBrand {
    id: string;
    name: string;
    slug: string;
    tagline: string | null;
    description: string | null;
    logo_url: string | null;
    accent_color: string | null;
    is_active: boolean;
    sort_order: number;
    created_at: string;
    updated_at: string;
}

export interface BrandFormData {
    name: string;
    slug: string;
    tagline: string;
    description: string;
    logo_url: string;
    accent_color: string;
    is_active: boolean;
    sort_order: number;
}

// ============================================================================
// BRANDS CRUD
// ============================================================================

export async function getAdminBrands(): Promise<AdminBrand[]> {
    const supabase = getSupabase();

    const { data, error } = await supabase
        .from('brands')
        .select('*')
        .order('sort_order', { ascending: true })
        .order('name', { ascending: true });

    if (error) {
        console.error('Error fetching brands:', error);
        return [];
    }

    return (data || []) as AdminBrand[];
}

export async function createBrand(data: BrandFormData): Promise<{ id: string | null; error: string | null }> {
    const supabase = getSupabase();

    const { data: brand, error } = await supabase
        .from('brands')
        .insert({
            name: data.name,
            slug: data.slug,
            tagline: data.tagline || null,
            description: data.description || null,
            logo_url: data.logo_url || null,
            accent_color: data.accent_color || null,
            is_active: data.is_active,
            sort_order: data.sort_order,
        })
        .select('id')
        .single();

    if (error) {
        console.error('Error creating brand:', error);
        return { id: null, error: error.message };
    }

    return { id: brand?.id || null, error: null };
}

export async function updateBrand(id: string, data: BrandFormData): Promise<{ error: string | null }> {
    const supabase = getSupabase();

    const { error } = await supabase
        .from('brands')
        .update({
            name: data.name,
            slug: data.slug,
            tagline: data.tagline || null,
            description: data.description || null,
            logo_url: data.logo_url || null,
            accent_color: data.accent_color || null,
            is_active: data.is_active,
            sort_order: data.sort_order,
            updated_at: new Date().toISOString(),
        })
        .eq('id', id);

    if (error) {
        console.error('Error updating brand:', error);
        return { error: error.message };
    }

    return { error: null };
}

export async function deleteBrand(id: string): Promise<{ error: string | null }> {
    const supabase = getSupabase();

    const { error } = await supabase
        .from('brands')
        .delete()
        .eq('id', id);

    if (error) {
        console.error('Error deleting brand:', error);
        return { error: error.message };
    }

    return { error: null };
}

// ============================================================================
// SECTION TYPES
// ============================================================================

export interface AdminSection {
    id: string;
    section_type: string;
    title: string;
    subtitle: string | null;
    badge_text: string | null;
    cta_text: string | null;
    cta_link: string | null;
    background_color: string | null;
    is_active: boolean;
    sort_order: number;
    created_at: string;
    updated_at: string;
    product_count?: number;
}

export interface SectionFormData {
    section_type: string;
    title: string;
    subtitle: string;
    badge_text: string;
    cta_text: string;
    cta_link: string;
    background_color: string;
    is_active: boolean;
    sort_order: number;
}

// ============================================================================
// SECTIONS CRUD
// ============================================================================

export async function getAdminSections(): Promise<AdminSection[]> {
    const supabase = getSupabase();

    const { data, error } = await supabase
        .from('homepage_sections')
        .select('*')
        .order('sort_order', { ascending: true });

    if (error) {
        console.error('Error fetching sections:', error);
        return [];
    }

    const sections = (data || []) as AdminSection[];

    // Get product counts
    for (const section of sections) {
        const { count } = await supabase
            .from('homepage_section_products')
            .select('*', { count: 'exact', head: true })
            .eq('section_id', section.id);
        section.product_count = count || 0;
    }

    return sections;
}

export async function createSection(data: SectionFormData): Promise<{ id: string | null; error: string | null }> {
    const supabase = getSupabase();

    const { data: section, error } = await supabase
        .from('homepage_sections')
        .insert({
            section_type: data.section_type,
            title: data.title,
            subtitle: data.subtitle || null,
            badge_text: data.badge_text || null,
            cta_text: data.cta_text || null,
            cta_link: data.cta_link || null,
            background_color: data.background_color || null,
            is_active: data.is_active,
            sort_order: data.sort_order,
        })
        .select('id')
        .single();

    if (error) {
        console.error('Error creating section:', error);
        return { id: null, error: error.message };
    }

    return { id: section?.id || null, error: null };
}

export async function updateSection(id: string, data: SectionFormData): Promise<{ error: string | null }> {
    const supabase = getSupabase();

    const { error } = await supabase
        .from('homepage_sections')
        .update({
            section_type: data.section_type,
            title: data.title,
            subtitle: data.subtitle || null,
            badge_text: data.badge_text || null,
            cta_text: data.cta_text || null,
            cta_link: data.cta_link || null,
            background_color: data.background_color || null,
            is_active: data.is_active,
            sort_order: data.sort_order,
            updated_at: new Date().toISOString(),
        })
        .eq('id', id);

    if (error) {
        console.error('Error updating section:', error);
        return { error: error.message };
    }

    return { error: null };
}

export async function deleteSection(id: string): Promise<{ error: string | null }> {
    const supabase = getSupabase();

    const { error } = await supabase
        .from('homepage_sections')
        .delete()
        .eq('id', id);

    if (error) {
        console.error('Error deleting section:', error);
        return { error: error.message };
    }

    return { error: null };
}

