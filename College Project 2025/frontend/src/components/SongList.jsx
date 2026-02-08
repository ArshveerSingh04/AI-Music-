import React, { useState } from 'react';
import { PlayCircle, X, Heart } from 'lucide-react';

export default function SongList({ songs, stats, favorites = [], onFavoriteToggle }) {
  const [playingVideo, setPlayingVideo] = useState(null);

  if (!songs || songs.length === 0) return null;

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* 🎬 VIDEO PLAYER OVERLAY */}
      {playingVideo && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 backdrop-blur-md">
          <div className="bg-slate-900/95 p-6 rounded-2xl w-full max-w-4xl relative border border-slate-700/50">
            <button 
              onClick={() => setPlayingVideo(null)}
              className="absolute -top-3 -right-3 bg-gradient-to-br from-red-500 to-red-600 text-white p-3 rounded-full shadow-xl hover:from-red-400 hover:to-red-500 transition-all duration-200 scale-110"
            >
              <X size={24} />
            </button>
            <div className="aspect-video w-full rounded-xl overflow-hidden bg-black shadow-2xl">
              <iframe 
                width="100%" 
                height="100%" 
                src={`https://www.youtube.com/embed/${playingVideo}?autoplay=1`} 
                title="YouTube video player" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      )}

      {/* Stats Bar */}
      {stats && (
        <div className="bg-gradient-to-r from-red-900/80 to-slate-800/80 backdrop-blur-sm p-6 rounded-2xl border border-red-800/50 flex justify-between items-center shadow-xl">
          <div>
             <h2 className="text-xl font-bold text-red-100">{onFavoriteToggle ? 'Your Favorites' : 'YouTube Search Results'}</h2>
             <p className="text-sm text-red-300">Source: Live API • Mood: {stats.moodDetected} • {songs.length} tracks found</p>
          </div>
          <div className="text-right">
              <span className="block text-slate-400 text-sm uppercase tracking-wide">Est. Avg Tempo</span>
              <span className="text-3xl font-bold bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">{stats.avgTempo} BPM</span>
          </div>
        </div>
      )}

      {/* Favorites Header */}
      {onFavoriteToggle && !stats && (
        <div className="bg-gradient-to-r from-pink-900/80 to-slate-800/80 backdrop-blur-sm p-6 rounded-2xl border border-pink-800/50 flex justify-center items-center shadow-xl">
          <h2 className="text-xl font-bold text-pink-100">Your Favorites ({songs.length})</h2>
        </div>
      )}

      {/* Song List */}
      <div className="grid gap-4">
        {songs.map((song, index) => (
          <div key={song.id} className="bg-slate-800/50 backdrop-blur-sm hover:bg-slate-700/70 p-3 rounded-2xl flex items-center justify-between group transition-all duration-300 border border-slate-700/30 hover:border-slate-600/50 hover:shadow-xl hover:shadow-red-500/10 overflow-hidden">
            <div className="flex items-center gap-3 overflow-hidden flex-1">
              {/* Thumbnail Image */}
              <img src={song.thumbnail} alt="cover" className="w-16 h-12 object-cover rounded-lg shadow-md group-hover:scale-105 transition-transform duration-300 flex-shrink-0" />
              
              <div className="min-w-0 flex-1 overflow-hidden">
                <h3 className="font-bold text-sm truncate text-white line-clamp-1 pr-2">{song.title}</h3>
              </div>
            </div>
            
            <div className="flex items-center gap-2 pl-1 shrink-0 flex-shrink-0">
              {/* Energy Bar */}
              <div className="text-right flex-shrink-0 w-12 ml-1 hidden xs:block">
                <div className="text-xs text-slate-400 uppercase tracking-wide mb-1 hidden sm:block">Energy</div>
                <div className="w-full h-1 bg-slate-700/50 rounded overflow-hidden border border-slate-600/30">
                  <div 
                    className={`h-full rounded transition-all duration-500 ${song.energy > 0.7 ? 'bg-gradient-to-r from-red-500 to-orange-500' : song.energy > 0.4 ? 'bg-gradient-to-r from-yellow-500 to-amber-500' : 'bg-gradient-to-r from-blue-500 to-cyan-500'}`} 
                    style={{ width: `${song.energy * 100}%` }}
                  ></div>
                </div>
                <div className="text-xs text-slate-500 mt-1 hidden md:block">{Math.round(song.energy * 100)}%</div>
              </div>

              {/* Favorite Button */}
              {onFavoriteToggle && (
                <button
                  onClick={() => onFavoriteToggle(song)}
                  className={`p-2 rounded-full transition-all duration-200 flex-shrink-0 ${
                    favorites.some(f => f.id === song.id)
                      ? 'text-red-500 hover:text-red-400'
                      : 'text-slate-400 hover:text-red-500'
                  }`}
                >
                  <Heart size={20} fill={favorites.some(f => f.id === song.id) ? 'currentColor' : 'none'} />
                </button>
              )}

              {/* Play Button */}
              <button
                onClick={() => setPlayingVideo(song.id)}
                className="text-white bg-gradient-to-br from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 p-2 rounded-full transition-all duration-200 shadow-lg shadow-red-900/30 hover:shadow-xl hover:shadow-red-500/20 hover:scale-110 flex-shrink-0"
              >
                <PlayCircle size={24} fill="currentColor" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
