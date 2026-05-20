'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface BrandCard {
    id: number;
    name: string;
    tagline: string;
    image: string;
    background: string;
    nameStyle?: React.CSSProperties;
}

interface BrandsThatLeadProps {
    brands?: BrandCard[];
}

const defaultBrands: BrandCard[] = [
    {
        id: 1,
        name: 'BARE ANATOMY',
        tagline: 'Science-Backed Hair Care',
        image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&q=80',
        background: 'linear-gradient(135deg, #b8e0d2 0%, #d4edda 50%, #c9e4dc 100%)',
        nameStyle: { letterSpacing: '4px', fontSize: '18px' },
    },
    {
        id: 2,
        name: 'Chemist at Play',
        tagline: 'Ceramide-Based Skin Care',
        image: 'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=400&q=80',
        background: 'linear-gradient(135deg, #e8b4f8 0%, #d9a3f0 50%, #c98de8 100%)',
        nameStyle: { fontFamily: "'Outfit', sans-serif", fontSize: '20px', fontStyle: 'italic', fontWeight: 700 },
    },
    {
        id: 3,
        name: 'Sun Scoop',
        tagline: 'Clinically Certified Sunscreens',
        image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=400&q=80',
        background: 'linear-gradient(135deg, #f5e642 0%, #f0d800 50%, #e6cc00 100%)',
        nameStyle: { fontFamily: "'Outfit', sans-serif", fontSize: '22px', fontWeight: 800 },
    },
    {
        id: 4,
        name: 'VINCI',
        tagline: 'Aromatic Bath & Body',
        image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=400&q=80',
        background: 'linear-gradient(135deg, #c4a882 0%, #b89b72 50%, #a88d65 100%)',
        nameStyle: { fontFamily: "'Outfit', sans-serif", fontSize: '24px', fontWeight: 300, letterSpacing: '6px' },
    },
];

export default function BrandsThatLead({ brands: propBrands }: BrandsThatLeadProps) {
    const brands = propBrands && propBrands.length > 0 ? propBrands : defaultBrands;
    return (
        <section
            style={{
                background: '#f0efed',
                padding: '48px 0 56px',
            }}
        >
            {/* Header */}
            <div
                style={{
                    maxWidth: '1400px',
                    margin: '0 auto',
                    padding: '0 48px',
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
                    Brands That Lead
                </h2>
                <p
                    style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: '15px',
                        color: '#888',
                        fontWeight: 400,
                    }}
                >
                    The powerhouses behind your favourites
                </p>
            </div>

            {/* Brand Cards Grid */}
            <div
                style={{
                    maxWidth: '1400px',
                    margin: '0 auto',
                    padding: '0 48px',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(4, 1fr)',
                    gap: '16px',
                }}
            >
                {brands.map((brand) => (
                    <Link
                        key={brand.id}
                        href="/shop"
                        style={{
                            position: 'relative',
                            display: 'block',
                            borderRadius: '14px',
                            overflow: 'hidden',
                            background: brand.background,
                            height: '180px',
                            textDecoration: 'none',
                            transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-3px)';
                            e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.12)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = 'none';
                        }}
                    >
                        {/* Model/Product Image - Left Side */}
                        <div
                            style={{
                                position: 'absolute',
                                left: 0,
                                top: 0,
                                width: '50%',
                                height: '100%',
                            }}
                        >
                            <Image
                                src={brand.image}
                                alt={brand.name}
                                fill
                                sizes="25vw"
                                style={{
                                    objectFit: 'cover',
                                    objectPosition: 'center top',
                                }}
                            />
                        </div>

                        {/* Brand Info - Right Side */}
                        <div
                            style={{
                                position: 'absolute',
                                right: '16px',
                                top: '50%',
                                transform: 'translateY(-50%)',
                                width: '45%',
                                textAlign: 'center',
                            }}
                        >
                            <h3
                                style={{
                                    fontFamily: "'Inter', sans-serif",
                                    fontSize: '16px',
                                    fontWeight: 700,
                                    color: '#1a1512',
                                    marginBottom: '4px',
                                    lineHeight: 1.2,
                                    ...brand.nameStyle,
                                }}
                            >
                                {brand.name}
                            </h3>
                            <p
                                style={{
                                    fontFamily: "'Inter', sans-serif",
                                    fontSize: '11px',
                                    color: '#4a3f35',
                                    fontWeight: 400,
                                    lineHeight: 1.3,
                                }}
                            >
                                {brand.tagline}
                            </p>
                        </div>

                        {/* Products Link */}
                        <div
                            style={{
                                position: 'absolute',
                                bottom: '14px',
                                left: '50%',
                                transform: 'translateX(-50%)',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '4px',
                                background: 'rgba(255,255,255,0.85)',
                                backdropFilter: 'blur(4px)',
                                padding: '6px 14px',
                                borderRadius: '20px',
                            }}
                        >
                            <span
                                style={{
                                    fontFamily: "'Inter', sans-serif",
                                    fontSize: '12px',
                                    fontWeight: 600,
                                    color: '#1a1a1a',
                                }}
                            >
                                Products
                            </span>
                            <span style={{ fontSize: '12px', color: '#1a1a1a' }}>↗</span>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
}
