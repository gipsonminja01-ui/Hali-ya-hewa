const T = RW.t;
const map = L.map('map').setView([-7.39, 36.98], 10);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '&copy; OpenStreetMap' }).addTo(map);
let marker = null, daily = [], hourly = [], viewMonth = new Date();
let weather = null, loc = null, loadId = 0;
const status = document.getElementById('status'), place = document.getElementById('place'), cityInput = document.getElementById('city');

// Ujumbe unahifadhiwa kama ufunguo ili ubadilike lugha ikibadilishwa
let statusMsg = ['', 'loading'], placeText = () => T('startPlace');
function setStatus(key, icon = '') { statusMsg = [icon, key]; status.textContent = icon + T(key); }
function setPlace(fn) { placeText = fn; place.textContent = fn(); }
const locName = l => l.name || T('myLocation');

function ico(c) { return c === 0 ? '☀️' : c <= 3 ? '🌤️' : c <= 48 ? '🌫️' : c <= 67 ? '🌧️' : c <= 77 ? '❄️' : c <= 82 ? '🌦️' : '⛈️'; }
function label(c) { return T(c === 0 ? 'clear' : c <= 3 ? 'partly' : c <= 48 ? 'fog' : c <= 67 ? 'rain' : c <= 77 ? 'snow' : c <= 82 ? 'showers' : 'thunder'); }
function pin(a, b, n, z = 11) { map.setView([a, b], z); if (marker) map.removeLayer(marker); marker = L.marker([a, b]).addTo(map).bindPopup('📍 ' + n).openPopup(); }
function time(t) { return new Date(t).toLocaleTimeString(T('locale'), { hour: '2-digit', minute: '2-digit', hour12: false }); }
function shortDate(t) { const d = new Date(t); return `${d.getDate()} ${T('monthsShort')[d.getMonth()]}`; }

function showRainTimes() {
  const now = new Date(), wet = hourly.filter(x => new Date(x.time) >= now && ((x.probability ?? 0) >= 50 || (x.mm ?? 0) >= .1)), groups = [];
  for (const h of wet) {
    const last = groups.at(-1);
    if (!last || (new Date(h.time) - new Date(last.at(-1).time)) > 90 * 60000) groups.push([h]); else last.push(h);
  }
  const box = document.getElementById('rainDashboard');
  if (!groups.length) { box.innerHTML = `<div class="rain-event"><h3>${T('noRain')}</h3><p class="rain-detail">${T('mayChange')}</p></div>`; return; }
  box.innerHTML = groups.slice(0, 3).map((g, i) => {
    const s = g[0], e = new Date(new Date(g.at(-1).time).getTime() + 3600000), chance = Math.max(...g.map(x => x.probability ?? 0)), mm = g.reduce((a, x) => a + (x.mm ?? 0), 0);
    return `<div class="rain-event"><h3>${T(i ? 'anotherRain' : 'nextRain')} · ${shortDate(s.time)}</h3><div class="rain-time"><span>▶ ${T('starts')}: ${time(s.time)}</span><span>■ ${T('ends')}: ${time(e.toISOString())}</span></div><p class="rain-detail"><b>${Math.round(chance)}%</b> ${T('chance')} · ${T('amount')}: ${mm.toFixed(1)} mm</p></div>`;
  }).join('');
}

