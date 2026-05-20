'use client';

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ShoppingBag, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { useCart } from '@/lib/CartContext';

interface TransformationCard {
    id: number;
    slug: string;
    beforeImage: string;
    afterImage: string;
    productThumb: string;
    productName: string;
    rating: number;
    reviewCount: string;
    price: number;
    originalPrice: number;
    discountPercent: number;
}

const transformations: TransformationCard[] = [
    {
        id: 1,
        slug: 'rosemary-rice-water-spray',
        beforeImage: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=300&q=80',
        afterImage: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=300&q=80',
        productThumb: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=100&q=80',
        productName: 'Advanced Hair Growth Serum with Redensyl...',
        rating: 4.82,
        reviewCount: '1.2K',
        price: 849,
        originalPrice: 0,
        discountPercent: 0,
    },
    {
        id: 2,
        slug: 'exfoliating-body-wash',
        beforeImage: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=300&q=80',
        afterImage: 'https://images.unsplash.com/photo-1612817288484-6f916006741a?w=300&q=80',
        productThumb: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=100&q=80',
        productName: 'Exfoliating Body Wash with Lactic Acid &...',
        rating: 4.67,
        reviewCount: '2.9K',
        price: 359,
        originalPrice: 399,
        discountPercent: 10,
    },
    {
        id: 3,
        slug: 'anti-dandruff-shampoo',
        beforeImage: 'https://images.unsplash.com/photo-1526947425960-945c6e72858f?w=300&q=80',
        afterImage: 'https://images.unsplash.com/photo-1580870069867-74c57ee1bb07?w=300&q=80',
        productThumb: 'https://images.unsplash.com/photo-1526947425960-945c6e72858f?w=100&q=80',
        productName: 'Rosemary & Rice Water Hair Growth...',
        rating: 4.78,
        reviewCount: '904',
        price: 375,
        originalPrice: 399,
        discountPercent: 6,
    },
    {
        id: 4,
        slug: 'salicylic-acid-face-wash',
        beforeImage: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=300&q=80',
        afterImage: 'https://images.unsplash.com/photo-1585232004423-244e0e6904e3?w=300&q=80',
        productThumb: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=100&q=80',
        productName: 'Anti Dandruff Shampoo with Salicy...',
        rating: 4.66,
        reviewCount: '1.4K',
        price: 445,
        originalPrice: 499,
        discountPercent: 9,
    },
    {
        id: 5,
        slug: 'vitamin-c-brightening-serum',
        beforeImage: 'https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=300&q=80',
        afterImage: 'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=300&q=80',
        productThumb: 'https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=100&q=80',
        productName: 'Vitamin C Brightening Face Serum...',
        rating: 4.74,
        reviewCount: '680',
        price: 499,
        originalPrice: 599,
        discountPercent: 17,
    },
];

