import React, { useState } from 'react';

const moods = [
  { name: "Happy", emoji: "😊", color: "bg-gradient-to-br from-yellow-400 to-yellow-600" },
  { name: "Sad", emoji: "😢", color: "bg-gradient-to-br from-blue-400 to-blue-600" },
  { name: "Energetic", emoji: "⚡", color: "bg-gradient-to-br from-red-400 to-red-600" },
  { name: "Chill", emoji: "🍃", color: "bg-gradient-to-br from-green-400 to-green-600" },
  { name: "Focused", emoji: "🧠", color: "bg-gradient-to-br from-indigo-400 to-indigo-600" },
  { name: "Romantic", emoji: "❤️", color: "bg-gradient-to-br from-pink-400 to-pink-600" },
  { name: "Angry", emoji: "🔥", color: "bg-gradient-to-br from-orange-400 to-orange-600" },
  { name: "Stressed", emoji: "😰", color: "bg-gradient-to-br from-purple-400 to-purple-600" },
];

export default function MoodSelector({ onSelect, selected, recentMoods = [] }) {
  const [customMood, setCustomMood] = useState("");

  return (
    <div className="bg-slate-800/80 backdrop-blur-sm p-6 rounded-2xl shadow-2xl border border-slate-700/50 animate-fade-in">
      <h2 className="text-2xl font-bold mb-6 text-white bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">How are you feeling today?</h2>
      
      <div className="grid grid-cols-2 gap-4 mb-4">
        {moods.map((m) => (
          <button
            key={m.name}
            onClick={() => onSelect(m.name)}
            className={`p-4 rounded-2xl flex flex-col items-center gap-2 transition-all duration-300 ease-out hover:scale-105 hover:shadow-2xl 
              ${selected === m.name 
                ? `${m.color} text-white scale-110 shadow-2xl ring-2 ring-white/20` 
                : 'bg-slate-700/50 hover:bg-slate-600/50 text-slate-200 border border-slate-600/50'
              }`}
          >
            <span className="text-3xl">{m.emoji}</span>
            <span className="text-base font-semibold">{m.name}</span>
          </button>
        ))}
      </div>

      {recentMoods.length > 0 && (
        <div className="mb-4">
          <h3 className="text-sm font-semibold text-slate-300 mb-2">Recent Moods</h3>
          <div className="flex flex-wrap gap-2">
            {recentMoods.map((mood) => (
              <button
                key={mood}
                onClick={() => onSelect(mood)}
                className={`px-3 py-1 rounded-lg text-sm font-medium transition-all duration-200 ${
                  selected === mood
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-700/50 text-slate-300 hover:bg-slate-600/50'
                }`}
              >
                {mood}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="relative">
        <input 
          type="text" 
          placeholder="Or type your mood..."
          className="w-full bg-slate-900/50 border border-slate-600/50 rounded-xl py-4 px-5 focus:ring-4 focus:ring-blue-500/30 outline-none transition-all duration-200 placeholder:text-slate-400"
          value={customMood}
          onChange={(e) => setCustomMood(e.target.value)}
        />
        <button 
          onClick={() => onSelect(customMood)}
          className="w-full mt-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 py-3 rounded-xl font-bold transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105 text-white disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={!customMood.trim()}
        >
          Generate Playlist
        </button>
      </div>
    </div>
  );
}