function showCalendar() {
  const y = viewMonth.getFullYear(), m = viewMonth.getMonth(), offset = (new Date(y, m, 1).getDay() + 6) % 7, days = new Date(y, m + 1, 0).getDate(), today = new Date(), lookup = new Map(daily.map(x => [x.date, x]));
  document.getElementById('calendarTitle').textContent = T('months')[m] + ' ' + y;
  let html = '<div></div>'.repeat(offset);
  for (let d = 1; d <= days; d++) {
    const key = `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`, f = lookup.get(key), isToday = y === today.getFullYear() && m === today.getMonth() && d === today.getDate();
    if (!f) { html += `<div class="calendar-day no-data ${isToday ? 'today' : ''}"><span class="num">${d}</span><span class="amount">${T('noData')}</span></div>`; continue; }
    const chance = f.probability ?? 0, cls = chance >= 60 ? 'high' : chance >= 30 ? 'medium' : 'low';
    html += `<div class="calendar-day ${cls} ${isToday ? 'today' : ''}" title="${T('dayTitle', { p: chance, mm: f.mm.toFixed(1) })}"><span class="num">${d}</span><span class="chance">${Math.round(chance)}%</span><span class="amount">${f.mm.toFixed(1)} mm</span></div>`;
  }
  document.getElementById('rainCalendar').innerHTML = html;
  const n = daily.filter(x => x.date.startsWith(`${y}-${String(m + 1).padStart(2, '0')}`)).length;
  document.getElementById('calendarNote').textContent = n ? T('monthCount', { n }) : T('monthNone');
}

function showSummary() {
  const total = daily.reduce((s, x) => s + x.mm, 0), wet = daily.filter(x => x.mm >= .1).length, max = daily.length ? Math.max(...daily.map(x => x.probability ?? 0)) : 0;
  const card = (a, b, c) => `<div class="summary-card"><span>${a}</span><strong>${b}</strong><span>${c}</span></div>`;
  document.getElementById('rainSummary').innerHTML = card(T('totalRain'), total.toFixed(1) + ' mm', T('dataPeriod')) + card(T('wetDays'), wet, T('outOf', { n: daily.length })) + card(T('maxChance'), Math.round(max) + '%', T('inPeriod'));
}

// Huchora upya kila kitu kutoka data iliyopo (hutumika pia lugha ikibadilishwa)
function renderWeather() {
  if (!weather) return;
  const { d, unit } = weather, c = d.current, name = locName(weather.loc);
  document.getElementById('current').innerHTML = `<div class="metric"><div class="weather-icon">${ico(c.weather_code)}</div><b>${name}</b><div class="big">${Math.round(c.temperature_2m)}${unit}</div>${label(c.weather_code)}</div><div class="metric">💧 ${T('humidity')}<div class="big">${c.relative_humidity_2m}%</div></div><div class="metric">💨 ${T('wind')}<div class="big">${Math.round(c.wind_speed_10m)}</div>km/h</div><div class="metric">🌡️ ${T('feels')}<div class="big">${Math.round(c.apparent_temperature)}${unit}</div></div>`;
  const todayKey = c.time.slice(0, 10);
  const allDaily = d.daily.time.map((date, i) => ({ date, code: d.daily.weather_code[i], max: d.daily.temperature_2m_max[i], min: d.daily.temperature_2m_min[i], mean: d.daily.temperature_2m_mean?.[i], mm: d.daily.precipitation_sum[i] ?? 0, probability: d.daily.precipitation_probability_max[i] ?? 0 }));
  const allHourly = d.hourly.time.map((time, i) => ({ time, probability: d.hourly.precipitation_probability[i] ?? 0, mm: d.hourly.precipitation[i] ?? 0, temp: d.hourly.temperature_2m[i], code: d.hourly.weather_code[i] }));
  daily = allDaily.filter(x => x.date >= todayKey);
  hourly = allHourly.filter(x => x.time.slice(0, 10) >= todayKey);
  if (window.showTempStats) window.showTempStats({ daily: allDaily, hourly: allHourly, today: todayKey, name, placeKey: weather.loc.lat + ',' + weather.loc.lon, unit, ico, label });
  document.getElementById('forecast').innerHTML = daily.slice(0, 5).map((x, i) => `<div class="day"><b>${i ? T('days')[new Date(x.date + 'T12:00:00').getDay()] : T('today')}</b><div class="weather-icon">${ico(x.code)}</div>${label(x.code)}<p><b>${Math.round(x.max)}${unit}</b> / ${Math.round(x.min)}${unit}</p><small>${T('rainChance')}: ${Math.round(x.probability)}%<br>${T('amount')}: ${x.mm.toFixed(1)} mm</small></div>`).join('');
  showRainTimes(); showCalendar(); showSummary();
}

