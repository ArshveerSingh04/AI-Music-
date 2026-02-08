# TODO for Adding Features to Mood Music Recommender

## Current Work
The project is a mood-based music recommender using YouTube API. Login removed. Backend serves /api/recommend without auth. Frontend has MoodSelector, SongList, and unused Dashboard.

## Key Technical Concepts
- React 18 with Vite for frontend.
- Tailwind CSS for styling.
- Chart.js and react-chartjs-2 for visualizations.
- Lucide-react for icons.
- Axios for API calls.
- localStorage for client-side persistence (favorites, recent moods).
- No backend changes; all features client-side.

## Relevant Files and Code
- frontend/src/App.jsx: Main app state (currentMood, playlist, playlistStats). Renders MoodSelector and SongList. Will add favorites/recentMoods state, tabs, Dashboard integration.
  - Current: handleGenerate calls API, sets playlist/stats.
- frontend/src/components/MoodSelector.jsx: Mood buttons and custom input. Will add recent moods buttons.
  - Current: onSelect(mood) callback.
- frontend/src/components/SongList.jsx: Displays songs with play buttons. Will add heart for favorites.
  - Current: Maps songs to cards with thumbnail, title, artist, energy bar, YouTube embed.
- frontend/src/components/Dashboard.jsx: Old ML charts (accuracy, KNN, data split). Will repurpose for playlist stats (bar for energy/tempo per song, pie for mood/energy distribution).
  - Current: Bar and Pie charts with hardcoded ML data.

## Problem Solving
- No auth/DB, so use localStorage for favorites (array of song objects) and recentMoods (array of strings, max 5).
- Charts: Use playlist data to generate datasets dynamically (e.g., labels=song titles, data=energies).
- Tabs: Use state for active tab ("recommendations" or "favorites"), conditional render SongList or favorites list.
- Persistence: useEffect to load/save on mount/update.

## Pending Tasks and Next Steps
1. Edit frontend/src/App.jsx: 
   - Add state: favorites = [], recentMoods = [], activeTab = "recommendations".
   - useEffect: Load from localStorage on mount; save favorites/recentMoods on change.
   - Add handleFavoriteToggle(song) to add/remove from favorites.
   - Add handleMoodSelect(mood) to update recentMoods (slice to 5, unshift mood, save).
   - Render tabs (buttons for "Recommendations" and "Favorites").
   - Conditional: If activeTab === "recommendations", render MoodSelector, SongList (pass onFavoriteToggle), Dashboard (if playlist.length > 0).
   - If "favorites", render filtered SongList with favorites.
   - Pass recentMoods to MoodSelector.

2. Edit frontend/src/components/MoodSelector.jsx:
   - Add props: recentMoods = [].
   - Below predefined moods, add section: "Recent Moods" with buttons mapping recentMoods to onSelect (if not empty).

3. Edit frontend/src/components/SongList.jsx:
   - Add props: onFavoriteToggle(song), favorites = [] (to check if song is favorite).
   - In song card, add heart icon button next to play button.
   - Heart: Use Heart icon from lucide-react; filled if song.id in favorites, outline otherwise.
   - On click: Call onFavoriteToggle(song).
   - For favorites tab, filter songs to only favorites.

4. Edit frontend/src/components/Dashboard.jsx:
   - Add props: playlist = [], stats = {}.
   - If !playlist.length, show "No playlist yet".
   - Bar chart: Labels = song titles (truncate), data = song.energies (or tempos).
   - Pie chart: Data for energy distribution (e.g., low/medium/high buckets).
   - Remove old ML code (accuracy, KNN, data split).
   - Use stats.avgTempo in title.

5. After edits: Restart frontend (`cd frontend && npm run dev`).
   - Test: Select mood, see playlist/charts update, favorite songs, switch to Favorites tab, see recent moods appear, play videos.

Quote from recent conversation: "add some more features in the website if you can" - Approved plan for favorites, charts, recent moods.
