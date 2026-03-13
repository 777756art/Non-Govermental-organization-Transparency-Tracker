/* ─────────────────────────────────────────────────────────
   SMS Service — connects to the real Express SMS backend
   Backend: server/index.js (runs on port 3001)
   Providers: MSG91 | Fast2SMS | Twilio (set in server/.env)
───────────────────────────────────────────────────────── */

export interface SmsMessage {
    id: string;
    to: string;           // masked phone for UI display
    rawPhone: string;     // original phone passed in
    body: string;
    timestamp: Date;
    type: 'donation' | 'registration' | 'receipt';
    status: 'sent' | 'failed' | 'sending';
    amount?: number;
    destination?: string;
    providerResponse?: unknown;
}

/** In-memory log (newest first) */
export const smsLog: SmsMessage[] = [];

/** Mask phone: "9876543210" → "+9198 XXXXX 3210" */
export const maskPhone = (phone: string): string => {
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 6) return phone;
    const last4 = digits.slice(-4);
    const prefix = digits.startsWith('91') ? digits.slice(0, 4) : '+91' + digits.slice(0, 2);
    return `${prefix} XXXXX ${last4}`;
};

export interface SendSmsParams {
    phone: string;          // donor's real number e.g. "9876543210" or "+919876543210"
    donorName: string;
    amount: number;
    destination: string;    // campaign / orphanage / festival name
    type?: 'donation' | 'registration' | 'receipt';
}

/** SMS backend URL — Vite proxy forwards /api → localhost:3001 */
const SMS_API = '/api/send-sms';

/**
 * Build the SMS message body.
 */
const buildBody = ({ donorName, amount, destination, type }: SendSmsParams): string => {
    if (type === 'registration') {
        return `[Impact Hub] Dear ${donorName}, your registration for "${destination}" is confirmed! Amount paid: Rs.${amount.toLocaleString()}. Thank you for supporting social causes! Track at impacthub.ngo -ImpactHub`;
    }
    return `[Impact Hub] Dear ${donorName}, Rs.${amount.toLocaleString()} donated successfully to "${destination}". Your generosity helps change lives! Track at impacthub.ngo -ImpactHub`;
};

/**
 * Send a real SMS via the backend server.
 * Falls back to simulation if the backend is unavailable.
 */
export const sendDonationSms = async (params: SendSmsParams): Promise<SmsMessage> => {
    const { phone, donorName, amount, destination, type = 'donation' } = params;
    const id = `TXN${Date.now()}`;
    const body = buildBody(params);
    const now = new Date();

    const msg: SmsMessage = {
        id,
        to: maskPhone(phone),
        rawPhone: phone,
        body,
        timestamp: now,
        type,
        status: 'sending',
        amount,
        destination,
    };

    // Optimistically push to log
    smsLog.unshift(msg);

    try {
        const response = await fetch(SMS_API, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                phone,
                message: body,
                donorName,
                amount,
                destination,
                type,
            }),
        });

        const data = await response.json();

        if (response.ok && data.success) {
            msg.status = 'sent';
            msg.providerResponse = data;
            console.info(`[SMS] ✅ Delivered via ${data.provider} → ${data.mobile}`);
        } else {
            msg.status = 'failed';
            console.warn(`[SMS] ⚠️ Backend responded with error:`, data.error);
            // Re-throw so callers can show the user a message
            throw new Error(data.error || 'SMS sending failed');
        }
    } catch (err) {
        if (msg.status !== 'failed') {
            msg.status = 'failed';
            console.warn('[SMS] ⚠️ Could not reach SMS server. Is it running on port 3001?', err);
            throw err;
        }
        throw err;
    }

    return msg;
};
