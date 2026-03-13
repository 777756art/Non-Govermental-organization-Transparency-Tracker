/**
 * Seed Script — populates MongoDB with real initial data
 * Run once: node seed.js
 */
require('dotenv').config();
const mongoose = require('mongoose');
const { Campaign, Orphanage, Festival } = require('./models');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/impacthub';

const campaigns = [
    { name: 'Rural Education Fund', description: 'Providing quality education to children in rural villages across Rajasthan and UP.', target: 500000, raised: 385000, donors: 234, status: 'active', ngoName: 'Shiksha Setu Foundation' },
    { name: 'Healthcare for All', description: 'Free medical camps and medicines for underprivileged communities in tier-3 cities.', target: 300000, raised: 280000, donors: 456, status: 'active', ngoName: 'Aarogya Trust' },
    { name: 'Clean Water Project', description: 'Installing RO plants and water purifiers in 50 villages in Bundelkhand.', target: 750000, raised: 750000, donors: 389, status: 'completed', ngoName: 'Jan Jal Seva' },
    { name: 'Women Empowerment', description: 'Vocational training, micro-loans, and skill development for rural women entrepreneurs.', target: 400000, raised: 180000, donors: 112, status: 'active', ngoName: 'Shakti Foundation' },
    { name: 'Mid-Day Meal Program', description: 'Ensuring nutritious meals for 10,000 school children daily in government schools.', target: 600000, raised: 420000, donors: 789, status: 'active', ngoName: 'Bhojan Seva Trust' },
];

const orphanages = [
    {
        name: 'Bal Seva Griha', city: 'Delhi', address: 'Sector 12, Dwarka, New Delhi - 110075',
        phone: '011-45672345', email: 'contact@balsevagrha.org',
        children: 68, capacity: 80, rating: 4.8,
        needs: ['School Uniforms', 'Books', 'Nutritious Food', 'Medical Checkups'],
        target: 250000, raised: 178000, urgent: false,
        registered: 'DELHI/NGO/2008/1234',
        description: 'Government-recognized home providing shelter, education and vocational training to orphaned and abandoned children since 2008.',
        gradient: 'from-rose-500 to-pink-600',
    },
    {
        name: 'Hope Bridge Shelter', city: 'Mumbai', address: 'Andheri East, Mumbai - 400069',
        phone: '022-28901234', email: 'hopebridgemumbai@gmail.com',
        children: 45, capacity: 60, rating: 4.6,
        needs: ['Beds & Mattresses', 'Winter Clothing', 'Tutors', 'Art Supplies'],
        target: 180000, raised: 92000, urgent: true,
        registered: 'MH/NGO/2012/5678',
        description: 'Residential facility for children rescued from trafficking and abuse, offering rehabilitation and schooling.',
        gradient: 'from-orange-500 to-amber-600',
    },
    {
        name: 'Shanti Nivas Ashram', city: 'Varanasi', address: 'Near Benares Hindu University, Varanasi - 221005',
        phone: '0542-2368901', email: 'shantinivasashram@yahoo.in',
        children: 92, capacity: 100, rating: 4.9,
        needs: ['Musical Instruments', 'Sports Equipment', 'Laptops', 'Library Books'],
        target: 350000, raised: 310000, urgent: false,
        registered: 'UP/NGO/2001/0089',
        description: 'One of UP\'s oldest orphanages, blending traditional values with modern education for over two decades.',
        gradient: 'from-violet-500 to-purple-600',
    },
    {
        name: 'Little Stars Home', city: 'Chennai', address: 'T. Nagar, Chennai - 600017',
        phone: '044-24356789', email: 'littlestars.tn@gmail.com',
        children: 37, capacity: 50, rating: 4.7,
        needs: ['Sanitary Supplies', 'Computers', 'Tutoring Staff', 'Kitchen Upgrade'],
        target: 150000, raised: 48000, urgent: true,
        registered: 'TN/NGO/2015/3421',
        description: 'A warm home for abandoned infants and toddlers (ages 0–12), with dedicated medical support and early childhood education.',
        gradient: 'from-sky-500 to-blue-600',
    },
    {
        name: 'Aasha Kiran House', city: 'Pune', address: 'Kothrud, Pune - 411038',
        phone: '020-25678432', email: 'aashakiran.pune@ngo.in',
        children: 54, capacity: 65, rating: 4.5,
        needs: ['Vocational Equipment', 'Internship Partners', 'Transport', 'Career Counsellors'],
        target: 200000, raised: 134000, urgent: false,
        registered: 'MH/NGO/2010/7890',
        description: 'Focused on teenagers (13–18), preparing them for independent life with career guidance, skill training, and job placement.',
        gradient: 'from-emerald-500 to-teal-600',
    },
];

