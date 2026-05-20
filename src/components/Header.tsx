'use client';

import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Search, ShoppingBag, User, Menu, X, ChevronDown, ChevronLeft, ArrowRight, Star, ChevronRight, TrendingUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@/lib/CartContext';
import { useAuth } from '@/lib/AuthContext';
import { getProductCards, getBrands } from '@/lib/supabase/queries';
import type { Brand } from '@/lib/supabase/queries';

interface DropdownItem {
    name: string;
    href: string;
}

interface NavLink {
    name: string;
    href: string;
    hasDropdown: boolean;
    highlight?: boolean;
    dropdownItems?: DropdownItem[];
}

/* ===== Static nav links (brands placeholder will be filled dynamically) ===== */
function buildNavLinks(brands: Brand[]): NavLink[] {
    const brandDropdownItems: DropdownItem[] = brands.map(b => ({
        name: b.name,
        href: `/shop?brand=${b.slug}`,
    }));
    brandDropdownItems.push({ name: 'View All Brands', href: '/shop' });

    return [
        {
            name: 'Best Sellers',
            href: '/shop?category=best-sellers',
            hasDropdown: true,
            dropdownItems: [
                { name: 'Top Rated', href: '/shop?sort=top-rated' },
                { name: 'Most Popular', href: '/shop?sort=popular' },
                { name: 'Trending Now', href: '/shop?sort=trending' },
                { name: 'Staff Picks', href: '/shop?sort=staff-picks' },
            ],
        },
        { name: 'New Launches', href: '/shop?category=new-launches', hasDropdown: false },
        {
            name: 'Brands',
            href: '/shop',
            hasDropdown: true,
            dropdownItems: brandDropdownItems,
        },
        {
            name: 'Concerns',
            href: '/shop',
            hasDropdown: true,
            dropdownItems: [
                { name: 'Hair Fall', href: '/shop?concern=hair-fall' },
                { name: 'Dandruff', href: '/shop?concern=dandruff' },
                { name: 'Acne & Pimples', href: '/shop?concern=acne' },
                { name: 'Dark Spots', href: '/shop?concern=dark-spots' },
                { name: 'Sun Protection', href: '/shop?concern=sun-protection' },
                { name: 'Anti Aging', href: '/shop?concern=anti-aging' },
            ],
        },
        {
            name: 'Hair Care',
            href: '/shop?type=hair-care',
            hasDropdown: true,
            dropdownItems: [
                { name: 'Shampoo', href: '/shop?type=shampoo' },
                { name: 'Conditioner', href: '/shop?type=conditioner' },
                { name: 'Hair Oil', href: '/shop?type=hair-oil' },
                { name: 'Hair Serum', href: '/shop?type=hair-serum' },
                { name: 'Hair Mask', href: '/shop?type=hair-mask' },
            ],
        },
        {
            name: 'Skin Care',
            href: '/shop?type=skin-care',
            hasDropdown: true,
            dropdownItems: [
                { name: 'Face Wash', href: '/shop?type=face-wash' },
                { name: 'Moisturizer', href: '/shop?type=moisturizer' },
                { name: 'Serum', href: '/shop?type=serum' },
                { name: 'Toner', href: '/shop?type=toner' },
                { name: 'Face Mask', href: '/shop?type=face-mask' },
            ],
        },
        {
            name: 'Sun Care',
            href: '/shop?type=sun-care',
            hasDropdown: true,
            highlight: true,
            dropdownItems: [
                { name: 'Sunscreen', href: '/shop?type=sunscreen' },
                { name: 'After Sun', href: '/shop?type=after-sun' },
                { name: 'SPF Moisturizer', href: '/shop?type=spf-moisturizer' },
                { name: 'Lip SPF', href: '/shop?type=lip-spf' },
            ],
        },
        { name: 'Careers', href: '/careers', hasDropdown: false },
        { name: 'About us', href: '/about', hasDropdown: false },
    ];
}



interface SearchProduct {
    id: string;
    name: string;
    image: string;
    rating: number;
    reviewCount: number;
    price: number;
    originalPrice: number;
    discountPercent: number;
    href: string;
    category: string;
    tags: string[];
}

const popularChoices = [
    { label: 'Shampoo', href: '/shop?type=shampoo' },
    { label: 'Hair Mask', href: '/shop?type=hair-mask' },
    { label: 'Roll On', href: '/shop?type=roll-on' },
    { label: 'Sunscreen', href: '/shop?type=sunscreen' },
    { label: 'Face Wash', href: '/shop?type=face-wash' },
    { label: 'Hair Oil', href: '/shop?type=hair-oil' },
];

