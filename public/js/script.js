// ══════════════════════════════════════════════════════════════
//  CINEPULSE — Dynamic Data from API
// ══════════════════════════════════════════════════════════════

const CITIES = [
  {name:'Mumbai',icon:'🏙️'},{name:'Kochi',icon:'🌴'},{name:'Delhi-NCR',icon:'🏛️'},
  {name:'Bengaluru',icon:'🌆'},{name:'Hyderabad',icon:'🕌'},{name:'Chandigarh',icon:'🌿'},
  {name:'Ahmedabad',icon:'🏰'},{name:'Pune',icon:'🎭'},{name:'Chennai',icon:'⛪'},{name:'Kolkata',icon:'🌉'}
];

const SHOWTIMES = ['10:30 AM','01:00 PM','04:15 PM','07:30 PM','10:45 PM'];

// ══ STATE ══
let state = {
  lang: 'All',
  genre: 'All',
  format: 'All',
  sidebarLang: [],
  sidebarGenre: [],
  sidebarFormat: [],
  selectedDate: 0,
  selectedTime: null,
  selectedSeats: [], // Array to store selected seat IDs (e.g., ['A1', 'A2', 'B1'])
  currentMovie: null,
  city: 'Chennai',
  heroIdx: 0,
  maxHeroSlides: 10, // Number of hero slides
  searchQ: '',
  allMovies: [],
  nowShowingMovies: [],
  comingSoonMovies: [],
  tmdbCache: {}, // Cache for TMDB images to avoid multiple API calls
  user: null, // Current logged-in user
  sessionToken: null // Session token for authenticated requests
};

// ══ API FETCH ══
async function fetchMovies() {
  try {
    console.log('🔄 Fetching movies from API...');
    const res = await fetch('/api/movies');
    
    if (!res.ok) {
      throw new Error(`HTTP Error: ${res.status} ${res.statusText}`);
    }
    
    const data = await res.json();
    console.log('✅ API Response:', data);
    
    if (data.success && Array.isArray(data.data)) {
      state.allMovies = data.data;
      console.log(`✅ Loaded ${state.allMovies.length} total movies`);
      
      state.nowShowingMovies = state.allMovies.filter(m => m.now_showing === 1);
      state.comingSoonMovies = state.allMovies.filter(m => m.now_showing === 0);
      
      console.log(`✅ Now Showing: ${state.nowShowingMovies.length} movies`);
      console.log(`✅ Coming Soon: ${state.comingSoonMovies.length} movies`);
      
      return state.allMovies;
    } else {
      throw new Error(data.error || 'Invalid API response format');
    }
  } catch (err) {
    console.error('❌ Error fetching movies:', err.message);
    toast('Error loading movies. Please refresh.', 'error');
  }
  return [];
}

async function searchMovies(query) {
  try {
    console.log('🔄 Searching movies...');
    const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
    
    if (!res.ok) {
      throw new Error(`HTTP Error: ${res.status} ${res.statusText}`);
    }
    
    const data = await res.json();
    console.log('✅ Search results:', data);
    
    if (data.success && Array.isArray(data.data)) {
      return data.data;
    } else {
      throw new Error(data.error || 'Invalid search response');
    }
  } catch (err) {
    console.error('❌ Error searching movies:', err.message);
  }
  return [];
}

// ══ TMDB IMAGE FETCH ══
/**
 * Get TMDB poster image for a movie
 * @param {string} movieName - Movie name to search
 * @returns {Promise<string>} - TMDB poster URL or fallback placeholder
 */
async function getTMDBPosterUrl(movieName) {
  try {
    // Check cache first
    if (state.tmdbCache[movieName]) {
      return state.tmdbCache[movieName];
    }

    console.log(`🔄 Fetching TMDB image for: ${movieName}`);
    const res = await fetch(`/api/tmdb/poster?movieName=${encodeURIComponent(movieName)}`);
    
    if (!res.ok) {
      console.warn(`⚠️ TMDB API Error: ${res.status}`);
      return null;
    }

    const data = await res.json();
    
    if (data.success && data.posterUrl) {
      console.log(`✅ TMDB Image found for ${movieName}: ${data.posterUrl}`);
      // Cache the result
      state.tmdbCache[movieName] = data.posterUrl;
      return data.posterUrl;
    } else {
      console.warn(`⚠️ No TMDB image found for: ${movieName}`);
      return null;
    }
  } catch (err) {
    console.error(`❌ Error fetching TMDB image for ${movieName}:`, err.message);
    return null;
  }
}

// ═══════════════════════════════════════════════════════════
async function init() {
  console.log('🎬 CinePulse - Initializing App...');
  
  try {
    buildOfferTicker();
    buildSidebarFilters();
    buildCityGrid();
    
    console.log('🔄 Fetching movies from database...');
    // Fetch movies from API
    await fetchMovies();
    
    console.log('🔧 Building UI with fetched data...');
    // Then build UI with data
    buildHero();
    buildLangTabs();
    buildGenreChips();
    buildMoviesGrid();
    buildComingSoon();
    buildExploreChips();
    startHeroAuto();
    startLiveCounter();
    
    console.log('✅ CinePulse - App Initialized Successfully!');
  } catch (err) {
    console.error('❌ Initialization Error:', err);
    toast('Error loading CinePulse. Please refresh the page.', 'error');
  }
}

// ── OFFER TICKER ──
function buildOfferTicker() {
  const offers = [
    '🎟️ Book 2 tickets & get ₹150 OFF with code CINE150',
    '💳 Pay with HDFC card & get 20% cashback',
    '🎬 Get ₹100 off on your first booking · Use FIRST100',
    '🌙 Night shows · 10PM+ · Extra 10% off with NIGHTOWL',
    '👫 Couple seats available · Select cinemas',
    '📱 Download the app & get ₹75 instant discount',
    '🏆 Latest blockbuster · Advance booking now open',
    '⭐ Superhit movies · Pre-book & save ₹50',
    '🎊 Weekend special · Buy 3 get 1 free · WEEKEND3',
    '💰 Zero booking fees on select shows today',
  ];
  const doubled = [...offers,...offers];
  document.getElementById('offer-scroll').innerHTML = doubled.map(o=>`<div class="offer-item">${o}</div>`).join('');
}

