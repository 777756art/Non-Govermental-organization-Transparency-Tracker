/**
 * Impact Hub — SMS Notification Backend
 * ──────────────────────────────────────
 * Supports: MSG91 | Fast2SMS | Twilio
 *
 * Set SMS_PROVIDER in .env to switch providers.
 * Copy .env.example → .env and fill in your API keys.
 */

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const axios = require('axios');
const mongoose = require('mongoose');
const apiRoutes = require('./routes');

const app = express();
const PORT = process.env.PORT || 3001;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/impacthub';

/* ── Connect to MongoDB ───────────────────────────────── */
mongoose.connect(MONGO_URI)
    .then(() => console.log('✅ MongoDB connected:', MONGO_URI))
    .catch(err => {
        console.error('❌ MongoDB connection failed:', err.message);
        console.error('   → Make sure MongoDB is running or set MONGO_URI in server/.env');
    });

/* ── CORS ─────────────────────────────────────────────── */
const allowedOrigins = (process.env.ALLOWED_ORIGINS || 'http://localhost:5175')
    .split(',')
    .map(s => s.trim());

app.use(cors({
    origin: (origin, cb) => {
        if (!origin || allowedOrigins.includes(origin)) return cb(null, true);
        cb(new Error(`CORS: origin '${origin}' not allowed`));
    },
}));
app.use(express.json());

/* ── Health check ─────────────────────────────────────── */
app.get('/api/health', (_req, res) => {
    res.json({
        status: 'ok',
        provider: process.env.SMS_PROVIDER || 'msg91',
        db: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
        time: new Date().toISOString(),
    });
});

/* ── Real Data API routes ─────────────────────────────── */
app.use('/api', apiRoutes);

/* ═══════════════════════════════════════════════════════
   PROVIDER IMPLEMENTATIONS
═══════════════════════════════════════════════════════ */

/**
 * MSG91 — DLT-compliant transactional SMS for India
 * Uses the Flow API with your TRAI-registered template.
 * Docs: https://docs.msg91.com/p/MBiuEUeS
 *
 * Your approved DLT template must look like:
 *   "[Impact Hub] Dear {#var#}, Rs.{#var#} donated to "{#var#}".
 *    Txn ID: {#var#}. Your generosity helps change lives! -ImpactHub"
 *
 * Variables map: VAR1=donorName, VAR2=amount, VAR3=destination, VAR4=txnId
 */
async function sendViaMSG91(phone, message, extras = {}) {
    const authkey = process.env.MSG91_AUTHKEY;
    const sender = process.env.MSG91_SENDER || 'IMPHUB';
    const templateId = process.env.MSG91_TEMPLATE_ID || '';
    const route = process.env.MSG91_ROUTE || '4';

    if (!authkey) throw new Error('MSG91_AUTHKEY not set in server/.env');

    const mobile = normalisePhone(phone);

    // If a DLT Template ID is configured, use the Flow API (required for production)
    if (templateId) {
        const { donorName = 'Donor', amount = 0, destination = '', txnId = `TXN${Date.now()}` } = extras;

        const { data } = await axios.post(
            'https://api.msg91.com/api/v5/flow/',
            {
                template_id: templateId,
                sender,
                short_url: '0',
                mobiles: mobile,
                // Map to your DLT template's {#var#} placeholders in order
                VAR1: donorName,
                VAR2: String(amount),
                VAR3: destination,
                VAR4: txnId,
            },
            {
                headers: {
                    authkey,
                    'Content-Type': 'application/json',
                },
            }
        );

        if (data.type !== 'success') {
            throw new Error(`MSG91 Flow API error: ${JSON.stringify(data)}`);
        }
        return { provider: 'msg91', mobile, mode: 'flow_api', response: data };
    }

    // Fallback: Direct SMS API (for development / non-DLT testing only)
    const { data } = await axios.post(
        'https://api.msg91.com/api/v5/flow/',
        {
            sender,
            route,
            country: '91',
            sms: [{ message, to: [mobile] }],
        },
        {
            headers: {
                authkey,
                'Content-Type': 'application/json',
            },
        }
    );

    if (data.type !== 'success') {
        throw new Error(`MSG91 error: ${JSON.stringify(data)}`);
    }
    return { provider: 'msg91', mobile, mode: 'direct', response: data };
}

/**
 * Fast2SMS — budget-friendly, quick setup
 * Docs: https://www.fast2sms.com/docs
 */