export default function VisibleChange() {
    const { addToCart } = useCart();
    const scrollRef = useRef<HTMLDivElement>(null);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(true);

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
                background: '#f0efed',
                padding: '48px 0 56px',
                position: 'relative',
            }}
        >
            {/* Header - Centered */}
            <div
                style={{
                    maxWidth: '1400px',
                    margin: '0 auto',
                    padding: '0 48px',
                    textAlign: 'center',
                    marginBottom: '28px',
                }}
            >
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
                    Visible Change. Real Stories
                </h2>
                <p
                    style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: '15px',
                        color: '#888',
                        fontWeight: 400,
                    }}
                >
                    Because results speak louder than claims
                </p>
            </div>

            {/* Scrollable Cards Row */}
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
                        {transformations.map((item) => (
                            <Link
                                key={item.id}
                                href={`/product/${item.slug}`}
                                style={{
                                    minWidth: 'calc((100% - 60px) / 4)',
                                    maxWidth: 'calc((100% - 60px) / 4)',
                                    background: '#ffffff',
                                    borderRadius: '14px',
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
                                    e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.boxShadow = 'none';
                                }}
                            >
                                {/* Before / After Image Area */}
                                <div
                                    style={{
                                        position: 'relative',
                                        width: '100%',
                                        height: '160px',
                                        display: 'flex',
                                    }}
                                >
                                    {/* Before - Day 1 */}
                                    <div style={{ position: 'relative', width: '50%', height: '100%' }}>
                                        <Image
                                            src={item.beforeImage}
                                            alt="Day 1"
                                            fill
                                            sizes="15vw"
                                            style={{ objectFit: 'cover' }}
                                        />
                                        <span
                                            style={{
                                                position: 'absolute',
                                                top: '8px',
                                                left: '8px',
                                                background: 'rgba(0,0,0,0.55)',
                                                color: '#ffffff',
                                                fontFamily: "'Inter', sans-serif",
                                                fontSize: '10px',
                                                fontWeight: 600,
                                                padding: '3px 8px',
                                                borderRadius: '10px',
                                                zIndex: 2,
                                            }}
                                        >
                                            Day 1
                                        </span>
                                    </div>
                                    {/* After - Day 30 */}
                                    <div style={{ position: 'relative', width: '50%', height: '100%' }}>
                                        <Image
                                            src={item.afterImage}
                                            alt="Day 30"
                                            fill
                                            sizes="15vw"
                                            style={{ objectFit: 'cover' }}
                                        />
                                        <span
                                            style={{
                                                position: 'absolute',
                                                top: '8px',
                                                right: '8px',
                                                background: 'rgba(0,0,0,0.55)',
                                                color: '#ffffff',
                                                fontFamily: "'Inter', sans-serif",
                                                fontSize: '10px',
                                                fontWeight: 600,
                                                padding: '3px 8px',
                                                borderRadius: '10px',
                                                zIndex: 2,
                                            }}
                                        >
                                            Day 30
                                        </span>
                                    </div>
                                </div>

                                {/* Bottom Info Row */}
                                <div
                                    style={{
                                        padding: '12px 14px 14px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '10px',
                                    }}
                                >
                                    {/* Product Thumbnail */}
                                    <div
                                        style={{
                                            width: '38px',
                                            height: '38px',
                                            borderRadius: '50%',
                                            overflow: 'hidden',
                                            border: '2px solid #f0f0f0',
                                            flexShrink: 0,
                                            position: 'relative',
                                        }}
                                    >
                                        <Image
                                            src={item.productThumb}
                                            alt={item.productName}
                                            fill
                                            sizes="38px"
                                            style={{ objectFit: 'cover' }}
                                        />
                                    </div>

                                    {/* Product Details */}
                                    <div style={{ flex: 1, minWidth: 0 }}>
                                        <p
                                            style={{
                                                fontFamily: "'Inter', sans-serif",
                                                fontSize: '11px',
                                                fontWeight: 600,
                                                color: '#1a1a1a',
                                                whiteSpace: 'nowrap',
                                                overflow: 'hidden',
                                                textOverflow: 'ellipsis',
                                                marginBottom: '3px',
                                            }}
                                        >
                                            {item.productName}
                                        </p>
                                        <div
                                            style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '4px',
                                                marginBottom: '3px',
                                            }}
                                        >
                                            <span
                                                style={{
                                                    display: 'inline-flex',
                                                    alignItems: 'center',
                                                    gap: '2px',
                                                    fontFamily: "'Inter', sans-serif",
                                                    fontSize: '11px',
                                                    fontWeight: 700,
                                                    color: '#e67e22',
                                                }}
                                            >
                                                <Star size={10} fill="#e67e22" stroke="#e67e22" />
                                                {item.rating}
                                            </span>
                                            <span
                                                style={{
                                                    fontFamily: "'Inter', sans-serif",
                                                    fontSize: '10px',
                                                    color: '#999',
                                                }}
                                            >
                                                | {item.reviewCount} Reviews
                                            </span>
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
                                            <span
                                                style={{
                                                    fontFamily: "'Inter', sans-serif",
                                                    fontSize: '14px',
                                                    fontWeight: 800,
                                                    color: '#1a1a1a',
                                                }}
                                            >
                                                ₹{item.price}
                                            </span>
                                            {item.originalPrice > 0 && (
                                                <span
                                                    style={{
                                                        fontFamily: "'Inter', sans-serif",
                                                        fontSize: '11px',
                                                        color: '#bbb',
                                                        textDecoration: 'line-through',
                                                    }}
                                                >
                                                    ₹{item.originalPrice}
                                                </span>
                                            )}
                                            {item.discountPercent > 0 && (
                                                <span
                                                    style={{
                                                        fontFamily: "'Inter', sans-serif",
                                                        fontSize: '10px',
                                                        fontWeight: 700,
                                                        color: '#e67e22',
                                                    }}
                                                >
                                                    {item.discountPercent}% OFF
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    {/* Shopping Bag Icon */}
                                    <button
                                        onClick={(e) => {
                                            e.preventDefault();
                                            e.stopPropagation();
                                            addToCart({
                                                id: String(item.id),
                                                slug: item.slug,
                                                name: item.productName,
                                                image: item.productThumb,
                                                price: item.price,
                                                originalPrice: item.originalPrice,
                                            });
                                        }}
                                        style={{
                                            width: '36px',
                                            height: '36px',
                                            borderRadius: '50%',
                                            border: '1px solid #e0e0e0',
                                            background: '#ffffff',
                                            cursor: 'pointer',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            flexShrink: 0,
                                            transition: 'all 0.2s ease',
                                        }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.background = '#f5c518';
                                            e.currentTarget.style.borderColor = '#f5c518';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.background = '#ffffff';
                                            e.currentTarget.style.borderColor = '#e0e0e0';
                                        }}
                                    >
                                        <ShoppingBag size={16} color="#333" />
                                    </button>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