// ── HERO ──
function buildHero() {
  const films = state.nowShowingMovies.slice(0, 10); // Show up to 10 movies
  if (!films.length) return;
  
  const slidesEl = document.getElementById('hero-slides');
  const dotsEl = document.getElementById('hero-dots');
  
  slidesEl.innerHTML = films.map((m, i) => {
    let langs = m.languages;
    if (typeof langs === 'string') {
      langs = langs.startsWith('[') ? JSON.parse(langs) : langs.split(',').map(l => l.trim());
    }
    let genres = m.genres;
    if (typeof genres === 'string') {
      genres = genres.startsWith('[') ? JSON.parse(genres) : genres.split(',').map(g => g.trim());
    }
    const firstLang = Array.isArray(langs) ? langs[0] : 'Movie';
    const firstGenre = Array.isArray(genres) ? genres[0] : 'Film';
    
    // Load TMDB image asynchronously
    const imageUrl = m.image_path || m.poster_url || '/images/placeholder.jpg';
    getTMDBPosterUrl(m.title).then(tmdbUrl => {
      const slide = document.querySelector(`.hero-slide[data-movie-id="${m.id}"]`);
      if (slide && tmdbUrl) {
        slide.style.backgroundImage = `url('${tmdbUrl}')`;
      }
    });
    
    return `
    <div class="hero-slide" data-movie-id="${m.id}" style="background-image:url('${imageUrl}');" data-index="${i}">
      <div class="hero-slide-decoration"></div>
      <div class="hero-content">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:8px;">
          <div class="hero-slide-number">${String(i + 1).padStart(2, '0')}</div>
          <div class="hero-lang-badge">${firstLang} · ${m.certification}</div>
        </div>
        <div class="hero-title">${m.title}</div>
        <div class="hero-meta">
          ${m.duration ? `<span>⏱️ ${m.duration}</span>` : ''}
          <span>🎬 ${firstGenre}</span>
          ${m.rating ? `<span class="hero-rating-badge">★ ${m.rating}/10</span>` : ''}
          ${m.votes ? `<span>👍 ${(m.votes/1000).toFixed(0)}K Votes</span>` : ''}
        </div>
        <div class="hero-actions">
          <button class="btn-book" onclick="openBooking(${m.id})">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M20 12v-2a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v2a2 2 0 0 1 0 4v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2a2 2 0 0 1 0-4z"/></svg>
            Book Tickets
          </button>
          <button class="btn-trailer" onclick="toast('Trailer launching soon! 🎬','gold')">▶ Trailer</button>
        </div>
      </div>
    </div>
    `;
  }).join('');
  
  dotsEl.innerHTML = films.map((_, i) => `<div class="hero-dot ${i === 0 ? 'active' : ''}" onclick="goHero(${i})" title="Slide ${i + 1}"></div>`).join('');
  
  // Update max slides for proper navigation
  state.maxHeroSlides = films.length;
}

function goHero(i) {
  const maxSlides = state.maxHeroSlides || 10;
  state.heroIdx = (i + maxSlides) % maxSlides;
  document.getElementById('hero-slides').style.transform=`translateX(-${state.heroIdx*100}%)`;
  document.querySelectorAll('.hero-dot').forEach((d,j)=>d.classList.toggle('active',j===state.heroIdx));
  console.log(`🎬 Hero slide: ${state.heroIdx + 1}/${maxSlides}`);
}

function heroNav(dir) {
  const maxSlides = state.maxHeroSlides || 10;
  goHero((state.heroIdx + dir + maxSlides) % maxSlides);
}

function startHeroAuto() {
  setInterval(()=>heroNav(1),5000);
}

// ── SIDEBAR ──
function buildSidebarFilters() {
  // Extract unique languages and genres from movies
  const langSet = new Set();
  const genreSet = new Set();
  const formatSet = new Set(['2D', '3D', '4DX', 'IMAX', 'MX4D']);
  
  state.allMovies.forEach(m => {
    try {
      let langs = m.languages;
      if (typeof langs === 'string') {
        langs = langs.startsWith('[') ? JSON.parse(langs) : langs.split(',').map(l => l.trim());
      }
      if (Array.isArray(langs)) langs.forEach(l => langSet.add(l));
      
      let genres = m.genres;
      if (typeof genres === 'string') {
        genres = genres.startsWith('[') ? JSON.parse(genres) : genres.split(',').map(g => g.trim());
      }
      if (Array.isArray(genres)) genres.forEach(g => genreSet.add(g));
    } catch (e) { console.warn('Error parsing sidebar filters:', e); }
  });
  
  const langArray = Array.from(langSet);
  const genreArray = Array.from(genreSet).slice(0, 8);
  const formatArray = Array.from(formatSet);
  
  const langEl = document.getElementById('lang-filter-chips');
  const genreEl = document.getElementById('genre-filter-chips');
  const fmtEl = document.getElementById('format-filter-chips');
  
  if (langEl) langEl.innerHTML = langArray.map(l => `<button class="filter-chip" onclick="toggleSidebarFilter('lang','${l}',this)">${l}</button>`).join('');
  if (genreEl) genreEl.innerHTML = genreArray.map(g => `<button class="filter-chip" onclick="toggleSidebarFilter('genre','${g}',this)">${g}</button>`).join('');
  if (fmtEl) fmtEl.innerHTML = formatArray.map(f => `<button class="filter-chip" onclick="toggleSidebarFilter('format','${f}',this)">${f}</button>`).join('');
}

function toggleSidebarFilter(type,val,el) {
  const arr=state['sidebar'+type[0].toUpperCase()+type.slice(1)];
  const idx=arr.indexOf(val);
  if(idx>-1){arr.splice(idx,1);el.classList.remove('active');}
  else{arr.push(val);el.classList.add('active');}
  buildMoviesGrid();
}

function clearFilter(type) {
  state['sidebar'+type[0].toUpperCase()+type.slice(1)]=[];
  document.querySelectorAll('#'+type+'-filter-chips .filter-chip').forEach(c=>c.classList.remove('active'));
  buildMoviesGrid();
}

// ── LANG TABS ──
function buildLangTabs() {
  // Extract unique languages from all movies
  const langSet = new Set(['All']);
  state.allMovies.forEach(m => {
    try {
      let langs = m.languages;
      // Handle both JSON array and comma-separated string formats
      if (typeof langs === 'string') {
        if (langs.startsWith('[')) {
          langs = JSON.parse(langs);
        } else {
          langs = langs.split(',').map(l => l.trim());
        }
      }
      if (Array.isArray(langs)) langs.forEach(l => langSet.add(l));
    } catch (e) { console.warn('Error parsing languages:', e); }
  });
  const tabs = Array.from(langSet);
  
  document.getElementById('lang-tabs').innerHTML=tabs.map(t=>`
    <button class="lang-tab ${t==='All'?'active':''}" onclick="setLang('${t}',this)">${t}</button>
  `).join('');
}