export default function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [searchFocused, setSearchFocused] = useState(false);
    const { totalItems, addToCart } = useCart();
    const { user } = useAuth();
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
    const timeoutRef = useRef<NodeJS.Timeout | null>(null);
    const searchWrapperRef = useRef<HTMLDivElement>(null);
    const recScrollRef = useRef<HTMLDivElement>(null);
    const [allProducts, setAllProducts] = useState<SearchProduct[]>([]);
    const [dynamicBrands, setDynamicBrands] = useState<Brand[]>([]);

    // Fetch products from Supabase for search
    useEffect(() => {
        getProductCards().then(cards => {
            setAllProducts(cards.map(p => ({
                id: String(p.id),
                name: p.name,
                image: p.primary_image_url || 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&q=80',
                rating: Number(p.rating_avg) || 0,
                reviewCount: p.review_count || 0,
                price: Number(p.base_price),
                originalPrice: Number(p.compare_at_price) || 0,
                discountPercent: Number(p.discount_percent) || 0,
                href: `/product/${p.slug}`,
                category: p.category_name || '',
                tags: [...(p.tags || []), ...(p.concerns || [])],
            })));
        });
        // Fetch brands for header nav
        getBrands().then(setDynamicBrands);
    }, []);

    // Build nav links with dynamic brands
    const navLinks = useMemo(() => buildNavLinks(dynamicBrands), [dynamicBrands]);

    // Close search on outside click
    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (searchWrapperRef.current && !searchWrapperRef.current.contains(e.target as Node)) {
                setSearchFocused(false);
            }
        };
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setSearchFocused(false);
        };
        if (searchFocused) {
            document.addEventListener('mousedown', handleClickOutside);
            document.addEventListener('keydown', handleEscape);
        }
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleEscape);
        };
    }, [searchFocused]);

    useEffect(() => {
        return () => {
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
        };
    }, []);

    const scrollRec = useCallback((dir: 'left' | 'right') => {
        if (!recScrollRef.current) return;
        const amt = recScrollRef.current.clientWidth * 0.75;
        recScrollRef.current.scrollBy({ left: dir === 'left' ? -amt : amt, behavior: 'smooth' });
    }, []);

    // Search filtering
    const filteredProducts = useMemo(() => {
        if (!searchQuery.trim()) return [];
        const q = searchQuery.toLowerCase().trim();
        return allProducts.filter((p) => {
            const nameMatch = p.name.toLowerCase().includes(q);
            const categoryMatch = p.category.toLowerCase().includes(q);
            const tagMatch = p.tags.some((t) => t.toLowerCase().includes(q));
            return nameMatch || categoryMatch || tagMatch;
        });
    }, [searchQuery, allProducts]);

    const matchingChoices = useMemo(() => {
        if (!searchQuery.trim()) return [];
        const q = searchQuery.toLowerCase().trim();
        return popularChoices.filter((c) => c.label.toLowerCase().includes(q));
    }, [searchQuery]);

    const hasQuery = searchQuery.trim().length > 0;

    const handleMouseEnter = (linkName: string | null) => {
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
            timeoutRef.current = null;
        }
        setActiveDropdown(linkName);
    };

    const handleMouseLeave = () => {
        timeoutRef.current = setTimeout(() => {
            setActiveDropdown(null);
            timeoutRef.current = null;
        }, 200);
    };

    return (
        <>
            {/* ===== ROW 1: Announcement Bar ===== */}
            <div
                style={{
                    background: '#1a1a1a',
                    padding: '7px 0',
                    textAlign: 'center',
                    fontSize: '12px',
                    fontWeight: 500,
                    color: 'white',
                    letterSpacing: '0.3px',
                    borderBottom: '1px solid #2a2a2a',
                    fontFamily: "'Inter', sans-serif",
                }}
            >
                Upto Bal% discount
            </div>

            {/* ===== ROW 2: Main Header ===== */}
            <header
                style={{
                    position: 'sticky',
                    top: 0,
                    zIndex: 1000,
                    background: 'black',
                    borderBottom: '1px solid #2a2a2a',
                }}
            >
                <div
                    style={{
                        maxWidth: '1400px',
                        margin: '0 auto',
                        padding: '0 32px',
                        display: 'flex',
                        alignItems: 'center',
                        height: '56px',
                        gap: '24px',
                    }}
                >
                    {/* Logo */}
                    <Link
                        href="/"
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            flexShrink: 0,
                            textDecoration: 'none',
                            position: 'absolute',
                            left: '46px'
                        }}
                    >
                        {/* <Image src="/logo.png" alt="Logo" width={150} height={120} /> */}
                        <span
                            style={{
                                fontFamily: "'Outfit', sans-serif",
                                fontSize: '22px',
                                fontWeight: 800,
                                letterSpacing: '3px',
                                color: '#ffffff',
                            }}
                        >
                            VALLEY
                        </span>
                        <span
                            style={{
                                fontFamily: "'Outfit', sans-serif",
                                fontSize: '22px',
                                fontWeight: 300,
                                letterSpacing: '3px',
                                color: '#d39e3cff',
                            }}
                        >
                            CENTIA
                        </span>
                    </Link>

                    {/* Brand Logos */}
                    <div
                        className="desktop-nav"
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '24px',
                            marginLeft: '24px',
                        }}
                    >
                        {dynamicBrands.map((brand) => (
                            <Link
                                key={brand.id}
                                href={`/shop?brand=${brand.slug}`}
                                style={{
                                    color: '#ffffff',
                                    fontSize: '14px',
                                    fontWeight: 600,
                                    fontFamily: "'Outfit', sans-serif",
                                    letterSpacing: '1px',
                                    textDecoration: 'none',
                                    whiteSpace: 'nowrap',
                                    opacity: 0.85,
                                    transition: 'opacity 0.2s ease',
                                }}
                                onMouseEnter={(e) => { e.currentTarget.style.opacity = '1'; }}
                                onMouseLeave={(e) => { e.currentTarget.style.opacity = '0.85'; }}
                            >
                                {brand.name}
                            </Link>
                        ))}
                    </div>

                    {/* Spacer */}
                    <div style={{ flex: 1 }} />

                    {/* Search Bar + Dropdown */}
                    <div
                        ref={searchWrapperRef}
                        className="desktop-nav"
                        style={{
                            position: 'relative',
                            flexShrink: 0,
                        }}
                    >
                        {/* Search Input */}
                        <div
                            onClick={() => setSearchFocused(true)}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                background: '#1e1e1e',
                                borderRadius: '6px',
                                border: searchFocused ? '1px solid #555' : '1px solid #333',
                                padding: '0 12px',
                                height: '34px',
                                width: '200px',
                                transition: 'border-color 0.2s ease',
                            }}
                        >
                            <Search size={14} style={{ color: '#888', flexShrink: 0 }} />
                            <input
                                type="text"
                                placeholder="Search..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                onFocus={() => setSearchFocused(true)}
                                style={{
                                    background: 'none',
                                    border: 'none',
                                    outline: 'none',
                                    width: '100%',
                                    fontSize: '13px',
                                    color: '#ffffff',
                                    padding: '0 8px',
                                    fontFamily: "'Inter', sans-serif",
                                }}
                            />
                        </div>

                        {/* Search Dropdown */}
                        <AnimatePresence>
                            {searchFocused && (
                                <motion.div
                                    initial={{ opacity: 0, y: -6 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -6 }}
                                    transition={{ duration: 0.2, ease: 'easeOut' }}
                                    style={{
                                        position: 'absolute',
                                        top: 'calc(100% + 8px)',
                                        right: 0,
                                        width: '720px',
                                        background: '#ffffff',
                                        borderRadius: '14px',
                                        boxShadow: '0 20px 60px rgba(0,0,0,0.25), 0 0 0 1px rgba(0,0,0,0.05)',
                                        zIndex: 200,
                                        overflow: 'hidden',
                                    }}
                                >
                                    {/* When no query: show default view */}
                                    {!hasQuery && (
                                        <>
                                            {/* Popular Choices */}
                                            <div style={{ padding: '20px 24px 0' }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
                                                    <TrendingUp size={18} color="#1a1a1a" strokeWidth={2.5} />
                                                    <h3 style={{
                                                        fontFamily: "'Outfit', sans-serif",
                                                        fontSize: '16px',
                                                        fontWeight: 700,
                                                        color: '#1a1a1a',
                                                        margin: 0,
                                                    }}>
                                                        Popular Choices
                                                    </h3>
                                                </div>
                                                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', paddingBottom: '18px' }}>
                                                    {popularChoices.map((choice) => (
                                                        <Link
                                                            key={choice.label}
                                                            href={choice.href}
                                                            onClick={() => setSearchFocused(false)}
                                                            style={{
                                                                display: 'inline-flex',
                                                                alignItems: 'center',
                                                                gap: '6px',
                                                                background: '#1a1a1a',
                                                                color: '#ffffff',
                                                                padding: '8px 16px',
                                                                borderRadius: '20px',
                                                                fontSize: '13px',
                                                                fontWeight: 500,
                                                                fontFamily: "'Inter', sans-serif",
                                                                textDecoration: 'none',
                                                                transition: 'background 0.15s ease',
                                                                whiteSpace: 'nowrap',
                                                            }}
                                                            onMouseEnter={(e) => { e.currentTarget.style.background = '#333'; }}
                                                            onMouseLeave={(e) => { e.currentTarget.style.background = '#1a1a1a'; }}
                                                        >
                                                            {choice.label}
                                                            <ArrowRight size={14} />
                                                        </Link>
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Divider */}
                                            <div style={{ height: '1px', background: '#eee', margin: '0 24px' }} />

                                            {/* Recommended For You */}
                                            <div style={{ padding: '18px 24px 22px' }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1a1a1a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                                        <circle cx="12" cy="12" r="10" />
                                                        <path d="M12 6v6l4 2" />
                                                    </svg>
                                                    <h3 style={{
                                                        fontFamily: "'Outfit', sans-serif",
                                                        fontSize: '16px',
                                                        fontWeight: 700,
                                                        color: '#1a1a1a',
                                                        margin: 0,
                                                    }}>
                                                        Recommended For You
                                                    </h3>
                                                </div>

                                                {/* Scrollable product cards */}
                                                <div style={{ position: 'relative' }}>
                                                    <div
                                                        ref={recScrollRef}
                                                        className="hide-scrollbar"
                                                        style={{
                                                            display: 'flex',
                                                            gap: '14px',
                                                            overflowX: 'auto',
                                                            scrollSnapType: 'x mandatory',
                                                            scrollbarWidth: 'none',
                                                            msOverflowStyle: 'none',
                                                            paddingBottom: '4px',
                                                        }}
                                                    >
                                                        {allProducts.slice(0, 5).map((product) => (

                                                            <Link
                                                                key={product.id}
                                                                href={product.href}
                                                                onClick={() => setSearchFocused(false)}
                                                                style={{
                                                                    minWidth: '200px',
                                                                    maxWidth: '200px',
                                                                    scrollSnapAlign: 'start',
                                                                    textDecoration: 'none',
                                                                    color: 'inherit',
                                                                    display: 'flex',
                                                                    flexDirection: 'column',
                                                                    borderRadius: '10px',
                                                                    border: '1px solid #eee',
                                                                    overflow: 'hidden',
                                                                    transition: 'box-shadow 0.2s ease',
                                                                    background: '#ffffff',
                                                                }}
                                                                onMouseEnter={(e) => {
                                                                    e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.1)';
                                                                }}
                                                                onMouseLeave={(e) => {
                                                                    e.currentTarget.style.boxShadow = 'none';
                                                                }}
                                                            >
                                                                {/* Product Image */}
                                                                <div style={{ position: 'relative', width: '100%', height: '200px', background: '#f5f5f0' }}>
                                                                    <Image
                                                                        src={product.image}
                                                                        alt={product.name}
                                                                        fill
                                                                        sizes="200px"
                                                                        style={{ objectFit: 'cover' }}
                                                                    />
                                                                </div>

                                                                {/* Product Info */}
                                                                <div style={{ padding: '10px 12px 14px' }}>
                                                                    {/* Rating */}
                                                                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
                                                                        <span style={{
                                                                            display: 'inline-flex',
                                                                            alignItems: 'center',
                                                                            gap: '3px',
                                                                            color: '#e67e22',
                                                                            fontSize: '13px',
                                                                            fontWeight: 700,
                                                                            fontFamily: "'Inter', sans-serif",
                                                                        }}>
                                                                            <Star size={12} fill="#e67e22" stroke="#e67e22" />
                                                                            {product.rating}
                                                                        </span>
                                                                        <span style={{
                                                                            color: '#999',
                                                                            fontSize: '12px',
                                                                            fontFamily: "'Inter', sans-serif",
                                                                        }}>
                                                                            | {product.reviewCount} Reviews
                                                                        </span>
                                                                    </div>

                                                                    {/* Name */}
                                                                    <p style={{
                                                                        fontFamily: "'Inter', sans-serif",
                                                                        fontSize: '13px',
                                                                        fontWeight: 600,
                                                                        color: '#1a1a1a',
                                                                        lineHeight: 1.4,
                                                                        marginBottom: '8px',
                                                                        display: '-webkit-box',
                                                                        WebkitLineClamp: 2,
                                                                        WebkitBoxOrient: 'vertical',
                                                                        overflow: 'hidden',
                                                                        margin: '0 0 8px 0',
                                                                    }}>
                                                                        {product.name}
                                                                    </p>

                                                                    {/* Price */}
                                                                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', marginBottom: '10px' }}>
                                                                        <span style={{
                                                                            fontFamily: "'Inter', sans-serif",
                                                                            fontSize: '15px',
                                                                            fontWeight: 800,
                                                                            color: '#1a1a1a',
                                                                        }}>
                                                                            Rs. {product.price}
                                                                        </span>
                                                                        {product.originalPrice > 0 && (
                                                                            <span style={{
                                                                                fontFamily: "'Inter', sans-serif",
                                                                                fontSize: '12px',
                                                                                color: '#bbb',
                                                                                textDecoration: 'line-through',
                                                                            }}>
                                                                                Rs. {product.originalPrice}
                                                                            </span>
                                                                        )}
                                                                        {product.discountPercent > 0 && (
                                                                            <span style={{
                                                                                fontFamily: "'Inter', sans-serif",
                                                                                fontSize: '11px',
                                                                                fontWeight: 700,
                                                                                color: '#e67e22',
                                                                            }}>
                                                                                {product.discountPercent}% OFF
                                                                            </span>
                                                                        )}
                                                                    </div>

                                                                    {/* ADD TO CART button */}
                                                                    <button
                                                                        onClick={(e) => {
                                                                            e.preventDefault();
                                                                            e.stopPropagation();
                                                                            addToCart({
                                                                                id: String(product.id),
                                                                                slug: product.href.replace('/product/', ''),
                                                                                name: product.name,
                                                                                image: product.image,
                                                                                price: product.price,
                                                                                originalPrice: product.originalPrice,
                                                                            });
                                                                        }}
                                                                        style={{
                                                                            width: '100%',
                                                                            display: 'flex',
                                                                            alignItems: 'center',
                                                                            justifyContent: 'center',
                                                                            gap: '8px',
                                                                            background: '#f5c518',
                                                                            color: '#1a1a1a',
                                                                            border: 'none',
                                                                            borderRadius: '8px',
                                                                            padding: '10px 0',
                                                                            fontSize: '13px',
                                                                            fontWeight: 700,
                                                                            fontFamily: "'Inter', sans-serif",
                                                                            cursor: 'pointer',
                                                                            transition: 'background 0.15s ease',
                                                                            letterSpacing: '0.5px',
                                                                        }}
                                                                        onMouseEnter={(e) => {
                                                                            e.currentTarget.style.background = '#e6b800';
                                                                        }}
                                                                        onMouseLeave={(e) => {
                                                                            e.currentTarget.style.background = '#f5c518';
                                                                        }}
                                                                    >
                                                                        <ShoppingBag size={14} />
                                                                        ADD TO CART
                                                                    </button>
                                                                </div>
                                                            </Link>
                                                        ))}
                                                    </div>

                                                    {/* Scroll left button */}
                                                    <button
                                                        onClick={() => scrollRec('left')}
                                                        style={{
                                                            position: 'absolute',
                                                            left: '-8px',
                                                            top: '38%',
                                                            transform: 'translateY(-50%)',
                                                            width: '36px',
                                                            height: '36px',
                                                            borderRadius: '50%',
                                                            background: '#ffffff',
                                                            border: '1px solid #ddd',
                                                            boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
                                                            cursor: 'pointer',
                                                            display: 'flex',
                                                            alignItems: 'center',
                                                            justifyContent: 'center',
                                                            zIndex: 5,
                                                            transition: 'all 0.2s ease',
                                                        }}
                                                        onMouseEnter={(e) => {
                                                            e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.18)';
                                                        }}
                                                        onMouseLeave={(e) => {
                                                            e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.12)';
                                                        }}
                                                    >
                                                        <ChevronLeft size={18} color="#333" />
                                                    </button>

                                                    {/* Scroll right button */}
                                                    <button
                                                        onClick={() => scrollRec('right')}
                                                        style={{
                                                            position: 'absolute',
                                                            right: '-8px',
                                                            top: '38%',
                                                            transform: 'translateY(-50%)',
                                                            width: '36px',
                                                            height: '36px',
                                                            borderRadius: '50%',
                                                            background: '#ffffff',
                                                            border: '1px solid #ddd',
                                                            boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
                                                            cursor: 'pointer',
                                                            display: 'flex',
                                                            alignItems: 'center',
                                                            justifyContent: 'center',
                                                            zIndex: 5,
                                                            transition: 'all 0.2s ease',
                                                        }}
                                                        onMouseEnter={(e) => {
                                                            e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.18)';
                                                        }}
                                                        onMouseLeave={(e) => {
                                                            e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.12)';
                                                        }}
                                                    >
                                                        <ChevronRight size={18} color="#333" />
                                                    </button>
                                                </div>
                                            </div>
                                        </>
                                    )}

                                    {/* When has query: show search results */}
                                    {hasQuery && (
                                        <div style={{ padding: '20px 24px 22px' }}>
                                            {/* Matching category pills */}
                                            {matchingChoices.length > 0 && (
                                                <div style={{ marginBottom: '16px' }}>
                                                    <p style={{
                                                        fontFamily: "'Inter', sans-serif",
                                                        fontSize: '11px',
                                                        fontWeight: 600,
                                                        color: '#999',
                                                        textTransform: 'uppercase',
                                                        letterSpacing: '0.8px',
                                                        marginBottom: '10px',
                                                    }}>
                                                        Categories
                                                    </p>
                                                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                                                        {matchingChoices.map((choice) => (
                                                            <Link
                                                                key={choice.label}
                                                                href={choice.href}
                                                                onClick={() => { setSearchFocused(false); setSearchQuery(''); }}
                                                                style={{
                                                                    display: 'inline-flex',
                                                                    alignItems: 'center',
                                                                    gap: '6px',
                                                                    background: '#1a1a1a',
                                                                    color: '#ffffff',
                                                                    padding: '7px 14px',
                                                                    borderRadius: '20px',
                                                                    fontSize: '12px',
                                                                    fontWeight: 500,
                                                                    fontFamily: "'Inter', sans-serif",
                                                                    textDecoration: 'none',
                                                                    transition: 'background 0.15s ease',
                                                                }}
                                                                onMouseEnter={(e) => { e.currentTarget.style.background = '#333'; }}
                                                                onMouseLeave={(e) => { e.currentTarget.style.background = '#1a1a1a'; }}
                                                            >
                                                                {choice.label}
                                                                <ArrowRight size={12} />
                                                            </Link>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}

                                            {/* Search results header */}
                                            <p style={{
                                                fontFamily: "'Inter', sans-serif",
                                                fontSize: '11px',
                                                fontWeight: 600,
                                                color: '#999',
                                                textTransform: 'uppercase',
                                                letterSpacing: '0.8px',
                                                marginBottom: '12px',
                                            }}>
                                                {filteredProducts.length > 0
                                                    ? `${filteredProducts.length} Result${filteredProducts.length > 1 ? 's' : ''}`
                                                    : 'No results found'}
                                            </p>

                                            {/* Filtered product list */}
                                            {filteredProducts.length > 0 ? (
                                                <div style={{
                                                    display: 'flex',
                                                    flexDirection: 'column',
                                                    gap: '0',
                                                    maxHeight: '340px',
                                                    overflowY: 'auto',
                                                    scrollbarWidth: 'thin',
                                                }}>
                                                    {filteredProducts.map((product) => (
                                                        <Link
                                                            key={product.id}
                                                            href={product.href}
                                                            onClick={() => { setSearchFocused(false); setSearchQuery(''); }}
                                                            style={{
                                                                display: 'flex',
                                                                alignItems: 'center',
                                                                gap: '14px',
                                                                padding: '12px 8px',
                                                                borderRadius: '10px',
                                                                textDecoration: 'none',
                                                                color: 'inherit',
                                                                transition: 'background 0.15s ease',
                                                            }}
                                                            onMouseEnter={(e) => { e.currentTarget.style.background = '#f5f5f0'; }}
                                                            onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}
                                                        >
                                                            {/* Thumbnail */}
                                                            <div style={{
                                                                width: '56px',
                                                                height: '56px',
                                                                borderRadius: '8px',
                                                                overflow: 'hidden',
                                                                flexShrink: 0,
                                                                background: '#f0f0ec',
                                                                position: 'relative',
                                                            }}>
                                                                <Image
                                                                    src={product.image}
                                                                    alt={product.name}
                                                                    fill
                                                                    sizes="56px"
                                                                    style={{ objectFit: 'cover' }}
                                                                />
                                                            </div>

                                                            {/* Info */}
                                                            <div style={{ flex: 1, minWidth: 0 }}>
                                                                <p style={{
                                                                    fontFamily: "'Inter', sans-serif",
                                                                    fontSize: '13px',
                                                                    fontWeight: 600,
                                                                    color: '#1a1a1a',
                                                                    margin: '0 0 4px 0',
                                                                    lineHeight: 1.3,
                                                                    whiteSpace: 'nowrap',
                                                                    overflow: 'hidden',
                                                                    textOverflow: 'ellipsis',
                                                                }}>
                                                                    {product.name}
                                                                </p>
                                                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                                    <span style={{
                                                                        display: 'inline-flex',
                                                                        alignItems: 'center',
                                                                        gap: '3px',
                                                                        color: '#e67e22',
                                                                        fontSize: '12px',
                                                                        fontWeight: 700,
                                                                        fontFamily: "'Inter', sans-serif",
                                                                    }}>
                                                                        <Star size={11} fill="#e67e22" stroke="#e67e22" />
                                                                        {product.rating}
                                                                    </span>
                                                                    <span style={{ color: '#ccc', fontSize: '12px' }}>|</span>
                                                                    <span style={{
                                                                        fontFamily: "'Inter', sans-serif",
                                                                        fontSize: '13px',
                                                                        fontWeight: 800,
                                                                        color: '#1a1a1a',
                                                                    }}>
                                                                        Rs. {product.price}
                                                                    </span>
                                                                    {product.discountPercent > 0 && (
                                                                        <span style={{
                                                                            fontFamily: "'Inter', sans-serif",
                                                                            fontSize: '11px',
                                                                            fontWeight: 700,
                                                                            color: '#e67e22',
                                                                        }}>
                                                                            {product.discountPercent}% OFF
                                                                        </span>
                                                                    )}
                                                                </div>
                                                            </div>

                                                            {/* Arrow */}
                                                            <ChevronRight size={16} color="#bbb" style={{ flexShrink: 0 }} />
                                                        </Link>
                                                    ))}
                                                </div>
                                            ) : (
                                                <div style={{
                                                    textAlign: 'center',
                                                    padding: '30px 20px',
                                                }}>
                                                    <Search size={36} color="#ddd" style={{ marginBottom: '12px' }} />
                                                    <p style={{
                                                        fontFamily: "'Inter', sans-serif",
                                                        fontSize: '14px',
                                                        color: '#999',
                                                        margin: 0,
                                                    }}>
                                                        No products found for &ldquo;{searchQuery}&rdquo;
                                                    </p>
                                                    <p style={{
                                                        fontFamily: "'Inter', sans-serif",
                                                        fontSize: '12px',
                                                        color: '#bbb',
                                                        margin: '6px 0 0',
                                                    }}>
                                                        Try searching for shampoo, serum, sunscreen...
                                                    </p>
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Right Icons */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', flexShrink: 0 }}>
                        {/* Profile */}
                        <Link
                            href={user ? '/profile' : '/auth'}
                            style={{
                                background: 'none',
                                border: 'none',
                                color: '#aaa',
                                cursor: 'pointer',
                                padding: '8px',
                                borderRadius: '6px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                transition: 'all 0.15s ease',
                                textDecoration: 'none',
                                position: 'relative',
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.color = '#fff';
                                e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.color = '#aaa';
                                e.currentTarget.style.background = 'none';
                            }}
                            aria-label="Profile"
                        >
                            {user ? (
                                <span style={{
                                    width: '22px', height: '22px', borderRadius: '50%',
                                    background: 'linear-gradient(135deg, #f5c518, #e6b800)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    fontSize: '10px', fontWeight: 800, color: '#1a1a1a',
                                    fontFamily: "'Inter', sans-serif",
                                }}>
                                    {(user.user_metadata?.full_name || user.email || 'U').charAt(0).toUpperCase()}
                                </span>
                            ) : (
                                <User size={20} />
                            )}
                        </Link>
                        {/* Cart */}
                        <Link
                            href="/cart"
                            style={{
                                background: 'none',
                                border: 'none',
                                color: '#aaa',
                                cursor: 'pointer',
                                padding: '8px',
                                borderRadius: '6px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                position: 'relative',
                                transition: 'all 0.15s ease',
                                textDecoration: 'none',
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.color = '#fff';
                                e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.color = '#aaa';
                                e.currentTarget.style.background = 'none';
                            }}
                            aria-label="Cart"
                        >
                            <ShoppingBag size={20} />
                            {totalItems > 0 && (
                                <span
                                    style={{
                                        position: 'absolute',
                                        top: '2px',
                                        right: '2px',
                                        width: '15px',
                                        height: '15px',
                                        background: '#f5c518',
                                        borderRadius: '50%',
                                        fontSize: '9px',
                                        fontWeight: 700,
                                        color: '#0a0a0b',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                    }}
                                >
                                    {totalItems > 9 ? '9+' : totalItems}
                                </span>
                            )}
                        </Link>

                        {/* Mobile Menu Toggle */}
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="mobile-menu-btn"
                            style={{
                                background: 'none',
                                border: 'none',
                                color: '#ffffff',
                                cursor: 'pointer',
                                padding: '8px',
                                display: 'none',
                            }}
                            aria-label="Menu"
                        >
                            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>

                {/* ===== ROW 3: Navigation Bar ===== */}
                <nav
                    className="desktop-nav"
                    style={{
                        background: '#1a1a1a',
                        borderTop: '1px solid #2a2a2a',
                        display: 'flex',
                        justifyContent: 'center',
                    }}
                >
                    <div
                        style={{
                            maxWidth: '1400px',
                            width: '100%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0px',
                            padding: '0 32px',
                        }}
                    >
                        {navLinks.map((link) => (
                            <div
                                key={link.name}
                                style={{ position: 'relative' }}
                                onMouseEnter={() => handleMouseEnter(link.hasDropdown ? link.name : null)}
                                onMouseLeave={handleMouseLeave}
                            >
                                <Link
                                    href={link.href}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '4px',
                                        fontSize: '13px',
                                        fontWeight: 500,
                                        color: link.highlight ? '#c9a96e' : '#ccc',
                                        padding: '10px 16px',
                                        transition: 'color 0.15s ease, background 0.15s ease',
                                        whiteSpace: 'nowrap',
                                        fontFamily: "'Inter', sans-serif",
                                        textDecoration: 'none',
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.color = '#ffffff';
                                        e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.color = link.highlight ? '#c9a96e' : '#ccc';
                                        e.currentTarget.style.background = 'none';
                                    }}
                                >
                                    {link.name}
                                    {link.hasDropdown && (
                                        <ChevronDown
                                            size={12}
                                            style={{
                                                opacity: 0.6,
                                                transition: 'transform 0.2s ease',
                                                transform: activeDropdown === link.name ? 'rotate(180deg)' : 'rotate(0deg)',
                                            }}
                                        />
                                    )}
                                </Link>

                                {/* Dropdown Menu */}
                                <AnimatePresence>
                                    {link.hasDropdown && activeDropdown === link.name && link.dropdownItems && (
                                        <motion.div
                                            initial={{ opacity: 0, y: -4 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -4 }}
                                            transition={{ duration: 0.15, ease: 'easeOut' }}
                                            style={{
                                                position: 'absolute',
                                                top: '100%',
                                                left: '0',
                                                minWidth: '210px',
                                                background: '#1d1d1d',
                                                border: '1px solid #333',
                                                borderRadius: '8px',
                                                boxShadow: '0 12px 40px rgba(0,0,0,0.5)',
                                                overflow: 'hidden',
                                                zIndex: 100,
                                                paddingTop: '4px',
                                                paddingBottom: '4px',
                                            }}
                                        >
                                            {link.dropdownItems.map((item, idx) => (
                                                <Link
                                                    key={idx}
                                                    href={item.href}
                                                    style={{
                                                        display: 'block',
                                                        padding: '10px 18px',
                                                        fontSize: '13px',
                                                        fontWeight: 400,
                                                        color: '#ccc',
                                                        textDecoration: 'none',
                                                        transition: 'all 0.12s ease',
                                                        fontFamily: "'Inter', sans-serif",
                                                    }}
                                                    onMouseEnter={(e) => {
                                                        e.currentTarget.style.color = '#ffffff';
                                                        e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
                                                        e.currentTarget.style.paddingLeft = '22px';
                                                    }}
                                                    onMouseLeave={(e) => {
                                                        e.currentTarget.style.color = '#ccc';
                                                        e.currentTarget.style.background = 'none';
                                                        e.currentTarget.style.paddingLeft = '18px';
                                                    }}
                                                >
                                                    {item.name}
                                                </Link>
                                            ))}
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ))}
                    </div>
                </nav>
            </header>

            {/* ===== Mobile Menu Overlay ===== */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        style={{
                            position: 'fixed',
                            inset: 0,
                            zIndex: 999,
                            background: 'rgba(0,0,0,0.7)',
                            backdropFilter: 'blur(8px)',
                        }}
                        onClick={() => setMobileMenuOpen(false)}
                    >
                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'tween', duration: 0.3 }}
                            onClick={(e) => e.stopPropagation()}
                            style={{
                                position: 'absolute',
                                right: 0,
                                top: 0,
                                bottom: 0,
                                width: '300px',
                                background: '#111111',
                                padding: '80px 24px 32px',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '4px',
                                overflowY: 'auto',
                            }}
                        >
                            {/* Mobile Search */}
                            <div
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    background: '#1e1e1e',
                                    borderRadius: '8px',
                                    border: '1px solid #333',
                                    padding: '0 12px',
                                    height: '40px',
                                    marginBottom: '16px',
                                }}
                            >
                                <Search size={16} style={{ color: '#888', flexShrink: 0 }} />
                                <input
                                    type="text"
                                    placeholder="Search..."
                                    style={{
                                        background: 'none',
                                        border: 'none',
                                        outline: 'none',
                                        width: '100%',
                                        fontSize: '14px',
                                        color: '#ffffff',
                                        padding: '0 10px',
                                        fontFamily: "'Inter', sans-serif",
                                    }}
                                />
                            </div>

                            {navLinks.map((link) => (
                                <MobileNavItem
                                    key={link.name}
                                    link={link}
                                    onClose={() => setMobileMenuOpen(false)}
                                />
                            ))}
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}

/* ===== Helper Components ===== */

function IconButton({ icon, label }: { icon: React.ReactNode; label: string }) {
    return (
        <button
            style={{
                background: 'none',
                border: 'none',
                color: '#aaa',
                cursor: 'pointer',
                padding: '8px',
                borderRadius: '6px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.15s ease',
            }}
            onMouseEnter={(e) => {
                e.currentTarget.style.color = '#fff';
                e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.color = '#aaa';
                e.currentTarget.style.background = 'none';
            }}
            aria-label={label}
        >
            {icon}
        </button>
    );
}

function MobileNavItem({ link, onClose }: { link: NavLink; onClose: () => void }) {
    const [open, setOpen] = useState(false);

    return (
        <div>
            <div
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    borderBottom: '1px solid #222',
                }}
            >
                <Link
                    href={link.href}
                    onClick={onClose}
                    style={{
                        flex: 1,
                        fontSize: '15px',
                        fontWeight: 500,
                        color: link.highlight ? '#c9a96e' : '#ccc',
                        padding: '14px 8px',
                        textDecoration: 'none',
                    }}
                >
                    {link.name}
                </Link>
                {link.hasDropdown && (
                    <button
                        onClick={() => setOpen(!open)}
                        style={{
                            background: 'none',
                            border: 'none',
                            color: '#888',
                            padding: '14px 8px',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                        }}
                    >
                        <ChevronDown
                            size={16}
                            style={{
                                transition: 'transform 0.2s ease',
                                transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
                            }}
                        />
                    </button>
                )}
            </div>

            <AnimatePresence>
                {open && link.dropdownItems && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        style={{ overflow: 'hidden', background: '#171717' }}
                    >
                        {link.dropdownItems.map((item, idx) => (
                            <Link
                                key={idx}
                                href={item.href}
                                onClick={onClose}
                                style={{
                                    display: 'block',
                                    fontSize: '14px',
                                    color: '#999',
                                    padding: '10px 24px',
                                    textDecoration: 'none',
                                    borderBottom: '1px solid #1e1e1e',
                                }}
                            >
                                {item.name}
                            </Link>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