async function sendViaFast2SMS(phone, message) {
    const apiKey = process.env.FAST2SMS_API_KEY;
    const route = process.env.FAST2SMS_ROUTE || 'q';

    if (!apiKey) throw new Error('FAST2SMS_API_KEY not set in .env');

    // Fast2SMS accepts 10-digit numbers (no country code)
    const mobile = phone.replace(/\D/g, '').slice(-10);

    const { data } = await axios.post(
        'https://www.fast2sms.com/dev/bulkV2',
        {
            route,
            sender_id: 'FTWSMS',
            message,
            language: 'english',
            flash: '0',
            numbers: mobile,
        },
        {
            headers: {
                authorization: apiKey,
                'Content-Type': 'application/json',
            },
        }
    );

    if (!data.return) {
        throw new Error(`Fast2SMS error: ${JSON.stringify(data)}`);
    }
    return { provider: 'fast2sms', mobile, response: data };
}

/**
 * Twilio — global, reliable
 * Docs: https://www.twilio.com/docs/sms
 */
async function sendViaTwilio(phone, message) {
    const accountSid = process.env.TWILIO_ACCOUNT_SID;
    const authToken = process.env.TWILIO_AUTH_TOKEN;
    const from = process.env.TWILIO_FROM_NUMBER;

    if (!accountSid || !authToken || !from) {
        throw new Error('TWILIO_ACCOUNT_SID / TWILIO_AUTH_TOKEN / TWILIO_FROM_NUMBER not set');
    }

    const to = '+91' + phone.replace(/\D/g, '').slice(-10);

    const { data } = await axios.post(
        `https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`,
        new URLSearchParams({ To: to, From: from, Body: message }),
        {
            auth: { username: accountSid, password: authToken },
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        }
    );

    if (data.status === 'failed' || data.error_code) {
        throw new Error(`Twilio error: ${data.error_message}`);
    }
    return { provider: 'twilio', mobile: to, response: data };
}

/* ── Utility: normalise Indian mobile ────────────────── */
function normalisePhone(raw) {
    let digits = raw.replace(/\D/g, '');
    // Strip leading 0 or +91/91
    if (digits.startsWith('0')) digits = digits.slice(1);
    if (digits.startsWith('91')) digits = digits.slice(2);
    if (digits.length !== 10) throw new Error(`Invalid phone number: ${raw}`);
    return '91' + digits;
}

/* ══════════════════════════════════════════════════════
   MAIN SEND ENDPOINT
══════════════════════════════════════════════════════ */

app.post('/api/send-sms', async (req, res) => {
    const { phone, message, donorName, amount, destination, type } = req.body;

    /* ── Validation ── */
    if (!phone || !message) {
        return res.status(400).json({ success: false, error: 'phone and message are required' });
    }

    const digits = phone.replace(/\D/g, '').slice(-10);
    if (digits.length !== 10) {
        return res.status(400).json({ success: false, error: 'Invalid phone number — must be 10 digits' });
    }

    /* ── Build SMS body (if not passed explicitly) ── */
    const smsBody = message || buildMessage({ donorName, amount, destination, type });

    console.log(`[SMS] Sending via ${process.env.SMS_PROVIDER || 'msg91'} → +91${digits}`);
    console.log(`[SMS] Message: ${smsBody}`);

    try {
        let result;
        const txnId = `TXN${Date.now()}`;
        switch ((process.env.SMS_PROVIDER || 'msg91').toLowerCase()) {
            case 'fast2sms':
                result = await sendViaFast2SMS(phone, smsBody); break;
            case 'twilio':
                result = await sendViaTwilio(phone, smsBody); break;
            case 'msg91':
            default:
                // Pass extras so Flow API can fill DLT template variables
                result = await sendViaMSG91(phone, smsBody, { donorName, amount, destination, txnId }); break;
        }

        console.log(`[SMS] ✅ Sent successfully`, result);
        return res.json({ success: true, txnId, ...result });

    } catch (err) {
        console.error('[SMS] ❌ Failed:', err.message);
        return res.status(502).json({ success: false, error: err.message });
    }
});

/* ── Build message if not provided ─────────────────── */
function buildMessage({ donorName, amount, destination, type }) {
    if (type === 'registration') {
        return `[Impact Hub] Dear ${donorName || 'Donor'}, your registration for "${destination}" is confirmed! Amount: Rs.${amount || 0}. Thank you for supporting social causes. -ImpactHub`;
    }
    return `[Impact Hub] Dear ${donorName || 'Donor'}, Rs.${amount} donated to "${destination}". Your generosity helps change lives! Track at impacthub.ngo -ImpactHub`;
}

/* ── Start server ───────────────────────────────────── */
app.listen(PORT, () => {
    console.log('');
    console.log('  ╔══════════════════════════════════════╗');
    console.log('  ║   Impact Hub SMS Server — Running    ║');
    console.log(`  ║   http://localhost:${PORT}              ║`);
    console.log(`  ║   Provider: ${(process.env.SMS_PROVIDER || 'msg91').padEnd(25)}║`);
    console.log('  ╚══════════════════════════════════════╝');
    console.log('');
});