function setLang(lang,el) {
  state.lang=lang;
  document.querySelectorAll('.lang-tab').forEach(t=>t.classList.remove('active'));
  el.classList.add('active');
  document.getElementById('now-showing-title').textContent=lang==='All'?`Movies in ${state.city}`:`${lang} Movies in ${state.city}`;
  buildMoviesGrid();
}

// ── GENRE CHIPS ──
function buildGenreChips() {
  // Extract unique genres from all movies
  const genreSet = new Set(['All']);
  state.allMovies.forEach(m => {
    try {
      let genres = m.genres;
      // Handle both JSON array and comma-separated string formats
      if (typeof genres === 'string') {
        if (genres.startsWith('[')) {
          genres = JSON.parse(genres);
        } else {
          genres = genres.split(',').map(g => g.trim());
        }
      }
      if (Array.isArray(genres)) genres.forEach(g => genreSet.add(g));
    } catch (e) { console.warn('Error parsing genres:', e); }
  });
  const genres = Array.from(genreSet);
  
  document.getElementById('genre-chips').innerHTML=genres.map(g=>`
    <button class="genre-chip ${g==='All'?'active':''}" onclick="setGenre('${g}',this)">${g}</button>
  `).join('');
}

function setGenre(genre,el) {
  state.genre=genre;
  document.querySelectorAll('#genre-chips .genre-chip').forEach(c=>c.classList.remove('active'));
  el.classList.add('active');
  buildMoviesGrid();
}

// ── MOVIES GRID ──
function buildMoviesGrid(movies) {
  let filtered = (movies || state.nowShowingMovies);
  
  if (state.lang !== 'All') {
    filtered = filtered.filter(m => {
      let langs = m.languages;
      if (typeof langs === 'string') {
        langs = langs.startsWith('[') ? JSON.parse(langs) : langs.split(',').map(l => l.trim());
      }
      return Array.isArray(langs) && langs.includes(state.lang);
    });
  }
  
  if (state.genre !== 'All') {
    filtered = filtered.filter(m => {
      let genres = m.genres;
      if (typeof genres === 'string') {
        genres = genres.startsWith('[') ? JSON.parse(genres) : genres.split(',').map(g => g.trim());
      }
      return Array.isArray(genres) && genres.includes(state.genre);
    });
  }
  
  if (state.sidebarLang.length) {
    filtered = filtered.filter(m => {
      let langs = m.languages;
      if (typeof langs === 'string') {
        langs = langs.startsWith('[') ? JSON.parse(langs) : langs.split(',').map(l => l.trim());
      }
      return Array.isArray(langs) && state.sidebarLang.some(l => langs.includes(l));
    });
  }
  
  if (state.sidebarGenre.length) {
    filtered = filtered.filter(m => {
      let genres = m.genres;
      if (typeof genres === 'string') {
        genres = genres.startsWith('[') ? JSON.parse(genres) : genres.split(',').map(g => g.trim());
      }
      return Array.isArray(genres) && state.sidebarGenre.some(g => genres.includes(g));
    });
  }
  
  if (state.searchQ) {
    filtered = filtered.filter(m => m.title.toLowerCase().includes(state.searchQ.toLowerCase()));
  }
  
  const grid = document.getElementById('movies-grid');
  if (!filtered.length) {
    grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:40px;color:var(--muted);">No movies found matching your filters.</div>';
    return;
  }
  grid.innerHTML = filtered.map((m, i) => movieCard(m, i)).join('');
}

function movieCard(m, i) {
  const delay = Math.min(i * 40, 400);
  const ratingHtml = m.rating ? `<div class="card-rating"><span class="star">★</span>${m.rating}<span class="card-votes">${m.votes}</span></div>` : '';
  
  let langs = m.languages;
  if (typeof langs === 'string') {
    langs = langs.startsWith('[') ? JSON.parse(langs) : langs.split(',').map(l => l.trim());
  }
  const langDisplay = Array.isArray(langs) ? langs.join(', ') : 'Movie';
  const fallbackImage = m.image_path || m.poster_url || '/images/placeholder.jpg';
  
  // Load TMDB image asynchronously
  const cardId = `movie-card-${m.id}-${i}`;
  getTMDBPosterUrl(m.title).then(tmdbUrl => {
    const imgEl = document.querySelector(`#${cardId} img`);
    if (imgEl && tmdbUrl) {
      imgEl.src = tmdbUrl;
    }
  });
  
  return `<div class="movie-card fade-in" id="${cardId}" style="animation-delay:${delay}ms;" onclick="openBooking(${m.id})">
    <div class="movie-poster">
      <img src="${fallbackImage}" alt="${m.title}" loading="lazy" onerror="this.parentElement.innerHTML='<div class=\'movie-poster-fallback\'><span>🎬</span><div class=\'fb-title\'>${m.title}</div></div>'">
      ${ratingHtml}
      <div class="card-hover-overlay">
        <button class="card-book-btn" onclick="event.stopPropagation();openBooking(${m.id})">🎟 Book Now</button>
      </div>
    </div>
    <div class="movie-info">
      <div class="movie-title">${m.title}</div>
      <div class="movie-cert-lang">${m.certification} · ${langDisplay}</div>
    </div>
  </div>`;
}

function showAllMovies() {
  state.lang = 'All';
  state.genre = 'All';
  state.searchQ = '';
  document.querySelectorAll('.lang-tab').forEach((t, i) => t.classList.toggle('active', i === 0));
  document.querySelectorAll('#genre-chips .genre-chip').forEach((c, i) => c.classList.toggle('active', i === 0));
  buildMoviesGrid();
}

// ── COMING SOON ──
function buildComingSoon() {
  const coming = state.comingSoonMovies || [];
  if (!coming.length) {
    document.getElementById('coming-scroll').innerHTML = '<div style="padding:20px;color:var(--muted);">No upcoming movies.</div>';
    return;
  }
  document.getElementById('coming-scroll').innerHTML = coming.map((m, idx) => {
    let langs = m.languages;
    if (typeof langs === 'string') {
      langs = langs.startsWith('[') ? JSON.parse(langs) : langs.split(',').map(l => l.trim());
    }
    const firstLang = Array.isArray(langs) ? langs[0] : 'Movie';
    const fallbackImage = m.image_path || m.poster_url || '/images/placeholder.jpg';
    const cardId = `coming-card-${m.id}-${idx}`;
    
    // Load TMDB image asynchronously
    getTMDBPosterUrl(m.title).then(tmdbUrl => {
      const imgEl = document.querySelector(`#${cardId} img.coming-poster`);
      if (imgEl && tmdbUrl) {
        imgEl.src = tmdbUrl;
      }
    });
    
    return `
    <div class="coming-card" id="${cardId}" onclick="toast('${m.title} coming soon! 🎬','gold')">
      <img class="coming-poster" src="${fallbackImage}" alt="${m.title}" onerror="this.outerHTML='<div class=\'coming-poster-fb\'><span>🎬</span></div>'">
      <div class="coming-info">
        <div class="coming-date">Coming Soon</div>
        <div class="coming-title">${m.title}</div>
        <div class="coming-lang">${firstLang}</div>
      </div>
    </div>
  `;
  }).join('');
}

