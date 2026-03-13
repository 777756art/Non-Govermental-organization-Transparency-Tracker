const mongoose = require('mongoose');

/* ─── Donor ─────────────────────────────────────────────── */
const donorSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    phone: { type: String, required: true },          // 10-digit Indian mobile
    totalDonated: { type: Number, default: 0 },
    impactScore: { type: Number, default: 0 },
    level: { type: String, default: 'New Supporter' },
    badges: [String],
}, { timestamps: true });

/* ─── Campaign ───────────────────────────────────────────── */
const campaignSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String, default: '' },
    target: { type: Number, required: true },
    raised: { type: Number, default: 0 },
    donors: { type: Number, default: 0 },
    status: { type: String, enum: ['active', 'completed', 'paused'], default: 'active' },
    ngoName: { type: String, default: 'Impact Hub NGO' },
    imageUrl: { type: String, default: '' },
}, { timestamps: true });

/* ─── Donation ───────────────────────────────────────────── */
const donationSchema = new mongoose.Schema({
    txnId: { type: String, unique: true },
    donor: { type: mongoose.Schema.Types.ObjectId, ref: 'Donor' },
    donorName: String,
    donorPhone: String,
    campaignId: { type: mongoose.Schema.Types.ObjectId, ref: 'Campaign' },
    campaignName: String,
    orphanageId: { type: mongoose.Schema.Types.ObjectId, ref: 'Orphanage' },
    orphanageName: String,
    festivalId: { type: mongoose.Schema.Types.ObjectId, ref: 'Festival' },
    festivalName: String,
    amount: { type: Number, required: true },
    type: { type: String, enum: ['campaign', 'orphanage', 'registration'], default: 'campaign' },
    smsStatus: { type: String, enum: ['sent', 'failed', 'skipped'], default: 'skipped' },
}, { timestamps: true });

/* ─── Orphanage ──────────────────────────────────────────── */
const orphanageSchema = new mongoose.Schema({
    name: { type: String, required: true },
    city: { type: String, required: true },
    address: { type: String, default: '' },
    phone: { type: String, default: '' },
    email: { type: String, default: '' },
    children: { type: Number, default: 0 },
    capacity: { type: Number, default: 0 },
    rating: { type: Number, default: 4.5, min: 0, max: 5 },
    needs: [String],
    target: { type: Number, default: 100000 },
    raised: { type: Number, default: 0 },
    urgent: { type: Boolean, default: false },
    registered: { type: String, default: '' },  // registration number
    description: { type: String, default: '' },
    gradient: { type: String, default: 'from-rose-500 to-pink-600' },
}, { timestamps: true });

/* ─── Festival ───────────────────────────────────────────── */
const festivalSchema = new mongoose.Schema({
    name: { type: String, required: true },
    city: { type: String, required: true },
    venue: { type: String, default: '' },
    date: { type: String, required: true },
    endDate: { type: String, default: '' },
    time: { type: String, default: '' },
    category: { type: String, enum: ['Cultural', 'Religious', 'Music', 'Food', 'Charity', 'Sports'], default: 'Cultural' },
    description: { type: String, default: '' },
    attendees: { type: Number, default: 0 },
    maxAttendees: { type: Number, default: 1000 },
    entryFee: { type: mongoose.Schema.Types.Mixed, default: 'Free' }, // number or 'Free'
    charityTie: { type: String, default: '' },
    charityPercent: { type: Number, default: 0 },
    rating: { type: Number, default: 4.5 },
    organizer: { type: String, default: '' },
    highlights: [String],
    gradient: { type: String, default: 'from-violet-500 to-indigo-600' },
    emoji: { type: String, default: '🎉' },
    daysLeft: { type: Number, default: 30 },
}, { timestamps: true });

/* ─── Festival Registration ─────────────────────────────── */
const registrationSchema = new mongoose.Schema({
    festival: { type: mongoose.Schema.Types.ObjectId, ref: 'Festival', required: true },
    festivalName: String,
    donorName: String,
    donorPhone: String,
    donorEmail: String,
    amountPaid: { type: Number, default: 0 },
    txnId: { type: String, unique: true },
    smsStatus: { type: String, enum: ['sent', 'failed', 'skipped'], default: 'skipped' },
}, { timestamps: true });

module.exports = {
    Donor: mongoose.model('Donor', donorSchema),
    Campaign: mongoose.model('Campaign', campaignSchema),
    Donation: mongoose.model('Donation', donationSchema),
    Orphanage: mongoose.model('Orphanage', orphanageSchema),
    Festival: mongoose.model('Festival', festivalSchema),
    Registration: mongoose.model('Registration', registrationSchema),
};