const festivals = [
    {
        name: 'Holi Rangotsav 2026', city: 'Delhi', venue: 'Jawaharlal Nehru Stadium, Gate 3',
        date: 'March 14, 2026', time: '10:00 AM – 06:00 PM', category: 'Cultural',
        description: 'The grandest Holi celebration in North India! Join thousands in an ocean of colors with live folk music, dhol beats, and authentic street food stalls.',
        attendees: 4200, maxAttendees: 6000, entryFee: 299,
        charityTie: 'Bal Seva Griha Orphanage', charityPercent: 15, rating: 4.9,
        organizer: 'Delhi Cultural Society',
        highlights: ['Color Zones', 'Live Dhol', 'Food Fair', 'Street Play', 'Photo Booths'],
        gradient: 'from-pink-500 via-rose-500 to-orange-500', emoji: '🌈', daysLeft: 15,
    },
    {
        name: 'Chennai Sangeetha Utsav', city: 'Chennai', venue: 'Music Academy, TTK Road',
        date: 'March 18–22, 2026', time: '06:30 PM – 10:00 PM', category: 'Music',
        description: 'A 5-day classical Carnatic music festival featuring the finest vocalists and instrumentalists from across South India.',
        attendees: 1800, maxAttendees: 2500, entryFee: 150,
        charityTie: 'Hope Bridge Foundation', charityPercent: 20, rating: 4.8,
        organizer: 'Music Academy Trust',
        highlights: ['Carnatic Vocals', 'Veena Recital', 'Mridangam Workshop', 'Young Talent Night'],
        gradient: 'from-violet-500 to-indigo-600', emoji: '🎶', daysLeft: 19,
    },
    {
        name: 'Bengaluru Food Fiesta', city: 'Bengaluru', venue: 'UB City Courtyard',
        date: 'March 22–23, 2026', time: '12:00 PM – 11:00 PM', category: 'Food',
        description: 'A two-day gourmet paradise with 100+ food stalls, celebrity chef cook-offs, and craft beverages.',
        attendees: 7500, maxAttendees: 10000, entryFee: 499,
        charityTie: 'Aasha Kiran Shelter', charityPercent: 10, rating: 4.7,
        organizer: 'Foodie Bengaluru Foundation',
        highlights: ['100+ Stalls', 'Chef Cook-off', 'Dessert Zone', 'Live Cooking Demo', 'Kids Corner'],
        gradient: 'from-amber-500 to-orange-600', emoji: '🍱', daysLeft: 23,
    },
    {
        name: 'Mumbai Charity Run 2026', city: 'Mumbai', venue: 'Marine Drive – Nariman Point',
        date: 'March 29, 2026', time: '06:00 AM – 10:00 AM', category: 'Sports',
        description: 'Run for a cause! A 5K/10K/21K marathon where 100% of registration fees go to underprivileged children\'s education.',
        attendees: 3100, maxAttendees: 5000, entryFee: 599,
        charityTie: 'Shanti Nivas Children Home', charityPercent: 100, rating: 4.9,
        organizer: 'Mumbai Marathon Trust',
        highlights: ['5K / 10K / 21K Routes', 'Medals', 'Finisher T-shirts', 'Refreshment Stations', 'Live Band'],
        gradient: 'from-emerald-500 to-teal-600', emoji: '🏃', daysLeft: 30,
    },
    {
        name: 'Hyderabad Diwali Mela', city: 'Hyderabad', venue: 'Lumbini Park, Tank Bund',
        date: 'October 20–21, 2026', time: '04:00 PM – 11:00 PM', category: 'Religious',
        description: 'Experience the magic of Diwali at Lumbini Park with grand fireworks over Hussain Sagar and traditional lamps.',
        attendees: 12000, maxAttendees: 15000, entryFee: 'Free',
        charityTie: 'Little Stars Orphanage', charityPercent: 100, rating: 4.6,
        organizer: 'GHMC Cultural Division',
        highlights: ['Grand Fireworks', 'Rangoli Contest', 'Lamp Festival', 'Cultural Performances', 'Free Entry'],
        gradient: 'from-yellow-500 to-amber-600', emoji: '🪔', daysLeft: 235,
    },
    {
        name: 'Kolkata NGO Utsav', city: 'Kolkata', venue: 'Science City Grounds',
        date: 'April 5–6, 2026', time: '10:00 AM – 08:00 PM', category: 'Charity',
        description: 'West Bengal\'s largest NGO fair bringing 60+ organizations under one roof. Donate, volunteer, and discover causes.',
        attendees: 2200, maxAttendees: 4000, entryFee: 'Free',
        charityPercent: 100, rating: 4.8,
        organizer: 'West Bengal NGO Coalition',
        highlights: ['60+ NGO Stalls', 'Donation Drives', 'Volunteer Sign-up', 'Art Exhibition', 'Panel Talks'],
        gradient: 'from-blue-500 to-cyan-500', emoji: '🤝', daysLeft: 37,
    },
];

async function seed() {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('✅ Connected to MongoDB:', MONGO_URI);

        // Clear existing data
        await Promise.all([
            Campaign.deleteMany({}),
            Orphanage.deleteMany({}),
            Festival.deleteMany({}),
        ]);
        console.log('🗑️  Cleared existing campaigns, orphanages, festivals');

        // Insert fresh data
        await Campaign.insertMany(campaigns);
        console.log(`✅ Seeded ${campaigns.length} campaigns`);

        await Orphanage.insertMany(orphanages);
        console.log(`✅ Seeded ${orphanages.length} orphanages`);

        await Festival.insertMany(festivals);
        console.log(`✅ Seeded ${festivals.length} festivals`);

        console.log('\n🎉 Database seeded successfully!');
        console.log('   Now start the server: node index.js\n');

    } catch (err) {
        console.error('❌ Seed failed:', err.message);
    } finally {
        await mongoose.disconnect();
    }
}

seed();