function scrollCarousel(dir) {
  const el=document.getElementById('coming-scroll');
  el.scrollBy({left:dir*220,behavior:'smooth'});
}

// ── EXPLORE CHIPS ──
function buildExploreChips() {
  // Extract languages and genres from movies
  const langSet = new Set();
  const genreSet = new Set();
  state.allMovies.forEach(m => {
    try {
      let langs = m.languages;
      if (typeof langs === 'string') {
        langs = langs.startsWith('[') ? JSON.parse(langs) : langs.split(',').map(l => l.trim());
      }
      if (Array.isArray(langs)) langs.forEach(l => langSet.add(l));
      
      let genres = m.genres;
      if (typeof genres === 'string') {
        genres = genres.startsWith('[') ? JSON.parse(genres) : genres.split(',').map(g => g.trim());
      }
      if (Array.isArray(genres)) genres.forEach(g => genreSet.add(g));
    } catch (e) { console.warn('Error in buildExploreChips:', e); }
  });
  
  const langArray = Array.from(langSet);
  const genreArray = Array.from(genreSet);
  
  document.getElementById('explore-lang-chips').innerHTML = langArray.map((l, idx) => {
    const tabIdx = Array.from(document.querySelectorAll('.lang-tab')).findIndex(el => el.textContent.trim() === l);
    return `<div class="genre-chip" onclick="setLang('${l}',document.querySelectorAll('.lang-tab')[${tabIdx}]);scrollTo(0,320);">${l} Movies</div>`;
  }).join('');
  
  document.getElementById('explore-genre-chips').innerHTML = genreArray.map((g, idx) => {
    const chipIdx = Array.from(document.querySelectorAll('#genre-chips .genre-chip')).findIndex(el => el.textContent.trim() === g);
    return `<div class="genre-chip" onclick="setGenre('${g}',document.querySelectorAll('#genre-chips .genre-chip')[${chipIdx}]);scrollTo(0,320);">${g} Movies</div>`;
  }).join('');
}

// ── CITY ──
function buildCityGrid() {
  document.getElementById('city-grid').innerHTML=CITIES.map(c=>`
    <div class="city-btn2 ${c.name===state.city?'active':''}" onclick="selectCity('${c.name}')">
      <div class="city-icon">${c.icon}</div>
      <div class="city-name">${c.name}</div>
    </div>
  `).join('');
}

function filterCities(q) {
  document.querySelectorAll('.city-btn2').forEach(el=>{
    el.style.display=el.querySelector('.city-name').textContent.toLowerCase().includes(q.toLowerCase())?'':'none';
  });
}

function selectCity(name) {
  state.city=name;
  document.getElementById('current-city').textContent=name;
  document.getElementById('now-showing-title').textContent=`Movies in ${name}`;
  closeCityModal();
  toast(`Showing movies in ${name} 📍`,'gold');
  buildCityGrid();
}

function detectCity() {
  toast('Detecting your location... 📡','gold');
  setTimeout(()=>{selectCity('Chennai');},1200);
}

function openCityModal(){document.getElementById('city-modal').classList.add('open');}
function closeCityModal(){document.getElementById('city-modal').classList.remove('open');}

// ── BOOKING MODAL ──
function openBooking(id) {
  const m = state.allMovies.find(x => x.id === id);
  if (!m) { return; }
  state.currentMovie = m;
  state.selectedDate = 0;
  state.selectedTime = null;
  state.selectedSeats = []; // Reset selected seats
  buildModalHeader(m);
  buildModalDates();
  buildModalTimes(m);
  generateSeats(); // Generate seat layout
  updateModalFooter(m);
  hideSeatSection(); // Hide seats section until date/time selected
  document.getElementById('booking-modal').classList.add('open');
}

function closeModal() { document.getElementById('booking-modal').classList.remove('open'); }

function buildModalHeader(m) {
  let langs = m.languages;
  if (typeof langs === 'string') {
    langs = langs.startsWith('[') ? JSON.parse(langs) : langs.split(',').map(l => l.trim());
  }
  let genres = m.genres;
  if (typeof genres === 'string') {
    genres = genres.startsWith('[') ? JSON.parse(genres) : genres.split(',').map(g => g.trim());
  }
  document.getElementById('modal-header').innerHTML = `
    <img class="modal-poster" src="${m.image_path || m.poster_url}" alt="${m.title}" onerror="this.outerHTML='<div class=\\'modal-poster-fb\\'>🎬</div>'">
    <div style="flex:1">
      <div class="modal-title">${m.title}</div>
      <div class="modal-meta">
        ${langs.map(l => `<span class="modal-meta-badge">${l}</span>`).join('')}
        <span class="modal-meta-badge">${m.certification}</span>
        ${genres.map(g => `<span class="modal-meta-badge">${g}</span>`).join('')}
      </div>
      ${m.rating ? `<div class="modal-rating-row">
        <div class="modal-score">★ ${m.rating}/10</div>
        <div class="modal-votes">${m.votes} Votes</div>
      </div>` : '<div style="font-size:13px;color:var(--gold);">🔥 Coming Soon — Be First!</div>'}
    </div>
  `;
}

function buildModalDates() {
  const days=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  const today=new Date();
  document.getElementById('modal-dates').innerHTML=Array.from({length:8},(_,i)=>{
    const d=new Date(today);d.setDate(today.getDate()+i);
    const label=i===0?'Today':i===1?'Tmrw':days[d.getDay()];
    return `<div class="date-chip ${i===0?'sel':''}" onclick="selectDate(${i},this)">
      <div class="dc-day">${label}</div>
      <div class="dc-num">${d.getDate()}</div>
    </div>`;
  }).join('');
}

function selectDate(i,el) {
  state.selectedDate=i;state.selectedTime=null;
  document.querySelectorAll('.date-chip').forEach(c=>c.classList.remove('sel'));
  el.classList.add('sel');
  buildModalTimes(state.currentMovie);
  updateModalFooter(state.currentMovie);
}

