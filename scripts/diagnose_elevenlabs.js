const axios = require('axios');
require('dotenv').config();

const API_KEY = process.env.ELEVENLABS_API_KEY;

async function diagnose() {
    console.log("--- ElevenLabs API Diagnostic ---");

    if (!API_KEY) {
        console.error("Error: No API Key found in .env");
        return;
    }

    console.log(`Key found: ${API_KEY.substring(0, 4)}...${API_KEY.substring(API_KEY.length - 4)}`);
    console.log(`Key length: ${API_KEY.length}`);

    // 1. Check User Profile (Simplest check)
    try {
        console.log("\n1. Checking User Profile...");
        const userResp = await axios.get('https://api.elevenlabs.io/v1/user', {
            headers: { 'xi-api-key': API_KEY }
        });
        console.log("✅ Success! User authenticated.");
        console.log(`   Name: ${userResp.data.first_name}`);
        console.log(`   Subscription: ${userResp.data.subscription.tier}`);
        console.log(`   Credits Used: ${userResp.data.subscription.character_count} / ${userResp.data.subscription.character_limit}`);

    } catch (error) {
        console.error("❌ User Profile Check Failed:");
        if (error.response) {
            console.error(`   Status: ${error.response.status}`);
            console.error(`   Data:`, error.response.data);
        } else {
            console.error(`   Error: ${error.message}`);
        }
        return; // Stop if basic auth fails
    }

    // 2. Check Voice Availability
    try {
        console.log("\n2. Checking Voice (Rachel)...");
        const voiceId = '21m00Tcm4TlvDq8ikWAM';
        const voiceResp = await axios.get(`https://api.elevenlabs.io/v1/voices/${voiceId}`, {
            headers: { 'xi-api-key': API_KEY }
        });
        console.log("✅ Voice found.");
    } catch (error) {
        console.error("❌ Voice Check Failed:");
        console.error(`   Status: ${error.response ? error.response.status : error.message}`);
    }
}

diagnose();
