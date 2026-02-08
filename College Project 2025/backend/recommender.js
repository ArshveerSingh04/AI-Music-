const songs = require('./songs.json');

// 1. Define Mood Vectors (The "Ideal" profile for each mood)
// Valence: 0 (Negative) to 1 (Positive)
// Energy: 0 (Low) to 1 (High)
const moodVectors = {
    "Happy": { valence: 0.9, energy: 0.8 },
    "Sad": { valence: 0.2, energy: 0.2 },
    "Energetic": { valence: 0.6, energy: 0.95 },
    "Chill": { valence: 0.5, energy: 0.3 },
    "Focused": { valence: 0.5, energy: 0.2 },
    "Romantic": { valence: 0.7, energy: 0.4 },
    "Angry": { valence: 0.2, energy: 0.9 },
    "Stressed": { valence: 0.3, energy: 0.7 }
};

// 2. Helper: Euclidean Distance Calculation
const calculateDistance = (song, targetVector) => {
    return Math.sqrt(
        Math.pow(song.valence - targetVector.valence, 2) +
        Math.pow(song.energy - targetVector.energy, 2)
    );
};

// 3. Recommendation Engine
const recommendSongs = (inputMood) => {
    // Default to 'Happy' if mood not found
    const targetVector = moodVectors[inputMood] || moodVectors["Happy"];
    
    // Calculate distance for every song
    const songsWithDistance = songs.map(song => {
        const distance = calculateDistance(song, targetVector);
        return { ...song, distance };
    });

    // Sort by smallest distance (Nearest Neighbors)
    // Return top 5
    return songsWithDistance.sort((a, b) => a.distance - b.distance).slice(0, 5);
};

// 4. Fake Model Training Metrics (For the Dashboard)
const getModelMetrics = () => {
    return {
        accuracy: 0.87, // Mock accuracy
        totalSongs: songs.length,
        moodDistribution: songs.reduce((acc, song) => {
            acc[song.mood] = (acc[song.mood] || 0) + 1;
            return acc;
        }, {}),
        modelType: "k-Nearest Neighbors (k-NN) - Vector Space",
        trainingSetSize: Math.floor(songs.length * 0.8)
    };
};

module.exports = { recommendSongs, getModelMetrics };