function buildModalTimes(m) {
  const availabilities=[38,6,0,28,45];
  document.getElementById('modal-times').innerHTML=SHOWTIMES.map((t,i)=>{
    const avail=availabilities[i];
    const isFull=avail===0;
    const isLow=avail>0&&avail<10;
    return `<div class="time-chip ${isFull?'full':''} ${isLow&&!isFull?'low':''}" onclick="${isFull?'':'selectTime('+i+',this)'}" ${isFull?'title="Sold Out"':''}>
      <div style="font-weight:600;">${t}</div>
      <div class="avail-dot">${isFull?'Sold Out':isLow?`🔴 ${avail} left`:`${avail} available`}</div>
    </div>`;
  }).join('');
}

function selectTime(i,el) {
  state.selectedTime=i;
  document.querySelectorAll('.time-chip:not(.full)').forEach(c=>c.classList.remove('sel'));
  el.classList.add('sel');
  showSeatSection(); // Show seats section when time is selected
  updateModalFooter(state.currentMovie);
}

function updateModalFooter(m) {
  document.getElementById('modal-price').textContent=m.price;
  const info=document.getElementById('selected-info');
  const btn=document.getElementById('proceed-btn');
  if(state.selectedTime===null){info.textContent='Select a showtime';btn.disabled=true;}
  else{
    const d=new Date();d.setDate(d.getDate()+state.selectedDate);
    const ds=d.toLocaleDateString('en-IN',{weekday:'short',month:'short',day:'numeric'});
    let infoText = `${ds} · ${SHOWTIMES[state.selectedTime]}`;
    
    // Add selected seats info if available
    if (state.selectedSeats.length > 0) {
      infoText += ` · ${state.selectedSeats.length} seat${state.selectedSeats.length !== 1 ? 's' : ''}`;
      // Update price based on number of seats
      document.getElementById('modal-price').textContent = (m.price * state.selectedSeats.length);
      btn.disabled = false;
    } else {
      document.getElementById('modal-price').textContent = m.price;
      btn.disabled = false; // Enable even without seats selected (user can proceed with default)
    }
    
    info.textContent = infoText;
  }
}

function generateSeats() {
  const seatsContainer = document.getElementById('seats-container');
  if (!seatsContainer) return;
  
  seatsContainer.innerHTML = ''; // Clear previous seats
  
  const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];
  const seatsPerRow = 12;
  
  // Randomly determine which seats are booked (30-40% of total)
  const totalSeats = rows.length * seatsPerRow;
  const bookedCount = Math.floor(totalSeats * (0.30 + Math.random() * 0.10)); // 30-40%
  const bookedSeats = new Set();
  
  while (bookedSeats.size < bookedCount) {
    const randomIndex = Math.floor(Math.random() * totalSeats);
    const row = rows[Math.floor(randomIndex / seatsPerRow)];
    const seatNum = (randomIndex % seatsPerRow) + 1;
    bookedSeats.add(`${row}${seatNum}`);
  }
  
  // Generate seat rows
  rows.forEach(row => {
    const rowDiv = document.createElement('div');
    rowDiv.className = 'seat-row';
    rowDiv.style.display = 'flex';
    rowDiv.style.justifyContent = 'center';
    rowDiv.style.gap = '8px';
    rowDiv.style.marginBottom = '8px';
    
    // Row label
    const labelSpan = document.createElement('span');
    labelSpan.textContent = row;
    labelSpan.style.width = '20px';
    labelSpan.style.textAlign = 'center';
    labelSpan.style.color = '#888';
    labelSpan.style.fontSize = '12px';
    labelSpan.style.fontWeight = '600';
    labelSpan.style.display = 'flex';
    labelSpan.style.alignItems = 'center';
    rowDiv.appendChild(labelSpan);
    
    // Seats in this row
    for (let i = 1; i <= seatsPerRow; i++) {
      const seatId = `${row}${i}`;
      const seat = document.createElement('div');
      seat.id = seatId;
      seat.className = 'seat';
      seat.textContent = i;
      
      if (bookedSeats.has(seatId)) {
        seat.classList.add('booked');
        seat.title = 'Booked';
      } else {
        seat.classList.add('available');
        seat.style.cursor = 'pointer';
        seat.addEventListener('click', () => toggleSeat(seatId));
      }
      
      rowDiv.appendChild(seat);
    }
    
    seatsContainer.appendChild(rowDiv);
  });
  
  updateSeatsList();
}

function toggleSeat(seatId) {
  const seat = document.getElementById(seatId);
  if (!seat || seat.classList.contains('booked')) return;
  
  const isSelected = seat.classList.contains('selected');
  
  if (isSelected) {
    seat.classList.remove('selected');
    state.selectedSeats = state.selectedSeats.filter(s => s !== seatId);
  } else {
    seat.classList.add('selected');
    state.selectedSeats.push(seatId);
  }
  
  // Sort selected seats for display
  state.selectedSeats.sort((a, b) => {
    if (a[0] !== b[0]) return a[0].localeCompare(b[0]); // Sort by row
    return parseInt(a.slice(1)) - parseInt(b.slice(1)); // Then by seat number
  });
  
  updateSeatsList();
  updateModalFooter(state.currentMovie);
}

function updateSeatsList() {
  const selectedList = document.getElementById('selected-seats-list');
  if (!selectedList) return;
  
  if (state.selectedSeats.length === 0) {
    selectedList.innerHTML = '<div style="color:#888;font-size:13px;">No seats selected</div>';
  } else {
    selectedList.innerHTML = `<div style="color:#f5a623;font-weight:600;font-size:14px;">${state.selectedSeats.join(', ')}</div>`;
  }
}

function showSeatSection() {
  const seatsSection = document.getElementById('seats-section');
  if (seatsSection) seatsSection.style.display = 'block';
}

function hideSeatSection() {
  const seatsSection = document.getElementById('seats-section');
  if (seatsSection) seatsSection.style.display = 'none';
}

