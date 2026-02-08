import React from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title } from 'chart.js';
import { Bar, Pie } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title);

export default function Dashboard({ playlist, stats }) {
  if (!playlist || playlist.length === 0) return <div className="flex items-center justify-center h-64 text-slate-400">No playlist data to display</div>;

  // Bar chart: Energy levels per song
  const energyLabels = playlist.map(song => song.title.length > 20 ? song.title.substring(0, 20) + '...' : song.title);
  const energyData = playlist.map(song => song.energy);

  const barData = {
    labels: energyLabels,
    datasets: [{
      label: 'Energy Level',
      data: energyData,
      backgroundColor: energyData.map(e => e > 0.7 ? '#EF4444' : e > 0.4 ? '#F59E0B' : '#3B82F6'),
      borderColor: energyData.map(e => e > 0.7 ? '#DC2626' : e > 0.4 ? '#D97706' : '#2563EB'),
      borderWidth: 2,
      borderRadius: 8,
      borderSkipped: false,
    }],
  };

  // Pie chart: Energy distribution buckets
  const lowEnergy = playlist.filter(s => s.energy <= 0.4).length;
  const mediumEnergy = playlist.filter(s => s.energy > 0.4 && s.energy <= 0.7).length;
  const highEnergy = playlist.filter(s => s.energy > 0.7).length;

  const pieData = {
    labels: ['Low Energy', 'Medium Energy', 'High Energy'],
    datasets: [{
      data: [lowEnergy, mediumEnergy, highEnergy],
      backgroundColor: ['#3B82F6', '#F59E0B', '#EF4444'],
      borderWidth: 0,
      borderRadius: 8,
    }],
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="bg-gradient-to-br from-slate-800 to-slate-900/50 backdrop-blur-sm p-8 rounded-3xl border border-slate-700/50 shadow-2xl">
        <h2 className="text-3xl font-bold mb-6 text-white bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Playlist Analytics 📊</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-700/30 backdrop-blur-sm p-6 rounded-2xl text-center border border-slate-600/30 hover:shadow-lg hover:shadow-green-500/10 transition-all duration-300">
            <p className="text-slate-400 text-sm uppercase tracking-wide mb-2">Avg Tempo</p>
            <p className="text-4xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">{stats?.avgTempo || 0} BPM</p>
          </div>
          <div className="bg-slate-700/30 backdrop-blur-sm p-6 rounded-2xl text-center border border-slate-600/30 hover:shadow-lg hover:shadow-blue-500/10 transition-all duration-300">
            <p className="text-slate-400 text-sm uppercase tracking-wide mb-2">Total Songs</p>
            <p className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">{playlist.length}</p>
          </div>
          <div className="bg-slate-700/30 backdrop-blur-sm p-6 rounded-2xl text-center border border-slate-600/30 hover:shadow-lg hover:shadow-purple-500/10 transition-all duration-300">
            <p className="text-slate-400 text-sm uppercase tracking-wide mb-2">Mood Detected</p>
            <p className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">{stats?.moodDetected || 'N/A'}</p>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-gradient-to-br from-slate-800 to-slate-900/50 backdrop-blur-sm p-8 rounded-3xl border border-slate-700/50 shadow-2xl">
          <h3 className="text-2xl font-semibold mb-6 text-white bg-gradient-to-r from-indigo-400 to-blue-400 bg-clip-text text-transparent">Energy Levels per Song</h3>
          <Bar data={barData} options={{
            responsive: true,
            plugins: { legend: { display: false } },
            scales: {
              y: {
                beginAtZero: true,
                max: 1,
                grid: { color: 'rgba(148, 163, 184, 0.1)' },
                ticks: { color: 'slate-400', callback: value => `${(value * 100).toFixed(0)}%` }
              },
              x: {
                grid: { color: 'rgba(148, 163, 184, 0.1)' },
                ticks: { color: 'slate-400', maxRotation: 45, minRotation: 45 }
              }
            },
            animation: {
              duration: 2000,
              easing: 'easeOutQuart'
            }
          }} />
        </div>
        <div className="bg-gradient-to-br from-slate-800 to-slate-900/50 backdrop-blur-sm p-8 rounded-3xl border border-slate-700/50 shadow-2xl flex flex-col items-center justify-center">
          <h3 className="text-2xl font-semibold mb-6 text-white bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">Energy Distribution</h3>
          <div className="w-80 h-80">
            <Pie data={pieData} options={{
              responsive: true,
              plugins: {
                legend: {
                  position: 'bottom',
                  labels: { color: 'slate-200', font: { size: 14 } }
                }
              },
              animation: {
                duration: 2000,
                easing: 'easeOutQuart'
              }
            }} />
          </div>
        </div>
      </div>
    </div>
  );
}
