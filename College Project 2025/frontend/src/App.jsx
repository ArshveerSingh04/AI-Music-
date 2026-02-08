import React, { useState, useEffect } from 'react';
import axios from 'axios';
import MoodSelector from './components/MoodSelector';
import SongList from './components/SongList';
import Dashboard from './components/Dashboard';
import { Music } from 'lucide-react';

function App() {
  const [currentMood, setCurrentMood] = useState(null);
  const [playlist, setPlaylist] = useState([]);
  const [playlistStats, setPlaylistStats] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [recentMoods, setRecentMoods] = useState([]);
  const [activeTab, setActiveTab] = useState('recommendations');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const savedFavorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    const savedRecent = JSON.parse(localStorage.getItem('recentMoods') || '[]');
    setFavorites(savedFavorites);
    setRecentMoods(savedRecent);
  }, []);

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('recentMoods', JSON.stringify(recentMoods));
  }, [recentMoods]);

  const handleMoodSelect = async (mood) => {
    setCurrentMood(mood);
    try {
      const res = await axios.post('http://localhost:5000/api/recommend', { mood });
      setPlaylist(res.data.playlist || []);
      setPlaylistStats(res.data.stats || null);
      // Update recent moods
      let recent = [...recentMoods];
      if (!recent.includes(mood)) {
        recent.unshift(mood);
        recent = recent.slice(0, 5);
      }
      setRecentMoods(recent);
    } catch (error) {
      console.error("Error generating", error);
      setPlaylist([]);
      setPlaylistStats(null);
    }
  };

  const handleFavoriteToggle = (song) => {
    let updatedFavorites = [...favorites];
    const index = updatedFavorites.findIndex(f => f.id === song.id);
    if (index > -1) {
      updatedFavorites.splice(index, 1);
    } else {
      updatedFavorites.push(song);
    }
    setFavorites(updatedFavorites);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white font-sans overflow-x-hidden">
      {/* Navbar */}
      <nav className="bg-slate-800/95 backdrop-blur-md border-b border-slate-700/50 px-4 py-4 sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-3 rounded-xl shadow-lg">
              <Music size={28} />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent hidden sm:block">
              AI Mood Tuner
            </h1>
            <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent sm:hidden">
              Mood Tuner
            </h1>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8 animate-fade-in">
        {/* Tabs */}
        <div className="flex justify-center mb-6">
          <button
            onClick={() => setActiveTab('recommendations')}
            className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
              activeTab === 'recommendations'
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                : 'bg-slate-700/50 text-slate-300 hover:bg-slate-600/50'
            }`}
          >
            Recommendations
          </button>
          <button
            onClick={() => setActiveTab('favorites')}
            className={`ml-4 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
              activeTab === 'favorites'
                ? 'bg-gradient-to-r from-pink-600 to-red-600 text-white shadow-lg'
                : 'bg-slate-700/50 text-slate-300 hover:bg-slate-600/50'
            }`}
          >
            Favorites ({favorites.length})
          </button>
        </div>

        {activeTab === 'recommendations' ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-10">
            <div className="md:col-span-1">
              <MoodSelector onSelect={handleMoodSelect} selected={currentMood} recentMoods={recentMoods} />
            </div>
            <div className="md:col-span-2 space-y-6">
              {loading && (
                <div className="bg-slate-800/80 backdrop-blur-sm p-6 rounded-2xl shadow-2xl border border-slate-700/50 text-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
                  <p className="text-slate-300">Generating your playlist...</p>
                </div>
              )}
              {error && (
                <div className="bg-red-900/80 backdrop-blur-sm p-6 rounded-2xl shadow-2xl border border-red-700/50 text-center">
                  <p className="text-red-300">{error}</p>
                </div>
              )}
              {!loading && !error && (
                <>
                  <SongList songs={playlist} stats={playlistStats} favorites={favorites} onFavoriteToggle={handleFavoriteToggle} />
                  {playlist.length > 0 && <Dashboard playlist={playlist} stats={playlistStats} />}
                </>
              )}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-10">
            <div className="md:col-span-1">
              <MoodSelector onSelect={handleMoodSelect} selected={currentMood} recentMoods={recentMoods} />
            </div>
            <div className="md:col-span-2">
              <SongList songs={favorites} stats={null} favorites={favorites} onFavoriteToggle={handleFavoriteToggle} />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