async function proceedBooking() {
  const m = state.currentMovie;
  
  try {
    // Send booking to API
    const bookingData = {
      userId: 1, // Default user - you can update this based on logged-in user
      movieId: m.id,
      movieName: m.title, // Movie name sent to backend
      showtimeId: 1, // You may need to update this based on selected showtime
      selectedSeats: state.selectedSeats.length > 0 ? state.selectedSeats : ['A1'], // Default to A1 if no seats selected
      numTickets: state.selectedSeats.length > 0 ? state.selectedSeats.length : 1, // Number of tickets = number of seats
      totalPrice: m.price * (state.selectedSeats.length > 0 ? state.selectedSeats.length : 1), // Total price based on seats
    };
    
    console.log('📤 Sending booking:', bookingData);
    
    // Show loading toast
    toast('Processing your booking... ⏳', 'info');
    
    const res = await fetch('/api/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(bookingData),
    });
    
    const data = await res.json();
    
    if (data.success) {
      const bookingId = data.data.bookingId;
      console.log('✅ Booking saved:', data.data);
      
      // Save booking to localStorage for "My Bookings" display
      const booking = {
        bookingId: bookingId,
        movieName: m.title,
        movieImage: m.image_path || m.poster_url,
        posterUrl: m.image_path || m.poster_url,
        bookingDate: new Date().toISOString(),
        showtime: SHOWTIMES[state.selectedTime],
        numTickets: bookingData.numTickets,
        seats: bookingData.selectedSeats,
        totalPrice: bookingData.totalPrice,
        amount: bookingData.totalPrice,
        status: 'Confirmed'
      };
      
      // Store in localStorage
      let bookings = JSON.parse(localStorage.getItem('cinepulse_bookings') || '[]');
      bookings.push(booking);
      localStorage.setItem('cinepulse_bookings', JSON.stringify(bookings));
      
      // Close the modal
      closeModal();
      
      // Show confirmation with Booking ID and Movie Name
      setTimeout(() => {
        showBookingConfirmation(bookingId, m.title, bookingData.totalPrice, bookingData.numTickets, bookingData.selectedSeats);
      }, 300);
    } else {
      throw new Error(data.error || 'Booking failed');
    }
  } catch (err) {
    console.error('❌ Booking error:', err.message);
    toast(`❌ Booking failed: ${err.message}`, 'error');
  }
}

function showBookingConfirmation(bookingId, movieName, price, tickets, selectedSeats = []) {
  // Create and show confirmation modal
  const seatsDisplay = selectedSeats.length > 0 ? selectedSeats.join(', ') : 'Standard';
  
  const confirmationHTML = `
    <div id="confirmation-modal" class="modal-overlay" style="display: flex; align-items: center; justify-content: center; position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.8); z-index: 9999; backdrop-filter: blur(5px);">
      <div style="background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%); border-radius: 20px; padding: 40px; text-align: center; max-width: 450px; border: 2px solid #00d4ff; box-shadow: 0 0 30px rgba(0,212,255,0.3); animation: slideUp 0.4s ease-out;">
        
        <div style="font-size: 48px; margin-bottom: 20px;">🎉</div>
        
        <h2 style="color: #00d4ff; margin-bottom: 10px; font-size: 28px; font-weight: 700;">Booking Confirmed!</h2>
        
        <div style="background: rgba(0,212,255,0.1); border-left: 4px solid #00d4ff; padding: 15px; margin: 20px 0; border-radius: 8px; text-align: left;">
          
          <div style="margin-bottom: 15px;">
            <div style="font-size: 12px; color: #888; text-transform: uppercase; letter-spacing: 1px;">Booking ID</div>
            <div style="font-size: 24px; color: #00d4ff; font-weight: 700; font-family: monospace; word-break: break-all;">#${bookingId}</div>
          </div>
          
          <div style="margin-bottom: 15px; padding-bottom: 15px; border-bottom: 1px solid rgba(0,212,255,0.2);">
            <div style="font-size: 12px; color: #888; text-transform: uppercase; letter-spacing: 1px;">Movie Name</div>
            <div style="font-size: 18px; color: #fff; font-weight: 600;">${movieName}</div>
          </div>
          
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; font-size: 13px; margin-bottom: 15px;">
            <div>
              <div style="color: #888; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 5px;">Tickets</div>
              <div style="color: #00d4ff; font-weight: 600; font-size: 16px;">${tickets}</div>
            </div>
            <div>
              <div style="color: #888; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 5px;">Total Price</div>
              <div style="color: #00d4ff; font-weight: 600; font-size: 16px;">₹${price}</div>
            </div>
          </div>
          
          <div style="padding-top: 15px; border-top: 1px solid rgba(0,212,255,0.2);">
            <div style="font-size: 12px; color: #888; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 5px;">Seats</div>
            <div style="color: #f5a623; font-weight: 600; font-size: 14px;">${seatsDisplay}</div>
          </div>
        </div>
        
        <p style="color: #aaa; font-size: 14px; margin: 20px 0 0 0; line-height: 1.6;">
          A confirmation email has been sent to your registered email address. Please arrive 15 minutes before the show.
        </p>
        
        <button onclick="closeBookingConfirmation()" style="margin-top: 20px; padding: 12px 30px; background: linear-gradient(135deg, #00d4ff 0%, #0099cc 100%); color: #000; border: none; border-radius: 8px; font-weight: 600; cursor: pointer; font-size: 16px; transition: transform 0.2s, box-shadow 0.2s;">
          Done
        </button>
      </div>
    </div>
  `;
  
  document.body.insertAdjacentHTML('beforeend', confirmationHTML);
  
  // Add animation
  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
  `;
  document.head.appendChild(style);
}

function closeBookingConfirmation() {
  const modal = document.getElementById('confirmation-modal');
  if (modal) {
    modal.style.animation = 'slideUp 0.4s ease-out reverse';
    setTimeout(() => modal.remove(), 400);
  }
}

// ── SEARCH ──
async function handleSearch(q) {
  state.searchQ = q;
  
  if (q && q.length > 0) {
    // Open search modal and display results
    openSearchModal(q);
  } else {
    closeSearchModal();
    buildMoviesGrid();
    document.getElementById('now-showing-title').textContent = `Movies in ${state.city}`;
  }
}

async function openSearchModal(query) {
  const modal = document.getElementById('search-modal');
  if (!modal) return;
  
  modal.classList.add('open');
  
  // Show loading state
  const resultsContainer = document.getElementById('search-results-container');
  resultsContainer.innerHTML = '<div style="text-align:center;color:var(--muted);padding:40px 16px;">🔍 Searching...</div>';
  
  // Fetch search results
  try {
    console.log(`🔍 Searching for: "${query}"`);
    const results = await searchMovies(query);
    displaySearchResults(results, query);
  } catch (err) {
    console.error('❌ Search error:', err);
    resultsContainer.innerHTML = '<div style="text-align:center;color:var(--red);padding:40px 16px;">Error searching. Please try again.</div>';
  }
}

function displaySearchResults(results, query) {
  const resultsContainer = document.getElementById('search-results-container');
  
  if (!results || results.length === 0) {
    resultsContainer.innerHTML = `
      <div class="search-no-results">
        <div class="search-no-results-icon">🎬</div>
        <div class="search-no-results-text">No movies found for "${query}"</div>
        <div style="font-size:12px;margin-top:8px;">Try searching with different keywords</div>
      </div>
    `;
    return;
  }
  
  const html = results.map(m => {
    let langs = m.languages;
    if (typeof langs === 'string') {
      langs = langs.startsWith('[') ? JSON.parse(langs) : langs.split(',').map(l => l.trim());
    }
    let genres = m.genres;
    if (typeof genres === 'string') {
      genres = genres.startsWith('[') ? JSON.parse(genres) : genres.split(',').map(g => g.trim());
    }
    const firstGenre = Array.isArray(genres) ? genres[0] : 'Film';
    
    return `
      <div class="search-result-card" onclick="openBooking(${m.id}); closeSearchModal();">
        <img src="${m.image_path || m.poster_url || 'https://via.placeholder.com/70x105?text=Movie'}" 
             alt="${m.title}" class="search-result-poster"
             onerror="this.src='https://via.placeholder.com/70x105?text=Movie'">
        <div class="search-result-info">
          <div class="search-result-title" title="${m.title}">${m.title}</div>
          <div class="search-result-meta">
            <span>🎬 ${firstGenre}</span>
            ${m.rating ? `<span class="search-result-rating">★ ${m.rating}/10</span>` : ''}
            ${m.certification ? `<span style="background:rgba(100,150,200,0.15);color:#64b3ff;padding:2px 8px;border-radius:4px;font-size:11px;font-weight:600;">${m.certification}</span>` : ''}
            ${m.price ? `<span style="color:var(--gold);font-weight:600;">₹${m.price}</span>` : ''}
          </div>
          ${Array.isArray(langs) && langs.length > 0 ? `<div style="font-size:11px;color:var(--muted);">Languages: ${langs.slice(0,2).join(', ')}</div>` : ''}
          <div class="search-result-actions">
            <button class="search-result-btn search-result-btn-book" onclick="event.stopPropagation(); openBooking(${m.id}); closeSearchModal();">
              📅 Book Now
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');
  
  resultsContainer.innerHTML = html + `
    <div class="search-result-stats">
      Found ${results.length} movie${results.length !== 1 ? 's' : ''} matching "${query}"
    </div>
  `;
}

