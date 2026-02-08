const express = require('express');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const YOUTUBE_API_KEY = process.env.YOUTUBE_API_KEY || "AIzaSyDjZQ933wHkI01uI3vG6SVd9FDPM9LAzk0"; // Fallback for demo

// Helper: Generate fake "Data Science" metrics for real songs
// because YouTube doesn't give us Energy/Valence data.
const simulateAudioFeatures = (mood) => {
    const baseStats = {
        "Happy": { e: 0.9, v: 0.9 },
        "Sad": { e: 0.2, v: 0.2 },
        "Energetic": { e: 0.95, v: 0.6 },
        "Chill": { e: 0.3, v: 0.6 },
        "Focused": { e: 0.2, v: 0.5 },
        "Angry": { e: 0.9, v: 0.1 },
        "Romantic": { e: 0.4, v: 0.8 },
    };
    const target = baseStats[mood] || baseStats["Happy"];
    // Add randomness so every song looks slightly different in the charts
    return {
        energy: Math.min(1, target.e + (Math.random() * 0.1 - 0.05)),
        valence: Math.min(1, target.v + (Math.random() * 0.1 - 0.05)),
        tempo: Math.floor(Math.random() * (140 - 70) + 70)
    };
};

app.post('/api/recommend', async (req, res) => {
    const { mood } = req.body;
    console.log(`🔎 Searching YouTube for: ${mood}`);

    try {
        // 1. Search YouTube Data API
        const response = await axios.get('https://www.googleapis.com/youtube/v3/search', {
            params: {
                part: 'snippet',
                maxResults: 10,
                q: `${mood} music official audio`, // Adds "music" to search query
                type: 'video',
                key: YOUTUBE_API_KEY
            }
        });

        // 2. Transform YouTube Data into our App's Format
        const youtubeSongs = response.data.items.map(item => {
            const features = simulateAudioFeatures(mood);
            return {
                id: item.id.videoId,
                title: item.snippet.title,
                artist: item.snippet.channelTitle,
                thumbnail: item.snippet.thumbnails.high.url,
                mood: mood,
                // These are the "simulated" metrics for the dashboard
                energy: features.energy,
                valence: features.valence,
                tempo: features.tempo
            };
        });

        // 3. Return Stats for Dashboard
        const avgTempo = youtubeSongs.reduce((sum, s) => sum + s.tempo, 0) / youtubeSongs.length;

        res.json({
            playlist: youtubeSongs,
            stats: {
                avgTempo: Math.round(avgTempo),
                moodDetected: mood,
                source: "YouTube Data API v3"
            }
        });

    } catch (error) {
        console.error("YouTube API Error:", error.response?.data?.error?.message || error.message);
        res.status(500).json({ error: "Failed to fetch from YouTube" });
    }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
