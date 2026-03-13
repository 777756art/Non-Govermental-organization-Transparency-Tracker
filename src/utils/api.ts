/**
 * Impact Hub — Frontend API Service
 * All data is fetched from the real Express + MongoDB backend.
 * Base URL is proxied via Vite: /api → http://localhost:3001/api
 */

const BASE = '/api';

async function get<T>(path: string): Promise<T> {
    const res = await fetch(`${BASE}${path}`);
    const json = await res.json();
    if (!res.ok || !json.success) throw new Error(json.error || `API error ${res.status}`);
    return json.data as T;
}

async function post<T>(path: string, body: unknown): Promise<T> {
    const res = await fetch(`${BASE}${path}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
    });
    const json = await res.json();
    if (!res.ok || !json.success) throw new Error(json.error || `API error ${res.status}`);
    return json as T;
}

async function patch<T>(path: string, body: unknown): Promise<T> {
    const res = await fetch(`${BASE}${path}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
    });
    const json = await res.json();
    if (!res.ok || !json.success) throw new Error(json.error || `API error ${res.status}`);
    return json.data as T;
}

/* ── Types ──────────────────────────────────────────── */
export interface Campaign {
    _id: string;
    name: string;
    description: string;
    target: number;
    raised: number;
    donors: number;
    status: 'active' | 'completed' | 'paused';
    ngoName: string;
}

export interface Orphanage {
    _id: string;
    name: string;
    city: string;
    address: string;
    phone: string;
    email: string;
    children: number;
    capacity: number;
    rating: number;
    needs: string[];
    target: number;
    raised: number;
    urgent: boolean;
    registered: string;
    description: string;
    gradient: string;
}

export interface Festival {
    _id: string;
    name: string;
    city: string;
    venue: string;
    date: string;
    endDate: string;
    time: string;
    category: string;
    description: string;
    attendees: number;
    maxAttendees: number;
    entryFee: number | 'Free';
    charityTie: string;
    charityPercent: number;
    rating: number;
    organizer: string;
    highlights: string[];
    gradient: string;
    emoji: string;
    daysLeft: number;
}

export interface Donation {
    _id: string;
    txnId: string;
    donorName: string;
    donorPhone: string;
    campaignName?: string;
    orphanageName?: string;
    festivalName?: string;
    amount: number;
    type: 'campaign' | 'orphanage' | 'registration';
    createdAt: string;
}

export interface Stats {
    totalRaised: number;
    totalDonations: number;
    activeCampaigns: number;
    totalOrphanages: number;
    upcomingFestivals: number;
    recentDonations: Donation[];
}

/* ── API Methods ────────────────────────────────────── */

export const api = {
    /** Campaigns */
    getCampaigns: () => get<Campaign[]>('/campaigns'),

    donateToCampaign: (data: {
        campaignId: string; campaignName: string;
        donorName: string; donorPhone: string; amount: number; txnId?: string;
    }) => post<{ success: true; data: Donation }>('/donations', { ...data, type: 'campaign' }),

    /** Orphanages */
    getOrphanages: (urgentOnly = false) =>
        get<Orphanage[]>(`/orphanages${urgentOnly ? '?urgent=true' : ''}`),

    donateToOrphanage: (orphanageId: string, data: {
        donorName: string; donorPhone: string; amount: number; txnId?: string;
    }) => post<{ success: true; data: Donation; orphanage: { raised: number; target: number } }>(
        `/orphanages/${orphanageId}/donate`, data
    ),

    /** Festivals */
    getFestivals: (params?: { category?: string; search?: string }) => {
        const q = new URLSearchParams();
        if (params?.category && params.category !== 'All') q.set('category', params.category);
        if (params?.search) q.set('search', params.search);
        const qs = q.toString() ? `?${q}` : '';
        return get<Festival[]>(`/festivals${qs}`);
    },

    registerFestival: (festivalId: string, data: {
        donorName: string; donorPhone: string; donorEmail?: string; txnId?: string;
    }) => post<{ success: true; data: unknown; festival: { attendees: number; maxAttendees: number } }>(
        `/festivals/${festivalId}/register`, data
    ),

    /** Donations ledger */
    getDonations: (params?: { donorPhone?: string; campaignId?: string }) => {
        const q = new URLSearchParams(params as Record<string, string>).toString();
        return get<Donation[]>(`/donations${q ? `?${q}` : ''}`);
    },

    /** Dashboard stats */
    getStats: () => get<Stats>('/stats'),

    /** Donor profile */
    getDonor: (phone: string) =>
        fetch(`${BASE}/donor?phone=${phone}`).then(r => r.json()),

    upsertDonor: (data: { name: string; email: string; phone: string }) =>
        post<{ success: true; data: unknown }>('/donor', data),
};