function closeSearchModal() {
  const modal = document.getElementById('search-modal');
  if (modal) modal.classList.remove('open');
}

// Focus search input on page load
document.addEventListener('DOMContentLoaded', function() {
  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    searchInput.addEventListener('focus', function() {
      if (this.value.length > 0) {
        openSearchModal(this.value);
      }
    });
  }
});

// ── NAV ──
function setNavActive(el,section) {
  document.querySelectorAll('.nav-link').forEach(n=>n.classList.remove('active'));
  el.classList.add('active');
  if(section!=='movies') toast(`${section.charAt(0).toUpperCase()+section.slice(1)} section coming soon! 🚀`,'gold');
}

// ── COPY COUPON ──
function copyCode(code) {
  navigator.clipboard.writeText(code).catch(()=>{});
  toast(`Coupon code "${code}" copied! 🎟️`,'success');
}

// ── LIVE COUNTER ──
function startLiveCounter() {
  let count=1247;
  setInterval(()=>{
    count+=Math.floor(Math.random()*3-0.5);
    count=Math.max(1000,count);
    const el=document.getElementById('online-count');
    if(el) el.textContent=count.toLocaleString('en-IN');
    const fill=document.getElementById('online-fill');
    if(fill) fill.style.width=(50+count%30)+'%';
  },2000);
}

// ── TOAST ──
function toast(msg,type='info') {
  const c=document.getElementById('toasts');
  const t=document.createElement('div');
  t.className='toast '+(type==='success'?'success':type==='error'?'error':'');
  t.textContent=msg;
  c.appendChild(t);
  setTimeout(()=>{t.style.opacity='0';t.style.transform='translateX(110%)';setTimeout(()=>t.remove(),300);},3200);
}

// ══════════════ AUTHENTICATION ══════════════

function openAuthModal(mode) {
  document.getElementById('signin-modal').classList.remove('open');
  document.getElementById('signup-modal').classList.remove('open');
  if(mode === 'signin') {
    document.getElementById('signin-modal').classList.add('open');
  } else {
    document.getElementById('signup-modal').classList.add('open');
  }
}

function closeAuthModal() {
  document.getElementById('signin-modal').classList.remove('open');
  document.getElementById('signup-modal').classList.remove('open');
}

function switchAuthMode(mode) {
  if(mode === 'signin') {
    document.getElementById('signup-modal').classList.remove('open');
    document.getElementById('signin-modal').classList.add('open');
  } else {
    document.getElementById('signin-modal').classList.remove('open');
    document.getElementById('signup-modal').classList.add('open');
  }
}

async function handleSignIn(event) {
  event.preventDefault();
  
  const email = document.getElementById('signin-email').value;
  const password = document.getElementById('signin-password').value;
  
  try {
    const res = await fetch('/api/auth/signin', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    
    const data = await res.json();
    
    if(data.success) {
      // Store user data
      state.user = data.data;
      state.sessionToken = data.data.sessionToken;
      
      // Store in localStorage for persistence
      localStorage.setItem('cinepulse_user', JSON.stringify(data.data));
      
      toast(`Welcome ${data.data.name}! 🎬`, 'gold');
      closeAuthModal();
      updateUserProfile();
    } else {
      toast(data.error || 'Sign in failed', 'error');
    }
  } catch(err) {
    console.error('Sign in error:', err);
    toast('Network error during sign in', 'error');
  }
}

async function handleSignUp(event) {
  event.preventDefault();
  
  const name = document.getElementById('signup-name').value;
  const email = document.getElementById('signup-email').value;
  const password = document.getElementById('signup-password').value;
  const confirmPassword = document.getElementById('signup-confirm').value;
  
  if(password !== confirmPassword) {
    toast('Passwords do not match', 'error');
    return;
  }
  
  try {
    const res = await fetch('/api/auth/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password, confirmPassword })
    });
    
    const data = await res.json();
    
    if(data.success) {
      toast('Account created! Please sign in.', 'gold');
      switchAuthMode('signin');
      // Clear form
      document.getElementById('signup-form').reset();
    } else {
      toast(data.error || 'Sign up failed', 'error');
    }
  } catch(err) {
    console.error('Sign up error:', err);
    toast('Network error during sign up', 'error');
  }
}

