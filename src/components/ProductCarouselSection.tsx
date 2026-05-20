'use client';

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ShoppingBag, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { useCart } from '@/lib/CartContext';
import type { SectionProduct } from '@/data/homeSections';

/* ─── Props ─── */
interface ProductCarouselSectionProps {
    title: string;
    subtitle: string;
    products: SectionProduct[];
    background?: string;
    showViewAll?: boolean;
    viewAllHref?: string;
}

/* ─── Component ─── */
export default function ProductCarouselSection({
    title,
    subtitle,
    products,
    background = '#ffffff',
    showViewAll = true,
    viewAllHref = '/shop',
}: ProductCarouselSectionProps) {
    const { addToCart } = useCart();
    const scrollRef = useRef<HTMLDivElement>(null);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(true);

    /* guards */
    if (!products || products.length === 0) return null;

    const checkScroll = () => {
        if (!scrollRef.current) return;
        const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
        setCanScrollLeft(scrollLeft > 5);
        setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 5);
    };

    const scroll = (direction: 'left' | 'right') => {
        if (!scrollRef.current) return;
        const scrollAmount = scrollRef.current.clientWidth;
        scrollRef.current.scrollBy({
            left: direction === 'left' ? -scrollAmount : scrollAmount,
            behavior: 'smooth',
        });
        setTimeout(checkScroll, 350);
    };

    return (
        <section
            style={{
                background,
                padding: '48px 0 56px',
                position: 'relative',
            }}
        >
            {/* ── Header Row ── */}
            <div
                style={{
                    maxWidth: '1400px',
                    margin: '0 auto',
                    padding: '0 48px',
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    marginBottom: '28px',
                }}
            >
                <div>
                    <h2
                        style={{
                            fontFamily: "'Outfit', sans-serif",
                            fontSize: '28px',
                            fontWeight: 700,
                            color: '#1a1a1a',
                            marginBottom: '6px',
                            lineHeight: 1.2,
                        }}
                    >
                        {title}
                    </h2>
                    <p
                        style={{
                            fontFamily: "'Inter', sans-serif",
                            fontSize: '15px',
                            color: '#888',
                            fontWeight: 400,
                        }}
                    >
                        {subtitle}
                    </p>
                </div>
                {showViewAll && (
                    <Link
                        href={viewAllHref}
                        style={{
                            fontFamily: "'Inter', sans-serif",
                            fontSize: '14px',
                            fontWeight: 600,
                            color: '#ffffff',
                            background: '#1a1a1a',
                            border: 'none',
                            borderRadius: '24px',
                            padding: '10px 24px',
                            cursor: 'pointer',
                            whiteSpace: 'nowrap',
                            transition: 'all 0.2s ease',
                            textDecoration: 'none',
                            display: 'inline-block',
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.background = '#333';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.background = '#1a1a1a';
                        }}
                    >
                        View All
                    </Link>
                )}
            </div>

            {/* ── Scrollable Cards Row ── */}
            <div style={{ position: 'relative', maxWidth: '1400px', margin: '0 auto' }}>
                {/* Left Arrow */}
                {canScrollLeft && (
                    <button
                        onClick={() => scroll('left')}
                        style={{
                            position: 'absolute',
                            left: '8px',
                            top: '50%',
                            transform: 'translateY(-50%)',
                            width: '44px',
                            height: '44px',
                            borderRadius: '50%',
                            background: '#ffffff',
                            border: '1px solid #e0e0e0',
                            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            zIndex: 5,
                            transition: 'all 0.2s ease',
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.15)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
                        }}
                    >
                        <ChevronLeft size={22} color="#333" />
                    </button>
                )}

                {/* Right Arrow */}
                {canScrollRight && (
                    <button
                        onClick={() => scroll('right')}
                        style={{
                            position: 'absolute',
                            right: '8px',
                            top: '50%',
                            transform: 'translateY(-50%)',
                            width: '44px',
                            height: '44px',
                            borderRadius: '50%',
                            background: '#ffffff',
                            border: '1px solid #e0e0e0',
                            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            zIndex: 5,
                            transition: 'all 0.2s ease',
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.15)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
                        }}
                    >
                        <ChevronRight size={22} color="#333" />
                    </button>
                )}

                {/* Cards Container */}
                <div style={{ padding: '0 48px', overflow: 'hidden' }}>
                    <div
                        ref={scrollRef}
                        onScroll={checkScroll}
                        style={{
                            display: 'flex',
                            gap: '20px',
                            overflowX: 'auto',
                            scrollSnapType: 'x mandatory',
                            padding: '8px 0',
                            scrollbarWidth: 'none',
                            msOverflowStyle: 'none',
                        }}
                        className="hide-scrollbar"
                    >
                        {products.map((product) => (
                            <Link
                                key={product.id}
                                href={`/product/${product.slug}`}
                                style={{
                                    minWidth: 'calc((100% - 60px) / 4)',
                                    maxWidth: 'calc((100% - 60px) / 4)',
                                    background: '#ffffff',
                                    borderRadius: '12px',
                                    border: '1px solid #f0f0f0',
                                    overflow: 'hidden',
                                    scrollSnapAlign: 'start',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    transition: 'box-shadow 0.2s ease',
                                    cursor: 'pointer',
                                    textDecoration: 'none',
                                    color: 'inherit',
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.08)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.boxShadow = 'none';
                                }}
                            >
                                {/* ── Image Area ── */}
                                <div
                                    style={{
                                        position: 'relative',
                                        width: '100%',
                                        height: '220px',
                                        background: '#f8f6f3',
                                        overflow: 'hidden',
                                    }}
                                >
                                    <Image
                                        src={product.image}
                                        alt={product.title}
                                        fill
                                        sizes="25vw"
                                        style={{ objectFit: 'cover' }}
                                    />
                                    {/* Primary Badge */}
                                    {product.badge && (
                                        <span
                                            style={{
                                                position: 'absolute',
                                                top: '12px',
                                                left: '12px',
                                                background: product.badgeColor || '#2e7d32',
                                                color: '#ffffff',
                                                fontFamily: "'Inter', sans-serif",
                                                fontSize: '11px',
                                                fontWeight: 600,
                                                padding: '4px 10px',
                                                borderRadius: '4px',
                                                zIndex: 2,
                                            }}
                                        >
                                            {product.badge}
                                        </span>
                                    )}
                                    {/* Extra Badge (circular) */}
                                    {product.extraBadge && (
                                        <span
                                            style={{
                                                position: 'absolute',
                                                top: '12px',
                                                right: '12px',
                                                background: product.badgeColor === '#2e7d32'
                                                    ? '#e91e63'
                                                    : 'rgba(46,125,50,0.9)',
                                                color: '#ffffff',
                                                fontFamily: "'Outfit', sans-serif",
                                                fontSize: product.badgeColor ? '11px' : '9px',
                                                fontWeight: product.badgeColor ? 800 : 700,
                                                padding: '6px',
                                                borderRadius: '50%',
                                                width: product.badgeColor ? '52px' : '56px',
                                                height: product.badgeColor ? '52px' : '56px',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                textAlign: 'center',
                                                lineHeight: 1.15,
                                                zIndex: 2,
                                                whiteSpace: 'pre-line',
                                            }}
                                        >
                                            {product.extraBadge}
                                        </span>
                                    )}
                                </div>

                                {/* ── Card Content ── */}
                                <div style={{ padding: '14px 14px 16px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                                    {/* Rating */}
                                    <div
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '6px',
                                            marginBottom: '8px',
                                        }}
                                    >
                                        <span
                                            style={{
                                                display: 'inline-flex',
                                                alignItems: 'center',
                                                gap: '3px',
                                                background: '#fff8e1',
                                                padding: '3px 8px',
                                                borderRadius: '4px',
                                                fontFamily: "'Inter', sans-serif",
                                                fontSize: '12px',
                                                fontWeight: 700,
                                                color: '#e67e22',
                                            }}
                                        >
                                            <Star size={12} fill="#e67e22" stroke="#e67e22" />
                                            {product.rating}
                                        </span>
                                        <span
                                            style={{
                                                fontFamily: "'Inter', sans-serif",
                                                fontSize: '12px',
                                                color: '#999',
                                            }}
                                        >
                                            | {product.reviewCount} Reviews
                                        </span>
                                    </div>

                                    {/* Title */}
                                    <h3
                                        style={{
                                            fontFamily: "'Inter', sans-serif",
                                            fontSize: '13px',
                                            fontWeight: 600,
                                            color: '#1a1a1a',
                                            lineHeight: 1.4,
                                            marginBottom: '4px',
                                            display: '-webkit-box',
                                            WebkitLineClamp: 2,
                                            WebkitBoxOrient: 'vertical',
                                            overflow: 'hidden',
                                        }}
                                    >
                                        {product.title}
                                    </h3>

                                    {/* Description */}
                                    <p
                                        style={{
                                            fontFamily: "'Inter', sans-serif",
                                            fontSize: '11px',
                                            color: '#888',
                                            lineHeight: 1.4,
                                            marginBottom: '12px',
                                            display: '-webkit-box',
                                            WebkitLineClamp: 2,
                                            WebkitBoxOrient: 'vertical',
                                            overflow: 'hidden',
                                        }}
                                    >
                                        {product.description}
                                    </p>

                                    {/* Price Row */}
                                    <div style={{ marginTop: 'auto' }}>
                                        <div
                                            style={{
                                                display: 'flex',
                                                alignItems: 'baseline',
                                                gap: '8px',
                                                marginBottom: '2px',
                                            }}
                                        >
                                            <span
                                                style={{
                                                    fontFamily: "'Inter', sans-serif",
                                                    fontSize: '18px',
                                                    fontWeight: 800,
                                                    color: '#1a1a1a',
                                                }}
                                            >
                                                ₹{product.price}
                                            </span>
                                            {product.originalPrice != null && product.originalPrice > 0 && (
                                                <span
                                                    style={{
                                                        fontFamily: "'Inter', sans-serif",
                                                        fontSize: '13px',
                                                        color: '#bbb',
                                                        textDecoration: 'line-through',
                                                    }}
                                                >
                                                    ₹{product.originalPrice}
                                                </span>
                                            )}
                                            {product.discountPercent != null && product.discountPercent > 0 && (
                                                <span
                                                    style={{
                                                        fontFamily: "'Inter', sans-serif",
                                                        fontSize: '12px',
                                                        fontWeight: 600,
                                                        color: '#e67e22',
                                                    }}
                                                >
                                                    {product.discountPercent}% OFF
                                                </span>
                                            )}
                                        </div>

                                        {/* Coupon */}
                                        {product.couponPrice != null && product.couponCode && (
                                            <p
                                                style={{
                                                    fontFamily: "'Inter', sans-serif",
                                                    fontSize: '11px',
                                                    color: '#2e7d32',
                                                    fontWeight: 600,
                                                    marginBottom: '12px',
                                                }}
                                            >
                                                ⭐ Get it for ₹{product.couponPrice} with {product.couponCode}
                                            </p>
                                        )}

                                        {/* Add to Cart */}
                                        <button
                                            onClick={(e) => {
                                                e.preventDefault();
                                                e.stopPropagation();
                                                addToCart({
                                                    id: String(product.id),
                                                    slug: product.slug,
                                                    name: product.title,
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
                                                padding: '11px 0',
                                                fontFamily: "'Inter', sans-serif",
                                                fontSize: '13px',
                                                fontWeight: 700,
                                                letterSpacing: '0.5px',
                                                cursor: 'pointer',
                                                transition: 'all 0.2s ease',
                                                textTransform: 'uppercase',
                                            }}
                                            onMouseEnter={(e) => {
                                                e.currentTarget.style.background = '#e6b800';
                                                e.currentTarget.style.transform = 'translateY(-1px)';
                                            }}
                                            onMouseLeave={(e) => {
                                                e.currentTarget.style.background = '#f5c518';
                                                e.currentTarget.style.transform = 'translateY(0)';
                                            }}
                                        >
                                            <ShoppingBag size={15} />
                                            ADD TO CART
                                        </button>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