async function loadWeather(l) {
  const id = ++loadId, fahrenheit = RW.unit === 'F';
  loc = l;
  setStatus('loadingWeather');
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${l.lat}&longitude=${l.lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&hourly=precipitation_probability,precipitation,temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,temperature_2m_mean,precipitation_sum,precipitation_probability_max&timezone=auto&forecast_days=16&past_days=28${fahrenheit ? '&temperature_unit=fahrenheit' : ''}`;
    const r = await fetch(url);
    if (!r.ok) throw Error('HTTP ' + r.status);
    const d = await r.json();
    if (id !== loadId) return; // ombi jipya zaidi limeshaanza
    weather = { d, loc: l, unit: fahrenheit ? '°F' : '°C' };
    renderWeather();
    setStatus('loaded', '✅ ');
  } catch (e) { console.error(e); if (id === loadId) setStatus('loadFail', '❌ '); }
}

async function findCity() {
  const city = cityInput.value.trim();
  if (!city) { setStatus('typeCity'); return; }
  setStatus('searching');
  let p;
  try {
    const d = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=${RW.lang}&format=json`).then(r => r.json());
    p = d.results?.[0];
  } catch (e) { setStatus('searchFail', '❌ '); return; }
  if (!p) { setStatus('cityNotFound', '❌ '); return; }
  const name = [p.name, p.admin1, p.country].filter(Boolean).join(', ');
  pin(p.latitude, p.longitude, name);
  setPlace(() => T('searchedPlace', { name }));
  await loadWeather({ lat: p.latitude, lon: p.longitude, name });
}

function useGPS() {
  if (!navigator.geolocation) { setStatus('noGps'); return; }
  setStatus('askingGps');
  navigator.geolocation.getCurrentPosition(async pos => {
    const lat = pos.coords.latitude, lon = pos.coords.longitude, acc = Math.round(pos.coords.accuracy), at = `${lat.toFixed(5)}, ${lon.toFixed(5)}`;
    let name = null;
    pin(lat, lon, T('myLocation'), 15);
    cityInput.value = T('myLocation');
    setPlace(() => `GPS: ${at} (${T('accuracy')} ±${acc} m)`);
    try {
      const g = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=jsonv2`).then(r => r.json()), a = g.address || {};
      name = a.city || a.town || a.village || a.suburb || a.county || a.state || null;
      setPlace(() => `${name || T('myLocation')} · GPS: ${at} (±${acc} m)`);
    } catch (e) {}
    await loadWeather({ lat, lon, name });
  }, e => setStatus(e.code === 1 ? 'gpsDenied' : 'gpsFail'), { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 });
}

document.getElementById('searchBtn').addEventListener('click', findCity);
document.getElementById('gpsBtn').addEventListener('click', useGPS);
cityInput.addEventListener('keydown', e => { if (e.key === 'Enter') findCity(); });
document.getElementById('prevMonth').addEventListener('click', () => { viewMonth = new Date(viewMonth.getFullYear(), viewMonth.getMonth() - 1, 1); showCalendar(); });
document.getElementById('nextMonth').addEventListener('click', () => { viewMonth = new Date(viewMonth.getFullYear(), viewMonth.getMonth() + 1, 1); showCalendar(); });
window.addEventListener('rw:lang', () => {
  setStatus(statusMsg[1], statusMsg[0]); setPlace(placeText);
  if (RW.isMyLocation(cityInput.value)) { cityInput.value = T('myLocation'); marker?.setPopupContent('📍 ' + T('myLocation')); }
  if (weather) renderWeather(); else showCalendar();
});
window.addEventListener('rw:unit', () => { if (loc) loadWeather(loc); });
setPlace(placeText);
findCity();