function updateUserProfile() {
  const signBtn = document.querySelector('.sign-btn');
  const menuHeader = document.getElementById('user-menu-header');
  if(state.user) {
    signBtn.textContent = `${state.user.name} ▾`;
    signBtn.onclick = () => toggleUserMenu();
    if(menuHeader) {
      menuHeader.textContent = `👤 ${state.user.name}`;
    }
  } else {
    signBtn.textContent = 'Sign In';
    signBtn.onclick = () => openAuthModal('signin');
  }
}

function toggleUserMenu() {
  const dropdown = document.getElementById('user-menu-dropdown');
  if(!dropdown) return;
  const isVisible = dropdown.style.display !== 'none';
  dropdown.style.display = isVisible ? 'none' : 'block';
}

function closeUserMenu() {
  const dropdown = document.getElementById('user-menu-dropdown');
  if(dropdown) dropdown.style.display = 'none';
}

function handleLogout() {
  try {
    // Clear user from state and storage
    state.user = null;
    state.sessionToken = null;
    localStorage.removeItem('cinepulse_user');
    
    // Close menu and update UI
    closeUserMenu();
    updateUserProfile();
    
    // Show logout message
    toast('👋 Logged out successfully!', 'green');
    console.log('✅ User logged out');
  } catch(err) {
    console.error('❌ Logout error:', err);
    toast('❌ Logout failed', 'error');
  }
}

async function openMyBookings() {
  closeUserMenu();
  
  const modal = document.getElementById('bookings-modal');
  if(!modal) return;
  
  // Show loading state
  const listDiv = document.getElementById('bookings-list');
  listDiv.innerHTML = '<div style="text-align:center;color:var(--muted);padding:40px 16px;">🔄 Loading your bookings...</div>';
  
  modal.classList.add('open');
  
  // Fetch bookings
  await fetchUserBookings();
}

function closeMyBookings() {
  const modal = document.getElementById('bookings-modal');
  if(modal) modal.classList.remove('open');
}

async function fetchUserBookings() {
  try {
    if(!state.user) {
      displayBookings([]);
      return;
    }
    
    console.log(`📥 Fetching bookings for user ${state.user.userId}...`);
    
    const res = await fetch(`/api/bookings/user/${state.user.userId}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${state.sessionToken}`
      }
    });
    
    const data = await res.json();
    console.log('✅ Bookings fetched:', data);
    
    if(data.success && Array.isArray(data.data)) {
      displayBookings(data.data);
    } else {
      // If API endpoint doesn't exist, show sample bookings from localStorage
      const sampleBookings = JSON.parse(localStorage.getItem('cinepulse_bookings') || '[]');
      displayBookings(sampleBookings);
    }
  } catch(err) {
    console.error('❌ Error fetching bookings:', err);
    // Show sample bookings if API fails
    const sampleBookings = JSON.parse(localStorage.getItem('cinepulse_bookings') || '[]');
    displayBookings(sampleBookings);
  }
}

function displayBookings(bookings) {
  const listDiv = document.getElementById('bookings-list');
  if(!listDiv) return;
  
  if(!bookings || bookings.length === 0) {
    listDiv.innerHTML = `
      <div class="empty-bookings">
        <div class="empty-bookings-icon">🎬</div>
        <div style="font-size:16px;font-weight:600;color:var(--text);margin-bottom:8px;">No bookings yet</div>
        <div style="font-size:13px;color:var(--muted);">Start booking your favorite movies to see them here!</div>
      </div>
    `;
    return;
  }
  
  const html = bookings.map(booking => `
    <div class="booking-card">
      <img src="${booking.posterUrl || booking.movieImage || 'https://via.placeholder.com/80x120?text=Movie'}" 
           alt="${booking.movieName}" class="booking-poster" onerror="this.src='https://via.placeholder.com/80x120?text=Movie'">
      <div class="booking-info">
        <div class="booking-title">${booking.movieName}</div>
        <div class="booking-meta">
          <span>📅 ${new Date(booking.bookingDate || new Date()).toLocaleDateString('en-IN', {weekday:'short', month:'short', day:'numeric'})}</span>
          <span>🕐 ${booking.showtime || 'TBA'}</span>
          <span>🎟️ ${booking.numTickets || booking.seats?.length || 1} Ticket${booking.numTickets !== 1 ? 's' : ''}</span>
        </div>
        ${booking.seats ? `<div class="booking-meta" style="margin-top:4px;">
          <span style="color:var(--gold);">Seats: ${booking.seats.join(', ')}</span>
        </div>` : ''}
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px;">
          <span class="booking-status">✓ Confirmed</span>
          <span style="font-size:13px;font-weight:600;color:var(--gold);">₹${booking.totalPrice || booking.amount}</span>
        </div>
        <div class="booking-id">Booking ID: #${booking.bookingId}</div>
      </div>
    </div>
  `).join('');
  
  listDiv.innerHTML = html;
}

function loadUserFromStorage() {
  const stored = localStorage.getItem('cinepulse_user');
  if(stored) {
    try {
      state.user = JSON.parse(stored);
      state.sessionToken = state.user.sessionToken;
      updateUserProfile();
      console.log(`✅ User loaded from storage: ${state.user.name}`);
    } catch(e) {
      console.error('Error loading user from storage:', e);
    }
  }
}

// Close modals on overlay click
document.getElementById('booking-modal').addEventListener('click',function(e){if(e.target===this)closeModal();});
document.getElementById('city-modal').addEventListener('click',function(e){if(e.target===this)closeCityModal();});
document.getElementById('signin-modal').addEventListener('click',function(e){if(e.target===this)closeAuthModal();});
document.getElementById('signup-modal').addEventListener('click',function(e){if(e.target===this)closeAuthModal();});
document.getElementById('bookings-modal').addEventListener('click',function(e){if(e.target===this)closeMyBookings();});
document.getElementById('search-modal').addEventListener('click',function(e){if(e.target===this)closeSearchModal();});

// Close user menu when clicking outside
document.addEventListener('click', function(e) {
  const userMenuWrapper = document.querySelector('.user-menu-wrapper');
  const dropdown = document.getElementById('user-menu-dropdown');
  if(userMenuWrapper && dropdown && !userMenuWrapper.contains(e.target)) {
    closeUserMenu();
  }
});

// Initialize on page load
if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',init);}else{init();}

// Load user from storage on page load
window.addEventListener('load', loadUserFromStorage);
