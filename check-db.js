// Quick database connection check for Render
require('dotenv').config();
const mongoose = require('mongoose');
const Listing = require('./models/listing.js');

console.log('=== DATABASE CONNECTION CHECK ===');
console.log('NODE_ENV:', process.env.NODE_ENV);
console.log('ATLASDB_URL exists:', !!process.env.ATLASDB_URL);
console.log('ATLASDB_URL prefix:', process.env.ATLASDB_URL ? process.env.ATLASDB_URL.substring(0, 30) + '...' : 'NOT SET');

const dbURL = process.env.ATLASDB_URL;

if (!dbURL) {
    console.error('ERROR: ATLASDB_URL is not set!');
    process.exit(1);
}

mongoose.connect(dbURL)
    .then(async () => {
        console.log('✅ Connected to MongoDB:', mongoose.connection.name);
        
        const count = await Listing.countDocuments();
        console.log('✅ Total listings in database:', count);
        
        if (count > 0) {
            const sample = await Listing.findOne();
            console.log('✅ Sample listing:', sample.title, '|', sample.location);
        } else {
            console.log('⚠️  Database is empty!');
        }
        
        process.exit(0);
    })
    .catch(err => {
        console.error('❌ Connection failed:', err.message);
        process.exit(1);
    });
