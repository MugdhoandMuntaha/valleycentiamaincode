'use client';

import Link from 'next/link';
import {
    ArrowLeft,
    Heart,
    Leaf,
    Shield,
    Sparkles,
    Users,
    TrendingUp,
    Award,
    Globe,
    ChevronRight,
} from 'lucide-react';

/* ─── Data ─── */
const stats = [
    { value: '3+', label: 'Premium Brands', icon: Award },
    { value: '50+', label: 'Curated Products', icon: Sparkles },
    { value: '1M+', label: 'Happy Customers', icon: Heart },
    { value: '4.7', label: 'Avg Rating', icon: TrendingUp },
];

const values = [
    {
        icon: Leaf,
        title: 'Clean Beauty',
        text: 'Every formula is free from harmful chemicals. We believe what you put on your body matters as much as what you put in it.',
    },
    {
        icon: Shield,
        title: 'Science-Backed',
        text: 'Our R&D lab combines cutting-edge dermatological research with potent botanicals for results you can see and feel.',
    },
    {
        icon: Users,
        title: 'Community First',
        text: 'Built with real feedback from real people. Our community of 1M+ drives every product decision we make.',
    },
    {
        icon: Globe,
        title: 'Sustainable Impact',
        text: 'From recyclable packaging to cruelty-free testing, sustainability isn\'t a buzzword — it\'s our baseline.',
    },
];

const brands = [
    {
        name: 'Bare Anatomy',
        tagline: 'Personalized hair & skin science',
        description:
            'India\'s first personalized beauty brand. Every product is tailored to your unique hair and skin profile using our proprietary diagnostic quiz.',
        color: '#c9a96e',
    },
    {
        name: 'Chemist at Play',
        tagline: 'Actives that actually work',
        description:
            'Clinical-grade active ingredients at honest prices. AHAs, BHAs, Niacinamide, Retinol — formulated for real results without the premium markup.',
        color: '#6ec9b0',
    },
    {
        name: 'Sun Scoop',
        tagline: 'Everyday sun protection, reimagined',
        description:
            'Lightweight, invisible sunscreens that you\'ll actually want to wear. No white cast, no greasiness — just broad-spectrum protection all day.',
        color: '#f5c518',
    },
];

const timeline = [
    { year: '2018', event: 'Bare Anatomy launches as India\'s first personalized hair care brand' },
    { year: '2020', event: 'Chemist at Play disrupts actives-based skincare with honest pricing' },
    { year: '2021', event: 'Sun Scoop enters the market, redefining everyday sun protection' },
    { year: '2022', event: 'Crossed 500K+ customers across all brands' },
    { year: '2023', event: 'ValleyCentia parent brand unifies the portfolio under one roof' },
    { year: '2024', event: 'Expanded to 50+ products with an average rating of 4.7 stars' },
];

