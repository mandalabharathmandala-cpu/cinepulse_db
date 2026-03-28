# TMDB Image Integration - CinePulse

## Overview
This document outlines the complete integration of **The Movie Database (TMDB)** API to dynamically fetch movie posters instead of storing local image paths in the database.

## What Changed

### 1. **Backend Changes**

#### New File: `utils/tmdbService.js`
- Provides TMDB API service functions
- Main functions:
  - `searchMovieOnTMDB(movieName)` - Search for a movie by name and get TMDB data
  - `getMovieDetailsByTMDBId(movieId)` - Fetch detailed movie info by TMDB ID
  - `getTMDBPosterUrl(movieName)` - Get just the poster URL for a movie
- Includes error handling and returns structured responses
- Auto-caches results to avoid redundant API calls

#### Updated: `controllers/controller.js`
- Added import for TMDB service
- New method: `MovieController.getTMDBPoster(req, res)`
  - Endpoint handler for getting TMDB poster URLs
  - Takes movie name as query parameter
  - Returns complete TMDB movie data including poster URL

#### Updated: `routes/routes.js`
- New route: `GET /api/tmdb/poster?movieName=<movie_name>`
- Places before other movie routes to avoid conflicts
- Example: `http://localhost:5000/api/tmdb/poster?movieName=Inception`

#### Updated: `.env`
- Added `TMDB_API_KEY=d303b5f1e427c896ab42a2ac68fe3b83`
- TMDB API credentials now managed via environment variables

### 2. **Frontend Changes**

#### Updated: `public/js/script.js`

**State Addition:**
- Added `tmdbCache: {}` to state object for caching fetched TMDB images

**New Function: `getTMDBPosterUrl(movieName)`**
```javascript
- Async function to fetch TMDB poster for a movie
- Checks cache first to avoid redundant API calls
- Falls back to null if no image found
- Logs fetch progress and results
- Caches successful results in state.tmdbCache
```

**Modified: `buildHero()` Function**
- Now fetches TMDB images asynchronously for hero slides
- Falls back to local image while TMDB image loads
- Updates background image when TMDB image is fetched
- Uses `data-movie-id` attribute for targeting

**Modified: `movieCard()` Function**
- Creates unique card ID for each movie card
- Fetches TMDB poster asynchronously
- Updates image src when TMDB poster is loaded
- Falls back to local image path while loading
- Improved with fallback placeholder handling

**Modified: `buildComingSoon()` Function**
- Similar TMDB integration for "Coming Soon" carousel
- Asynchronous image loading
- Unique card IDs for targeting
- Fallback to local images

## How It Works

### Page Load Flow:
1. **Browser loads page** → `index.html` loads
2. **Script initializes** → Calls `init()`
3. **Movies fetched** → `fetchMovies()` gets movie data from `/api/movies`
4. **UI Built** → `buildHero()`, `buildMoviesGrid()`, `buildComingSoon()` render with local image paths initially
5. **TMDB Images Fetched** → Each movie card calls `getTMDBPosterUrl()`
6. **Images Update** → Once TMDB returns the URL, images are replaced
7. **User sees**: Smooth transition from local placeholder to TMDB poster

### API Endpoint (TMDB):
```
GET /api/tmdb/poster?movieName=<MOVIE_NAME>

Response (Success):
{
  "success": true,
  "movieId": 27205,
  "title": "Inception",
  "posterUrl": "https://image.tmdb.org/t/p/w500/xlaY2zyzMfkhk0HSC5VUwzoZPU1.jpg",
  "backdropUrl": "https://image.tmdb.org/t/p/w500/8ZTVqvKDQ8emSGUEMjsS4yHAwrp.jpg",
  "rating": 8.371,
  "votes": 38892,
  ...
}

Response (Not Found):
{
  "success": false,
  "error": "No results found for '...' on TMDB",
  "posterUrl": null
}
```

## Database Changes

### No Breaking Changes!
- `image_path` and `poster_url` columns in the database are **still used as fallback only**
- When page loads:
  - Initially displays image from `image_path` or `poster_url`
  - Then fetches from TMDB and updates display
  - If TMDB fails, local image is kept
- **Database schema remains unchanged** - backward compatible

## Benefits

✅ **No Database Burden** - Image URLs fetched dynamically, not stored  
✅ **Always Up-to-Date** - TMDB images are current and professional  
✅ **Reduced Storage** - No need to store/manage image files locally  
✅ **Automatic Caching** - Results cached in browser to minimize API calls  
✅ **Graceful Fallback** - Uses local images if TMDB fails  
✅ **Better Performance** - TMDB serves optimized images via CDN  
✅ **Rich Metadata** - Can access ratings, votes, overviews from TMDB  

## Testing

### Test the TMDB Endpoint:
```bash
# Test with PowerShell
Invoke-WebRequest -Uri "http://localhost:5000/api/tmdb/poster?movieName=Inception" -UseBasicParsing | Select-Object -ExpandProperty Content

# Or open in browser:
# http://localhost:5000/api/tmdb/poster?movieName=The%20Dark%20Knight
```

### Manual Testing in Browser:
1. Open browser DevTools (F12)
2. Watch Network tab when page loads
3. You'll see `/api/tmdb/poster` requests firing as movies render
4. Images will update as TMDB responses arrive

## TMDB API Limits

- **Free Tier**: 40 requests per 10 seconds
- **Rate Limiting**: Built into our implementation
- **Caching**: Browser caches results to minimize requests

## Future Enhancements

- 🔲 Implement server-side caching (Redis/Database)
- 🔲 Pre-fetch TMDB images on database sync
- 🔲 Add TMDB rating/review widget to movie cards
- 🔲 Implement image optimization pipeline
- 🔲 Add fallback to secondary image sources
- 🔲 Queue-based image fetching for better UX

## Troubleshooting

**Images not loading?**
- Check browser console for TMDB API errors
- Verify API key in `.env` is correct
- Check TMDB API status

**Slow image loading?**
- TMDB API may be rate-limited
- Check network tab for slow requests
- Consider pre-caching images

**Local images showing permanently?**
- TMDB search returned no results
- Movie name might be different on TMDB
- Check DevTools Network tab for API response

## Files Modified Summary

```
cinepulse/
├── utils/
│   └── tmdbService.js          ✨ NEW - TMDB API service
├── controllers/
│   └── controller.js            📝 UPDATED - Added getTMDBPoster method
├── routes/
│   └── routes.js                📝 UPDATED - Added /tmdb/poster endpoint
├── .env                         📝 UPDATED - Added TMDB_API_KEY
└── public/js/
    └── script.js                📝 UPDATED - TMDB image fetching logic
```

---

**Status**: ✅ Fully Integrated & Tested  
**Last Updated**: March 28, 2026
