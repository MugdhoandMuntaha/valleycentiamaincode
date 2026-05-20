'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
    User, Mail, Package, ShoppingBag, Heart, LogOut,
    MapPin, Loader2, Check, Edit3, Shield, Phone, Save,
} from 'lucide-react';
import { useAuth } from '@/lib/AuthContext';
import { useCart } from '@/lib/CartContext';
import { useWishlist } from '@/lib/WishlistContext';


export default function ProfilePage() {
    const { user, role, profile, loading, signOut, updateProfile } = useAuth();
    const { totalItems } = useCart();
    const { wishlistCount } = useWishlist();
    const router = useRouter();

    /* ===== Editable fields ===== */
    const [editingName, setEditingName] = useState(false);
    const [editingPhone, setEditingPhone] = useState(false);
    const [displayName, setDisplayName] = useState('');
    const [phone, setPhone] = useState('');
    const [saving, setSaving] = useState(false);
    const [saveMsg, setSaveMsg] = useState('');

    /* ===== Redirect if not logged in ===== */
    useEffect(() => {
        if (!loading && !user) {
            router.push('/auth');
        }
    }, [user, loading, router]);

    /* ===== Populate local state from Supabase profile ===== */
    useEffect(() => {
        if (profile) {
            setDisplayName(
                profile.display_name || profile.full_name || user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'User'
            );
            setPhone(profile.phone || '');
        } else if (user) {
            setDisplayName(user.user_metadata?.full_name || user.email?.split('@')[0] || 'User');
            setPhone('');
        }
    }, [profile, user]);

    /* ===== Save helpers ===== */
    const handleSaveName = async () => {
        setSaving(true);
        const { error } = await updateProfile({ display_name: displayName, full_name: displayName });
        setEditingName(false);
        setSaving(false);
        if (error) {
            setSaveMsg('Failed to save');
        } else {
            setSaveMsg('Saved!');
        }
        setTimeout(() => setSaveMsg(''), 2000);
    };

    const handleSavePhone = async () => {
        setSaving(true);
        const { error } = await updateProfile({ phone });
        setEditingPhone(false);
        setSaving(false);
        if (error) {
            setSaveMsg('Failed to save');
        } else {
            setSaveMsg('Saved!');
        }
        setTimeout(() => setSaveMsg(''), 2000);
    };

    const handleSignOut = async () => {
        await signOut();
        router.push('/');
    };

    if (loading || !user) {
        return (
            <div style={{
                minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: '#f8f8f5',
            }}>
                <Loader2 size={32} color="#f5c518" className="spin" />
            </div>
        );
    }

    const initials = (displayName || user.email || 'U')
        .split(' ')
        .map((w: string) => w[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);

    /* ===== Stats ===== */
    const stats = [
        { icon: Package, label: 'Orders', value: 0, color: '#1976d2' },
        { icon: ShoppingBag, label: 'In Cart', value: totalItems, color: '#e67e22' },
        { icon: Heart, label: 'Wishlist', value: wishlistCount, color: '#ef4444' },
    ];

    return (
        <div style={{ minHeight: '80vh', background: '#f8f8f5', fontFamily: "'Inter', sans-serif" }}>
            {/* Hero Banner */}
            <div style={{
                background: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)',
                padding: '48px 24px 80px',
            }}>
                <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
                    {/* Avatar */}
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.4 }}
                        style={{
                            width: '90px', height: '90px', borderRadius: '50%',
                            background: 'linear-gradient(135deg, #f5c518, #e6b800)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            margin: '0 auto 16px', fontSize: '28px', fontWeight: 800,
                            color: '#1a1a1a', fontFamily: "'Outfit', sans-serif",
                            boxShadow: '0 4px 20px rgba(245,197,24,0.3)',
                        }}
                    >
                        {initials}
                    </motion.div>

                    {/* Name (editable) */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '6px' }}>
                        {editingName ? (
                            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                                <input
                                    value={displayName}
                                    onChange={(e) => setDisplayName(e.target.value)}
                                    autoFocus
                                    style={{
                                        background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)',
                                        borderRadius: '8px', padding: '8px 14px', color: '#fff',
                                        fontSize: '20px', fontWeight: 700, fontFamily: "'Outfit', sans-serif",
                                        outline: 'none', textAlign: 'center', width: '220px',
                                    }}
                                    onKeyDown={(e) => e.key === 'Enter' && handleSaveName()}
                                />
                                <button onClick={handleSaveName} disabled={saving} style={{
                                    background: '#f5c518', border: 'none', borderRadius: '6px',
                                    padding: '8px 10px', cursor: 'pointer', display: 'flex',
                                    opacity: saving ? 0.5 : 1,
                                }}>
                                    {saving ? <Loader2 size={16} className="spin" /> : <Check size={16} color="#1a1a1a" />}
                                </button>
                            </div>
                        ) : (
                            <>
                                <h1 style={{
                                    fontFamily: "'Outfit', sans-serif", fontSize: '24px', fontWeight: 700,
                                    color: '#fff', margin: 0,
                                }}>
                                    {displayName}
                                    {saveMsg && <span style={{ color: saveMsg === 'Saved!' ? '#2e7d32' : '#ef4444', fontSize: '14px', marginLeft: '8px' }}>{saveMsg}</span>}
                                </h1>
                                <button onClick={() => setEditingName(true)} style={{
                                    background: 'none', border: 'none', cursor: 'pointer',
                                    color: 'rgba(255,255,255,0.5)', padding: '4px', display: 'flex',
                                }}>
                                    <Edit3 size={14} />
                                </button>
                            </>
                        )}
                    </div>
                    <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.5)', margin: 0 }}>
                        {user.email}
                    </p>
                </div>
            </div>

            {/* Content */}
            <div style={{ maxWidth: '900px', margin: '-40px auto 0', padding: '0 24px 64px' }}>
                {/* Stats Cards */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '28px' }}>
                    {stats.map((stat) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.1 }}
                            style={{
                                background: '#fff', borderRadius: '14px', padding: '20px',
                                border: '1px solid #f0f0f0', textAlign: 'center',
                                boxShadow: '0 2px 10px rgba(0,0,0,0.04)',
                            }}
                        >
                            <stat.icon size={22} color={stat.color} style={{ marginBottom: '8px' }} />
                            <div style={{ fontSize: '26px', fontWeight: 800, color: '#1a1a1a', lineHeight: 1 }}>
                                {stat.value}
                            </div>
                            <div style={{ fontSize: '13px', color: '#999', marginTop: '4px', fontWeight: 500 }}>
                                {stat.label}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Account Details */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.2 }}
                    style={{
                        background: '#fff', borderRadius: '16px', padding: '24px 28px',
                        border: '1px solid #f0f0f0', marginBottom: '20px',
                        boxShadow: '0 2px 10px rgba(0,0,0,0.04)',
                    }}
                >
                    <h2 style={{
                        fontFamily: "'Outfit', sans-serif", fontSize: '18px', fontWeight: 700,
                        color: '#1a1a1a', marginBottom: '20px',
                    }}>
                        Account Details
                    </h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        {/* Name */}
                        <div style={{
                            display: 'flex', alignItems: 'center', gap: '14px',
                            padding: '12px 16px', background: '#fafafa', borderRadius: '10px',
                        }}>
                            <User size={18} color="#aaa" />
                            <div style={{ flex: 1 }}>
                                <div style={{ fontSize: '11px', fontWeight: 600, color: '#aaa', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                                    Name
                                </div>
                                <div style={{ fontSize: '14px', fontWeight: 500, color: '#1a1a1a', marginTop: '2px' }}>
                                    {displayName}
                                </div>
                            </div>
                            <button onClick={() => setEditingName(true)} style={{
                                background: 'none', border: 'none', cursor: 'pointer', color: '#aaa', padding: '4px',
                            }}>
                                <Edit3 size={14} />
                            </button>
                        </div>

                        {/* Email */}
                        <div style={{
                            display: 'flex', alignItems: 'center', gap: '14px',
                            padding: '12px 16px', background: '#fafafa', borderRadius: '10px',
                        }}>
                            <Mail size={18} color="#aaa" />
                            <div>
                                <div style={{ fontSize: '11px', fontWeight: 600, color: '#aaa', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                                    Email
                                </div>
                                <div style={{ fontSize: '14px', fontWeight: 500, color: '#1a1a1a', marginTop: '2px' }}>
                                    {user.email}
                                </div>
                            </div>
                        </div>

                        {/* Phone (editable) */}
                        <div style={{
                            display: 'flex', alignItems: 'center', gap: '14px',
                            padding: '12px 16px', background: '#fafafa', borderRadius: '10px',
                        }}>
                            <Phone size={18} color="#aaa" />
                            <div style={{ flex: 1 }}>
                                <div style={{ fontSize: '11px', fontWeight: 600, color: '#aaa', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                                    Phone
                                </div>
                                {editingPhone ? (
                                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginTop: '4px' }}>
                                        <input
                                            value={phone}
                                            onChange={(e) => setPhone(e.target.value)}
                                            placeholder="+880 1XXX-XXXXXX"
                                            autoFocus
                                            style={{
                                                background: '#fff', border: '1px solid #e0e0e0',
                                                borderRadius: '6px', padding: '6px 10px', color: '#1a1a1a',
                                                fontSize: '14px', fontWeight: 500, outline: 'none', width: '180px',
                                            }}
                                            onKeyDown={(e) => e.key === 'Enter' && handleSavePhone()}
                                        />
                                        <button onClick={handleSavePhone} disabled={saving} style={{
                                            background: '#f5c518', border: 'none', borderRadius: '6px',
                                            padding: '6px 8px', cursor: 'pointer', display: 'flex',
                                            opacity: saving ? 0.5 : 1,
                                        }}>
                                            {saving ? <Loader2 size={14} className="spin" /> : <Save size={14} color="#1a1a1a" />}
                                        </button>
                                    </div>
                                ) : (
                                    <div style={{ fontSize: '14px', fontWeight: 500, color: phone ? '#1a1a1a' : '#bbb', marginTop: '2px' }}>
                                        {phone || 'Not set'}
                                    </div>
                                )}
                            </div>
                            {!editingPhone && (
                                <button onClick={() => setEditingPhone(true)} style={{
                                    background: 'none', border: 'none', cursor: 'pointer', color: '#aaa', padding: '4px',
                                }}>
                                    <Edit3 size={14} />
                                </button>
                            )}
                        </div>

                        {/* Address */}
                        <div style={{
                            display: 'flex', alignItems: 'center', gap: '14px',
                            padding: '12px 16px', background: '#fafafa', borderRadius: '10px',
                        }}>
                            <MapPin size={18} color="#aaa" />
                            <div>
                                <div style={{ fontSize: '11px', fontWeight: 600, color: '#aaa', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                                    Address
                                </div>
                                <div style={{ fontSize: '14px', fontWeight: 500, color: '#bbb', marginTop: '2px' }}>
                                    Not set — add in checkout
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Recent Orders */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.3 }}
                    style={{
                        background: '#fff', borderRadius: '16px', padding: '24px 28px',
                        border: '1px solid #f0f0f0', marginBottom: '20px',
                        boxShadow: '0 2px 10px rgba(0,0,0,0.04)',
                    }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
                        <h2 style={{
                            fontFamily: "'Outfit', sans-serif", fontSize: '18px', fontWeight: 700,
                            color: '#1a1a1a', margin: 0,
                        }}>
                            Recent Orders
                        </h2>
                    </div>
                    <div style={{
                        display: 'flex', flexDirection: 'column', alignItems: 'center',
                        padding: '32px 16px', color: '#999',
                    }}>
                        <Package size={36} style={{ marginBottom: '12px', opacity: 0.4 }} />
                        <p style={{ fontSize: '14px', fontWeight: 600, color: '#666', margin: '0 0 4px' }}>
                            No orders yet
                        </p>
                        <p style={{ fontSize: '12px', margin: '0 0 12px' }}>
                            Your order history will appear here
                        </p>
                        <Link href="/shop" style={{
                            fontSize: '13px', fontWeight: 600, color: '#e67e22',
                            textDecoration: 'none',
                        }}>
                            Start Shopping →
                        </Link>
                    </div>
                </motion.div>

                {/* Quick Actions */}
                <div style={{ display: 'grid', gridTemplateColumns: role === 'admin' ? '1fr 1fr 1fr' : '1fr 1fr', gap: '12px' }}>
                    {role === 'admin' && (
                        <Link href="/admin" style={{
                            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
                            background: 'linear-gradient(135deg, #1a1a1a, #2d2d2d)', border: '1.5px solid #333', borderRadius: '12px',
                            padding: '14px', fontSize: '14px', fontWeight: 600, color: '#f5c518',
                            textDecoration: 'none', transition: 'all 0.2s',
                        }}
                            onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#f5c518'; }}
                            onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#333'; }}
                        >
                            <Shield size={16} /> Admin Dashboard
                        </Link>
                    )}
                    <Link href="/cart" style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
                        background: '#fff', border: '1.5px solid #f0f0f0', borderRadius: '12px',
                        padding: '14px', fontSize: '14px', fontWeight: 600, color: '#1a1a1a',
                        textDecoration: 'none', transition: 'all 0.2s',
                    }}
                        onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#f5c518'; e.currentTarget.style.background = '#fffdf0'; }}
                        onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#f0f0f0'; e.currentTarget.style.background = '#fff'; }}
                    >
                        <ShoppingBag size={16} /> View Cart
                    </Link>
                    <button onClick={handleSignOut} style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
                        background: '#fff', border: '1.5px solid #f0f0f0', borderRadius: '12px',
                        padding: '14px', fontSize: '14px', fontWeight: 600, color: '#ef4444',
                        cursor: 'pointer', transition: 'all 0.2s', fontFamily: "'Inter', sans-serif",
                    }}
                        onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#ef4444'; e.currentTarget.style.background = '#fef2f2'; }}
                        onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#f0f0f0'; e.currentTarget.style.background = '#fff'; }}
                    >
                        <LogOut size={16} /> Sign Out
                    </button>
                </div>
            </div>
        </div>
    );
}