export default function AboutPage() {
    return (
        <div style={{ minHeight: '100vh', background: '#fafafa' }}>
            {/* ═══ Hero ═══ */}
            <section
                style={{
                    background: 'linear-gradient(135deg, #0a0a0b 0%, #1a1a1a 50%, #1f1a12 100%)',
                    padding: '56px 0 64px',
                    position: 'relative',
                    overflow: 'hidden',
                }}
            >
                {/* Subtle glow */}
                <div
                    style={{
                        position: 'absolute',
                        top: '-40%',
                        right: '-10%',
                        width: '600px',
                        height: '600px',
                        borderRadius: '50%',
                        background: 'radial-gradient(circle, rgba(201,169,110,0.08) 0%, transparent 70%)',
                        pointerEvents: 'none',
                    }}
                />
                <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 48px', position: 'relative' }}>
                    <Link
                        href="/"
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '6px',
                            color: '#777',
                            fontFamily: "'Inter', sans-serif",
                            fontSize: '13px',
                            textDecoration: 'none',
                            marginBottom: '32px',
                            transition: 'color 0.2s',
                        }}
                        onMouseEnter={(e) => { e.currentTarget.style.color = '#fff'; }}
                        onMouseLeave={(e) => { e.currentTarget.style.color = '#777'; }}
                    >
                        <ArrowLeft size={16} />
                        Home
                    </Link>

                    <p
                        style={{
                            fontFamily: "'Inter', sans-serif",
                            fontSize: '12px',
                            fontWeight: 600,
                            letterSpacing: '2.5px',
                            textTransform: 'uppercase',
                            color: '#c9a96e',
                            marginBottom: '14px',
                        }}
                    >
                        About Us
                    </p>
                    <h1
                        style={{
                            fontFamily: "'Outfit', sans-serif",
                            fontSize: 'clamp(32px, 5vw, 52px)',
                            fontWeight: 800,
                            color: '#ffffff',
                            lineHeight: 1.15,
                            marginBottom: '20px',
                            maxWidth: '700px',
                        }}
                    >
                        Beauty rooted in <span style={{ color: '#c9a96e' }}>science</span>,<br />
                        driven by <span style={{ color: '#c9a96e' }}>purpose</span>.
                    </h1>
                    <p
                        style={{
                            fontFamily: "'Inter', sans-serif",
                            fontSize: '17px',
                            color: '#999',
                            lineHeight: 1.7,
                            maxWidth: '600px',
                        }}
                    >
                        ValleyCentia is the home of three distinct brands united by one belief: everyone deserves
                        personal care that&apos;s honest, effective, and kind to the planet.
                    </p>
                </div>
            </section>

            {/* ═══ Stats Strip ═══ */}
            <section
                style={{
                    background: '#ffffff',
                    borderBottom: '1px solid #f0f0e8',
                }}
            >
                <div
                    style={{
                        maxWidth: '1100px',
                        margin: '0 auto',
                        padding: '0 48px',
                        display: 'grid',
                        gridTemplateColumns: 'repeat(4, 1fr)',
                        gap: '0',
                    }}
                >
                    {stats.map((s, i) => (
                        <div
                            key={i}
                            style={{
                                textAlign: 'center',
                                padding: '36px 16px',
                                borderRight: i < stats.length - 1 ? '1px solid #f0f0e8' : 'none',
                            }}
                        >
                            <s.icon size={22} color="#c9a96e" style={{ marginBottom: '10px' }} />
                            <p
                                style={{
                                    fontFamily: "'Outfit', sans-serif",
                                    fontSize: '32px',
                                    fontWeight: 800,
                                    color: '#1a1a1a',
                                    lineHeight: 1,
                                    marginBottom: '4px',
                                }}
                            >
                                {s.value}
                            </p>
                            <p
                                style={{
                                    fontFamily: "'Inter', sans-serif",
                                    fontSize: '13px',
                                    color: '#888',
                                    fontWeight: 500,
                                }}
                            >
                                {s.label}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* ═══ Our Values ═══ */}
            <section style={{ padding: '72px 0' }}>
                <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 48px' }}>
                    <p
                        style={{
                            fontFamily: "'Inter', sans-serif",
                            fontSize: '12px',
                            fontWeight: 600,
                            letterSpacing: '2px',
                            textTransform: 'uppercase',
                            color: '#c9a96e',
                            marginBottom: '10px',
                        }}
                    >
                        What We Stand For
                    </p>
                    <h2
                        style={{
                            fontFamily: "'Outfit', sans-serif",
                            fontSize: '30px',
                            fontWeight: 700,
                            color: '#1a1a1a',
                            marginBottom: '40px',
                        }}
                    >
                        Our Core Values
                    </h2>
                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(2, 1fr)',
                            gap: '20px',
                        }}
                    >
                        {values.map((v, i) => (
                            <div
                                key={i}
                                style={{
                                    background: '#ffffff',
                                    border: '1px solid #f0f0e8',
                                    borderRadius: '14px',
                                    padding: '32px',
                                    transition: 'box-shadow 0.25s ease, transform 0.25s ease',
                                    cursor: 'default',
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.boxShadow = '0 8px 30px rgba(0,0,0,0.06)';
                                    e.currentTarget.style.transform = 'translateY(-3px)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.boxShadow = 'none';
                                    e.currentTarget.style.transform = 'translateY(0)';
                                }}
                            >
                                <div
                                    style={{
                                        width: '44px',
                                        height: '44px',
                                        borderRadius: '10px',
                                        background: '#faf6ee',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        marginBottom: '16px',
                                    }}
                                >
                                    <v.icon size={22} color="#c9a96e" />
                                </div>
                                <h3
                                    style={{
                                        fontFamily: "'Inter', sans-serif",
                                        fontSize: '17px',
                                        fontWeight: 700,
                                        color: '#1a1a1a',
                                        marginBottom: '8px',
                                    }}
                                >
                                    {v.title}
                                </h3>
                                <p
                                    style={{
                                        fontFamily: "'Inter', sans-serif",
                                        fontSize: '14px',
                                        color: '#777',
                                        lineHeight: 1.65,
                                    }}
                                >
                                    {v.text}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══ Our Brands ═══ */}
            <section
                style={{
                    background: 'linear-gradient(135deg, #0a0a0b 0%, #1a1a1a 100%)',
                    padding: '72px 0',
                }}
            >
                <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 48px' }}>
                    <p
                        style={{
                            fontFamily: "'Inter', sans-serif",
                            fontSize: '12px',
                            fontWeight: 600,
                            letterSpacing: '2px',
                            textTransform: 'uppercase',
                            color: '#c9a96e',
                            marginBottom: '10px',
                        }}
                    >
                        Our Portfolio
                    </p>
                    <h2
                        style={{
                            fontFamily: "'Outfit', sans-serif",
                            fontSize: '30px',
                            fontWeight: 700,
                            color: '#ffffff',
                            marginBottom: '40px',
                        }}
                    >
                        Three Brands, One Mission
                    </h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        {brands.map((b, i) => (
                            <Link
                                key={i}
                                href={`/shop?brand=${b.name.toLowerCase().replace(/ /g, '-')}`}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '28px',
                                    background: '#1d1d1d',
                                    border: '1px solid #2a2a2a',
                                    borderRadius: '14px',
                                    padding: '32px 36px',
                                    textDecoration: 'none',
                                    color: 'inherit',
                                    transition: 'border-color 0.25s ease, transform 0.25s ease',
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.borderColor = b.color;
                                    e.currentTarget.style.transform = 'translateY(-2px)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.borderColor = '#2a2a2a';
                                    e.currentTarget.style.transform = 'translateY(0)';
                                }}
                            >
                                {/* Brand initial */}
                                <div
                                    style={{
                                        width: '64px',
                                        height: '64px',
                                        borderRadius: '14px',
                                        background: `linear-gradient(135deg, ${b.color}22, ${b.color}44)`,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        flexShrink: 0,
                                    }}
                                >
                                    <span
                                        style={{
                                            fontFamily: "'Outfit', sans-serif",
                                            fontSize: '28px',
                                            fontWeight: 800,
                                            color: b.color,
                                        }}
                                    >
                                        {b.name.charAt(0)}
                                    </span>
                                </div>
                                <div style={{ flex: 1, minWidth: 0 }}>
                                    <h3
                                        style={{
                                            fontFamily: "'Outfit', sans-serif",
                                            fontSize: '20px',
                                            fontWeight: 700,
                                            color: '#ffffff',
                                            marginBottom: '4px',
                                        }}
                                    >
                                        {b.name}
                                    </h3>
                                    <p
                                        style={{
                                            fontFamily: "'Inter', sans-serif",
                                            fontSize: '12px',
                                            fontWeight: 600,
                                            color: b.color,
                                            letterSpacing: '0.5px',
                                            textTransform: 'uppercase',
                                            marginBottom: '8px',
                                        }}
                                    >
                                        {b.tagline}
                                    </p>
                                    <p
                                        style={{
                                            fontFamily: "'Inter', sans-serif",
                                            fontSize: '14px',
                                            color: '#888',
                                            lineHeight: 1.6,
                                        }}
                                    >
                                        {b.description}
                                    </p>
                                </div>
                                <ChevronRight size={20} color="#555" style={{ flexShrink: 0 }} />
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══ Our Journey ═══ */}
            <section style={{ padding: '72px 0' }}>
                <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 48px' }}>
                    <p
                        style={{
                            fontFamily: "'Inter', sans-serif",
                            fontSize: '12px',
                            fontWeight: 600,
                            letterSpacing: '2px',
                            textTransform: 'uppercase',
                            color: '#c9a96e',
                            marginBottom: '10px',
                        }}
                    >
                        Our Story
                    </p>
                    <h2
                        style={{
                            fontFamily: "'Outfit', sans-serif",
                            fontSize: '30px',
                            fontWeight: 700,
                            color: '#1a1a1a',
                            marginBottom: '40px',
                        }}
                    >
                        The Journey So Far
                    </h2>
                    <div
                        style={{
                            position: 'relative',
                            paddingLeft: '32px',
                        }}
                    >
                        {/* Vertical line */}
                        <div
                            style={{
                                position: 'absolute',
                                left: '7px',
                                top: '8px',
                                bottom: '8px',
                                width: '2px',
                                background: 'linear-gradient(180deg, #c9a96e, #e8d5b0)',
                                borderRadius: '1px',
                            }}
                        />
                        {timeline.map((item, i) => (
                            <div
                                key={i}
                                style={{
                                    position: 'relative',
                                    marginBottom: i < timeline.length - 1 ? '28px' : '0',
                                }}
                            >
                                {/* Dot */}
                                <div
                                    style={{
                                        position: 'absolute',
                                        left: '-28px',
                                        top: '6px',
                                        width: '12px',
                                        height: '12px',
                                        borderRadius: '50%',
                                        background: '#c9a96e',
                                        border: '3px solid #faf6ee',
                                        boxShadow: '0 0 0 2px #c9a96e',
                                    }}
                                />
                                <span
                                    style={{
                                        fontFamily: "'Outfit', sans-serif",
                                        fontSize: '14px',
                                        fontWeight: 800,
                                        color: '#c9a96e',
                                        marginRight: '12px',
                                    }}
                                >
                                    {item.year}
                                </span>
                                <span
                                    style={{
                                        fontFamily: "'Inter', sans-serif",
                                        fontSize: '15px',
                                        color: '#555',
                                        lineHeight: 1.6,
                                    }}
                                >
                                    {item.event}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══ CTA ═══ */}
            <section
                style={{
                    background: 'linear-gradient(135deg, #1a1a1a 0%, #2a2218 100%)',
                    padding: '64px 0',
                    textAlign: 'center',
                }}
            >
                <div style={{ maxWidth: '600px', margin: '0 auto', padding: '0 32px' }}>
                    <h2
                        style={{
                            fontFamily: "'Outfit', sans-serif",
                            fontSize: '28px',
                            fontWeight: 700,
                            color: '#ffffff',
                            marginBottom: '12px',
                        }}
                    >
                        Join the ValleyCentia family
                    </h2>
                    <p
                        style={{
                            fontFamily: "'Inter', sans-serif",
                            fontSize: '15px',
                            color: '#888',
                            marginBottom: '28px',
                            lineHeight: 1.6,
                        }}
                    >
                        Whether you&apos;re shopping our products or exploring a career with us, we&apos;d love to
                        have you.
                    </p>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
                        <Link
                            href="/shop"
                            style={{
                                fontFamily: "'Inter', sans-serif",
                                fontSize: '14px',
                                fontWeight: 700,
                                color: '#1a1a1a',
                                background: '#f5c518',
                                padding: '13px 32px',
                                borderRadius: '28px',
                                textDecoration: 'none',
                                transition: 'background 0.2s ease, transform 0.2s ease',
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
                            Shop Now
                        </Link>
                        <Link
                            href="/careers"
                            style={{
                                fontFamily: "'Inter', sans-serif",
                                fontSize: '14px',
                                fontWeight: 700,
                                color: '#ffffff',
                                background: 'transparent',
                                padding: '13px 32px',
                                borderRadius: '28px',
                                border: '1px solid #444',
                                textDecoration: 'none',
                                transition: 'border-color 0.2s ease, transform 0.2s ease',
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.borderColor = '#c9a96e';
                                e.currentTarget.style.transform = 'translateY(-1px)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.borderColor = '#444';
                                e.currentTarget.style.transform = 'translateY(0)';
                            }}
                        >
                            View Careers
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
