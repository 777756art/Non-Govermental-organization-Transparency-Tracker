/**
 * Impact Hub — Real Data API Routes
 * All endpoints read/write from MongoDB via Mongoose models
 */
const express = require('express');
const router = express.Router();
const { Campaign, Donation, Orphanage, Festival, Registration, Donor } = require('./models');

/* ═══════════════════════════════════════════════════════
   CAMPAIGNS
═══════════════════════════════════════════════════════ */

// GET /api/campaigns — list all active campaigns
router.get('/campaigns', async (req, res) => {
    try {
        const campaigns = await Campaign.find().sort({ createdAt: -1 });
        res.json({ success: true, data: campaigns });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// POST /api/campaigns — create a campaign (NGO admin)
router.post('/campaigns', async (req, res) => {
    try {
        const campaign = await Campaign.create(req.body);
        res.status(201).json({ success: true, data: campaign });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
});

// PATCH /api/campaigns/:id — update raised/donors after donation
router.patch('/campaigns/:id', async (req, res) => {
    try {
        const campaign = await Campaign.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!campaign) return res.status(404).json({ success: false, error: 'Campaign not found' });
        res.json({ success: true, data: campaign });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
});

/* ═══════════════════════════════════════════════════════
   DONATIONS
═══════════════════════════════════════════════════════ */

// GET /api/donations — list all donations (admin/ledger view)
router.get('/donations', async (req, res) => {
    try {
        const { donorPhone, campaignId, limit = 50 } = req.query;
        const filter = {};
        if (donorPhone) filter.donorPhone = donorPhone;
        if (campaignId) filter.campaignId = campaignId;

        const donations = await Donation.find(filter)
            .sort({ createdAt: -1 })
            .limit(Number(limit));
        res.json({ success: true, data: donations });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// POST /api/donations — record a donation & update campaign
router.post('/donations', async (req, res) => {
    try {
        const { campaignId, donorName, donorPhone, amount, txnId } = req.body;
        if (!amount || amount <= 0) return res.status(400).json({ success: false, error: 'Invalid amount' });

        // Create donation record
        const donation = await Donation.create({
            txnId: txnId || `TXN${Date.now()}`,
            donorName,
            donorPhone,
            campaignId,
            campaignName: req.body.campaignName,
            amount,
            type: 'campaign',
        });

        // Update campaign totals
        if (campaignId) {
            await Campaign.findByIdAndUpdate(campaignId, {
                $inc: { raised: amount, donors: 1 },
            });
        }

        res.status(201).json({ success: true, data: donation });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
});

/* ═══════════════════════════════════════════════════════
   ORPHANAGES
═══════════════════════════════════════════════════════ */

// GET /api/orphanages — list all orphanages
router.get('/orphanages', async (req, res) => {
    try {
        const { urgent } = req.query;
        const filter = urgent === 'true' ? { urgent: true } : {};
        const orphanages = await Orphanage.find(filter).sort({ rating: -1 });
        res.json({ success: true, data: orphanages });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// POST /api/orphanages/:id/donate — donate to orphanage
router.post('/orphanages/:id/donate', async (req, res) => {
    try {
        const { donorName, donorPhone, amount, txnId } = req.body;
        if (!amount || amount <= 0) return res.status(400).json({ success: false, error: 'Invalid amount' });

        const orphanage = await Orphanage.findById(req.params.id);
        if (!orphanage) return res.status(404).json({ success: false, error: 'Orphanage not found' });

        // Record donation
        const donation = await Donation.create({
            txnId: txnId || `TXN${Date.now()}`,
            donorName, donorPhone, amount,
            orphanageId: orphanage._id,
            orphanageName: orphanage.name,
            type: 'orphanage',
        });

        // Update orphanage raised amount
        orphanage.raised = (orphanage.raised || 0) + amount;
        await orphanage.save();

        res.status(201).json({
            success: true,
            data: donation,
            orphanage: { raised: orphanage.raised, target: orphanage.target },
        });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
});

/* ═══════════════════════════════════════════════════════
   FESTIVALS
═══════════════════════════════════════════════════════ */

// GET /api/festivals — list all festivals
router.get('/festivals', async (req, res) => {
    try {
        const { category, search } = req.query;
        const filter = {};
        if (category && category !== 'All') filter.category = category;
        if (search) filter.$or = [
            { name: new RegExp(search, 'i') },
            { city: new RegExp(search, 'i') },
        ];
        const festivals = await Festival.find(filter).sort({ daysLeft: 1 });
        res.json({ success: true, data: festivals });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// POST /api/festivals/:id/register — register for a festival
router.post('/festivals/:id/register', async (req, res) => {
    try {
        const { donorName, donorPhone, donorEmail, txnId } = req.body;

        const festival = await Festival.findById(req.params.id);
        if (!festival) return res.status(404).json({ success: false, error: 'Festival not found' });

        if (festival.attendees >= festival.maxAttendees) {
            return res.status(400).json({ success: false, error: 'Festival is fully booked' });
        }

        const fee = festival.entryFee === 'Free' ? 0 : Number(festival.entryFee);

        const registration = await Registration.create({
            festival: festival._id,
            festivalName: festival.name,
            donorName, donorPhone, donorEmail,
            amountPaid: fee,
            txnId: txnId || `REG${Date.now()}`,
        });

        // Update attendee count
        festival.attendees += 1;
        await festival.save();

        res.status(201).json({
            success: true,
            data: registration,
            festival: { attendees: festival.attendees, maxAttendees: festival.maxAttendees },
        });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
});

/* ═══════════════════════════════════════════════════════
   STATS (Dashboard summary)
═══════════════════════════════════════════════════════ */

router.get('/stats', async (req, res) => {
    try {
        const [
            totalDonationsResult,
            campaignCount,
            orphanageCount,
            festivalCount,
            recentDonations,
        ] = await Promise.all([
            Donation.aggregate([{ $group: { _id: null, total: { $sum: '$amount' }, count: { $sum: 1 } } }]),
            Campaign.countDocuments({ status: 'active' }),
            Orphanage.countDocuments(),
            Festival.countDocuments(),
            Donation.find().sort({ createdAt: -1 }).limit(5),
        ]);

        res.json({
            success: true,
            data: {
                totalRaised: totalDonationsResult[0]?.total || 0,
                totalDonations: totalDonationsResult[0]?.count || 0,
                activeCampaigns: campaignCount,
                totalOrphanages: orphanageCount,
                upcomingFestivals: festivalCount,
                recentDonations,
            },
        });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

/* ═══════════════════════════════════════════════════════
   DONOR PROFILE
═══════════════════════════════════════════════════════ */

// GET /api/donor?phone=xxx — get donor by phone
router.get('/donor', async (req, res) => {
    try {
        const { phone } = req.query;
        if (!phone) return res.status(400).json({ success: false, error: 'phone required' });

        const donor = await Donor.findOne({ phone });
        const donations = await Donation.find({ donorPhone: phone }).sort({ createdAt: -1 }).limit(10);

        if (!donor) return res.json({ success: true, data: null, donations });
        res.json({ success: true, data: donor, donations });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// POST /api/donor — upsert donor profile
router.post('/donor', async (req, res) => {
    try {
        const { email, phone, name } = req.body;
        const donor = await Donor.findOneAndUpdate(
            { email },
            { $set: { name, phone } },
            { upsert: true, new: true, setDefaultsOnInsert: true }
        );
        res.json({ success: true, data: donor });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
});

module.exports = router;
