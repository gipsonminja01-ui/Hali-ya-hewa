// Mipangilio (lugha na kipimo cha joto) na tafsiri zote za RAINWATCH
window.RW = (function () {
  const DICT = {
    sw: {
      locale: 'sw-TZ',
      months: ['Januari', 'Februari', 'Machi', 'Aprili', 'Mei', 'Juni', 'Julai', 'Agosti', 'Septemba', 'Oktoba', 'Novemba', 'Desemba'],
      monthsShort: ['Jan', 'Feb', 'Mac', 'Apr', 'Mei', 'Jun', 'Jul', 'Ago', 'Sep', 'Okt', 'Nov', 'Des'],
      days: ['Jumapili', 'Jumatatu', 'Jumanne', 'Jumatano', 'Alhamisi', 'Ijumaa', 'Jumamosi'],
      daysShort: ['Jpil', 'Jtatu', 'Jnne', 'Jtano', 'Alh', 'Ijm', 'Jmos'],
      tagline: 'Hali ya hewa, kalenda ya mvua, muda wa mvua na rekodi za joto',
      settings: 'Dashboard ya mipangilio', language: 'Lugha', tempUnit: 'Kipimo cha joto',
      settingsNote: 'Chaguo lako linahifadhiwa kwenye kifaa hiki.',
      installApp: '📲 Install App', installTitle: '📲 Install RAINWATCH kwenye kifaa chako',
      installText: 'Weka RAINWATCH kwenye simu au kompyuta yako kama application nyingine — ifungue moja kwa moja kutoka home screen, hata mtandao ukiwa dhaifu.',
      installNow: '⬇️ Install sasa', later: 'Baadaye',
      helpIOS: '📱 <b>iPhone/iPad (Safari):</b> bonyeza kitufe cha <b>Share</b> (⬆️) chini ya skrini, kisha chagua <b>“Add to Home Screen”</b> na ubonyeze <b>Add</b>.',
      helpOther: '📱 <b>Android (Chrome):</b> bonyeza menyu <b>⋮</b> juu kulia, kisha <b>“Install app”</b> au <b>“Add to Home screen”</b>.<br>💻 <b>Kompyuta (Chrome/Edge):</b> bonyeza alama ya <b>install</b> (⊕) kwenye sehemu ya anwani (address bar).',
      choosePlace: '📍 Chagua eneo', cityPlaceholder: 'Andika jina la mji', searchCity: 'Tafuta mji', useGps: '📍 Tumia GPS yangu',
      loading: 'Inapakia...', startPlace: 'Eneo la kuanzia: Mikumi, Morogoro, Tanzania.',
      currentTitle: '🌤️ Hali ya hewa sasa', rainTimesTitle: '🌧️ Dashboard ya muda wa mvua', findingRain: 'Inatafuta vipindi vya mvua...',
      calendarTitle: '🗓️ Kalenda ya mvua', calendarLegend: '⚪ Chini ya 30%   🟠 30–59%   🔵 60% na zaidi',
      prevMonth: 'Mwezi uliotangulia', nextMonth: 'Mwezi unaofuata',
      tempTitle: '🌡️ Rekodi na takwimu za joto', prevWeek: 'Wiki iliyotangulia', nextWeek: 'Wiki inayofuata', backToWeek: 'Rudi wiki hii',
      legendRec: 'Rekodi (zilizopita)', legendFc: 'Utabiri (leo na zijazo)', chartHint: 'Bonyeza siku kwenye chati au jedwali kuona joto la kila saa.',
      summaryTitle: '📊 Muhtasari wa mvua', forecastTitle: '📅 Utabiri wa siku 5', mapTitle: '🗺️ Ramani ya eneo',
      clear: 'Anga safi', partly: 'Mawingu kiasi', fog: 'Ukungu', rain: 'Mvua', snow: 'Theluji', showers: 'Mvua za vipindi', thunder: 'Mvua ya radi',
      noRain: 'Hakuna mvua yenye uwezekano wa 50% au zaidi iliyotabiriwa katika saa zinazofuata.', mayChange: 'Utabiri unaweza kubadilika.',
      nextRain: 'Mvua inayofuata', anotherRain: 'Kipindi kingine cha mvua', starts: 'Kuanza', ends: 'Mwisho', chance: 'uwezekano', amount: 'Kiasi',
      noData: 'Hakuna data', dayTitle: 'Uwezekano {p}%, mvua {mm} mm', monthCount: '{n} siku zina utabiri katika mwezi huu.',
      monthNone: 'Hakuna utabiri wa mwezi huu. Data ya utabiri ina kikomo cha siku zijazo; si rekodi ya miezi yote.',
      totalRain: 'Jumla ya mvua iliyotabiriwa', dataPeriod: 'Kipindi chenye data', wetDays: 'Siku zenye mvua', outOf: 'Kati ya siku {n}',
      maxChance: 'Uwezekano wa juu zaidi', inPeriod: 'Katika kipindi cha utabiri',
      humidity: 'Unyevu', wind: 'Upepo', feels: 'Inahisi kama', today: 'Leo', rainChance: 'Uwezekano wa mvua',
      loadingWeather: 'Inapakia hali ya hewa na utabiri wa mvua...', loadFail: 'Imeshindikana kupata hali ya hewa.', loaded: 'Taarifa za hali ya hewa na mvua zimepatikana.',
      typeCity: 'Andika jina la mji kwanza.', searching: 'Inatafuta mji...', cityNotFound: 'Mji haujapatikana.', searchFail: 'Imeshindikana kutafuta mji. Angalia mtandao wako.',
      searchedPlace: 'Eneo lililotafutwa: {name} (si GPS halisi).', noGps: 'Browser hii haitumii GPS.', askingGps: 'Inaomba location ya kifaa...',
      myLocation: 'Eneo langu', accuracy: 'usahihi', gpsDenied: 'Ruhusa imekataliwa. Ruhusu browser kutumia location.', gpsFail: 'Location haikupatikana. Washa GPS ujaribu tena.',
      record: 'Rekodi', forecast: 'Utabiri', thisWeek: 'Wiki hii', lastWeek: 'Wiki iliyopita', comingWeek: 'Wiki ijayo', weeksAgo: 'Wiki {n} zilizopita', weeksAhead: 'Baada ya wiki {n}',
      noTemp: 'Hakuna data ya joto.', noCompare: 'Hakuna wiki ya kulinganisha', compared: 'Ukilinganisha na wiki iliyotangulia',
      weekAvg: 'Wastani wa joto la wiki', recCount: '{r} rekodi · {f} utabiri/leo', highest: 'Joto la juu zaidi', lowest: 'Joto la chini zaidi', avgChange: 'Mabadiliko ya wastani',
      thDay: 'Siku', thDate: 'Tarehe', thSky: 'Hali', high: 'Juu', low: 'Chini', mean: 'Wastani', thType: 'Aina',
      weekAria: 'Joto la juu na la chini kwa kila siku ya wiki', hourAria: 'Joto kwa kila saa', hourly: 'Joto kwa saa', dayHigh: 'Joto la juu', dayLow: 'Joto la chini', at: 'saa',
      tempPlace: '📍 {name} · Rekodi za siku 28 zilizopita na utabiri wa siku 16 zijazo'
    },
    en: {
      locale: 'en-GB',
      months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
      monthsShort: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      daysShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
      tagline: 'Weather, rain calendar, rain times and temperature records',
      settings: 'Settings dashboard', language: 'Language', tempUnit: 'Temperature unit',
      settingsNote: 'Your choice is saved on this device.',
      installApp: '📲 Install App', installTitle: '📲 Install RAINWATCH on your device',
      installText: 'Add RAINWATCH to your phone or computer like any other app and open it straight from your home screen, even on a weak connection.',
      installNow: '⬇️ Install now', later: 'Later',
      helpIOS: '📱 <b>iPhone/iPad (Safari):</b> tap the <b>Share</b> button (⬆️) at the bottom of the screen, choose <b>“Add to Home Screen”</b>, then tap <b>Add</b>.',
      helpOther: '📱 <b>Android (Chrome):</b> tap the <b>⋮</b> menu at the top right, then <b>“Install app”</b> or <b>“Add to Home screen”</b>.<br>💻 <b>Computer (Chrome/Edge):</b> click the <b>install</b> icon (⊕) in the address bar.',
      choosePlace: '📍 Choose a location', cityPlaceholder: 'Type a city name', searchCity: 'Search city', useGps: '📍 Use my GPS',
      loading: 'Loading...', startPlace: 'Starting location: Mikumi, Morogoro, Tanzania.',
      currentTitle: '🌤️ Current weather', rainTimesTitle: '🌧️ Rain times dashboard', findingRain: 'Looking for rain periods...',
      calendarTitle: '🗓️ Rain calendar', calendarLegend: '⚪ Below 30%   🟠 30–59%   🔵 60% and above',
      prevMonth: 'Previous month', nextMonth: 'Next month',
      tempTitle: '🌡️ Temperature records and statistics', prevWeek: 'Previous week', nextWeek: 'Next week', backToWeek: 'Back to this week',
      legendRec: 'Recorded (past)', legendFc: 'Forecast (today onwards)', chartHint: 'Select a day in the chart or table to see hourly temperatures.',
      summaryTitle: '📊 Rain summary', forecastTitle: '📅 5-day forecast', mapTitle: '🗺️ Location map',
      clear: 'Clear sky', partly: 'Partly cloudy', fog: 'Fog', rain: 'Rain', snow: 'Snow', showers: 'Rain showers', thunder: 'Thunderstorm',
      noRain: 'No rain with a 50% or higher chance is forecast in the coming hours.', mayChange: 'The forecast may change.',
      nextRain: 'Next rain', anotherRain: 'Another rain period', starts: 'Starts', ends: 'Ends', chance: 'chance', amount: 'Amount',
      noData: 'No data', dayTitle: 'Chance {p}%, rain {mm} mm', monthCount: 'Days with a forecast this month: {n}.',
      monthNone: 'No forecast for this month. Forecast data only covers a limited number of days ahead; it is not a record of every month.',
      totalRain: 'Total forecast rain', dataPeriod: 'Period with data', wetDays: 'Rainy days', outOf: 'Out of {n} days',
      maxChance: 'Highest chance', inPeriod: 'In the forecast period',
      humidity: 'Humidity', wind: 'Wind', feels: 'Feels like', today: 'Today', rainChance: 'Chance of rain',
      loadingWeather: 'Loading weather and rain forecast...', loadFail: 'Could not load the weather.', loaded: 'Weather and rain information loaded.',
      typeCity: 'Type a city name first.', searching: 'Searching for city...', cityNotFound: 'City not found.', searchFail: 'Could not search for the city. Check your connection.',
      searchedPlace: 'Searched location: {name} (not your actual GPS).', noGps: 'This browser does not support GPS.', askingGps: 'Requesting device location...',
      myLocation: 'My location', accuracy: 'accuracy', gpsDenied: 'Permission denied. Allow the browser to use your location.', gpsFail: 'Location unavailable. Turn on GPS and try again.',
      record: 'Recorded', forecast: 'Forecast', thisWeek: 'This week', lastWeek: 'Last week', comingWeek: 'Next week', weeksAgo: '{n} weeks ago', weeksAhead: 'In {n} weeks',
      noTemp: 'No temperature data.', noCompare: 'No week to compare with', compared: 'Compared with the previous week',
      weekAvg: 'Average temperature for the week', recCount: '{r} recorded · {f} forecast/today', highest: 'Highest temperature', lowest: 'Lowest temperature', avgChange: 'Change in average',
      thDay: 'Day', thDate: 'Date', thSky: 'Conditions', high: 'High', low: 'Low', mean: 'Average', thType: 'Type',
      weekAria: 'High and low temperature for each day of the week', hourAria: 'Temperature for each hour', hourly: 'Hourly temperature', dayHigh: 'High', dayLow: 'Low', at: 'at',
      tempPlace: '📍 {name} · Records for the past 28 days and forecast for the next 16 days'
    }
  };
  const read = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const save = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  let lang = read('rw-lang') === 'en' ? 'en' : 'sw';
  let unit = read('rw-unit') === 'F' ? 'F' : 'C';

  function t(key, vars) {
    const s = DICT[lang][key] ?? key;
    return vars ? s.replace(/\{(\w+)\}/g, (m, k) => vars[k] ?? m) : s;
  }
  function apply() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => { el.placeholder = t(el.dataset.i18nPlaceholder); });
    document.querySelectorAll('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
    // Kalenda inaanza Jumatatu
    document.getElementById('weekdays').innerHTML = [1, 2, 3, 4, 5, 6, 0].map(i => `<b>${DICT[lang].daysShort[i]}</b>`).join('');
    document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
    document.querySelectorAll('[data-unit]').forEach(b => b.setAttribute('aria-pressed', b.dataset.unit === unit));
  }
  document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => {
    if (b.dataset.lang === lang) return;
    lang = b.dataset.lang; save('rw-lang', lang); apply();
    window.dispatchEvent(new Event('rw:lang'));
  }));
  document.querySelectorAll('[data-unit]').forEach(b => b.addEventListener('click', () => {
    if (b.dataset.unit === unit) return;
    unit = b.dataset.unit; save('rw-unit', unit); apply();
    window.dispatchEvent(new Event('rw:unit'));
  }));
  apply();
  return { t, get lang() { return lang; }, get unit() { return unit; }, isMyLocation: v => Object.values(DICT).some(d => d.myLocation === v) };
})();
