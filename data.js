// @ts-nocheck
const tg = window.Telegram?.WebApp;
if (tg) { tg.ready(); tg.expand(); }

const map = L.map('map', { zoomControl: false }).setView([58.5, 56.5], 7);
L.control.zoom({ position: 'bottomright' }).addTo(map);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© OpenStreetMap' }).addTo(map);

const regionLayer = L.layerGroup().addTo(map);
const eventLayer = L.layerGroup().addTo(map);
let regionGeoJsonLayer = null, regionGeoData = null;

fetch('./perm_krai.geojson').then(r => r.json()).then(d => { regionGeoData = d; }).catch(() => {});

function freshness(d) { const diff = Date.now() - new Date(d).getTime(); return Math.max(0, Math.min(1, 1 - diff / 86400000)); }

// Словарь с эмодзи для разных событий
const EMOJIS = {
'attention': '⚠️',
'danger': '❗',
'shotdown': '💥',
'airport': '✈️',
'allclear': '✅'
};

function makePulseIcon(c) {
return L.divIcon({ className: '', html: <div class="pulse" style="--c:${c}"></div>, iconSize: [24,24], iconAnchor: [12,12] });
}

function makeCrossIcon() {
return L.divIcon({ className: '', html: <div class="airport-cross">✕</div>, iconSize: [40,40], iconAnchor: [20,20] });
}

function render(data) {
regionLayer.clearLayers();
eventLayer.clearLayers();

const sorted = [...data].sort((a,b) => new Date(a.date) - new Date(b.date));
let lastAllClear = null, lastAirport = null, maxLevel = 0, maxColor = null;

sorted.forEach(item => {
    const info = DANGER_LEVELS[item.danger_level]; if (!info) return;
    if (item.danger_level === 'allclear') { lastAllClear = item; return; }
    if (item.danger_level === 'airport' || item.danger_level === 'airport_clear') { lastAirport = item; return; }
    if (info.level > maxLevel) { maxLevel = info.level; maxColor = info.color; }
});

const lastDangerTime = sorted.filter(i => ['attention','danger','shotdown'].includes(i.danger_level)).reduce((m,i) => Math.max(m, new Date(i.date).getTime()), 0);
const allClearActive = lastAllClear && new Date(lastAllClear.date).getTime() > lastDangerTime;

let fillColor, fillOpacity, borderColor;
if (allClearActive) { fillColor = DANGER_LEVELS.allclear.color; borderColor = fillColor; fillOpacity = 0.15; }
else if (maxLevel > 0) { fillColor = maxColor; borderColor = maxColor; fillOpacity = 0.08 + 0.06 * maxLevel; }
else { fillColor = '#ccc'; borderColor = '#888'; fillOpacity = 0.02; }

if (regionGeoData) {
    if (regionGeoJsonLayer) regionLayer.removeLayer(regionGeoJsonLayer);
    regionGeoJsonLayer = L.geoJSON(regionGeoData, { style: { color: borderColor, weight: 2, fillColor, fillOpacity, opacity: 0.6 } }).addTo(regionLayer);
}

sorted.forEach(item => {
    if (['allclear','airport','airport_clear'].includes(item.danger_level)) return;
    const loc = DISTRICTS[item.location]; 
    const info = DANGER_LEVELS[item.danger_level]; 
    if (!loc || !info) return;
    
    const fresh = freshness(item.date), isShotdown = item.danger_level === 'shotdown';
    
    // Получаем эмодзи для текущего типа события
    const currentEmoji = EMOJIS[item.danger_level] || '⚠️';
    
    // Иконка: если сбитие — пульсирующий круг, если остальное — кружок с эмодзи внутри
    const icon = isShotdown 
        ? makePulseIcon(info.color) 
        : L.divIcon({ 
            className: '', 
            html: `<div style="width:26px;height:26px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;font-size:14px;opacity:${0.6+0.4*fresh};border:2px solid ${info.color};box-shadow:0 0 8px ${info.color};">${currentEmoji}</div>`, 
            iconSize: [26,26], 
            iconAnchor: [13,13] 
        });
    
    // Всплывающее окно (Pop-up)
    L.marker([loc.lat, loc.lng], { icon }).bindPopup(`
        <b>${currentEmoji} ${info.label.toUpperCase()}</b><br>
        ${loc.name}<br>
        Количество: ${item.count}<br>
        <small>${new Date(item.date).toLocaleString('ru-RU')}</small>
        <hr style="margin:4px 0">
        <small>${item.text}</small>
    `).addTo(eventLayer);
    
    // Если это сбитие в городе — рисуем красный ореолif (isShotdown && loc.type === 'city') {
        L.circleMarker([loc.lat, loc.lng], { radius: 28, color: '#f00', weight: 2, fillColor: '#f00', fillOpacity: 0.25, className: 'city-hotspot' }).addTo(eventLayer);
    }
});

if (lastAirport && lastAirport.danger_level === 'airport') {
    L.marker([AIRPORT.lat, AIRPORT.lng], { icon: makeCrossIcon() }).bindPopup(`<b>❌✈️ Ограничение полётов</b><br>${AIRPORT.name}`).addTo(eventLayer);
}

const bar = document.getElementById('statusBar');
if (lastAirport && lastAirport.danger_level === 'airport') { bar.textContent = '❌✈️ Ограничение полётов в аэропорту «Большое Савино»'; bar.style.background = 'rgba(255,200,200,0.95)'; }
else if (allClearActive) { bar.textContent = '✅ Отбой опасности'; bar.style.background = 'rgba(200,255,200,0.95)'; }
else if (maxLevel > 0) { 
    const statusEmoji = {1:'⚠️', 2:'❗', 3:'💥'}[maxLevel] || '⚠️';
    bar.textContent =item => {
    const info = DANGER_LEVELS[item.danger_level]; if (!info) return;
     
    bar.style.background = maxLevel >= 3 ? 'rgba(255,180,180,0.95)' : 'rgba(255,245,180,0.95)'; 
}
else { bar.textContent = '⚪️ Нет активных событий'; bar.style.background = 'rgba(255,255,255,0.92)'; }
}

function load() { fetch('./messages.json?t=' + Date.now()).then(r => r.json()).then(render).catch(e => console.warn(e)); }
load(); setInterval(load, 30000);

document.getElementById('locateBtn').addEventListener('click', () => {
const go = (lat,lng) => { L.circleMarker([lat,lng],{radius:8,color:'#fff',weight:2,fillColor:'#ffcc00',fillOpacity:1}).addTo(map).bindPopup('Вы здесь').openPopup(); map.setView([lat,lng],11); };
const fb = () => navigator.geolocation?.getCurrentPosition(p => go(p.coords.latitude, p.coords.longitude), () => alert('Геолокация недоступна'));
if (tg?.requestLocation) tg.requestLocation(d => d?.latitude ? go(d.latitude, d.longitude) : fb()); else fb();
});

// Логика работы меню
document.addEventListener("DOMContentLoaded", () => {
const menuBtn = document.getElementById('menuBtn');
const closeMenuBtn = document.getElementById('closeMenuBtn');
const sideMenu = document.getElementById('sideMenu');
const menuOverlay = document.getElementById('menuOverlay');

const mapLink = document.getElementById('mapLink');
const legendLink = document.getElementById('legendLink');
const thanksLink = document.getElementById('thanksLink');

const legendContent = document.getElementById('legendContent');
const thanksContent = document.getElementById('thanksContent');

function openMenu() { sideMenu.classList.add('open'); menuOverlay.classList.add('active'); }
function closeMenu() { sideMenu.classList.remove('open'); menuOverlay.classList.remove('active'); }

if (menuBtn) menuBtn.addEventListener('click', openMenu);
if (closeMenuBtn) closeMenuBtn.addEventListener('click', closeMenu);
if (menuOverlay) menuOverlay.addEventListener('click', closeMenu);

function switchTab(activeLink, activeContent) {
if(mapLink) mapLink.classList.remove('active');
if(legendLink) legendLink.classList.remove('active');
if(thanksLink) thanksLink.classList.remove('active');

if(legendContent) legendContent.style.display = 'none';
if(thanksContent) thanksContent.style.display = 'none';

if(activeLink) activeLink.classList.add('active');
if(activeContent) activeContent.style.display = 'block';
}

if(mapLink) mapLink.addEventListener('click', (e) => { e.preventDefault(); switchTab(mapLink, null); closeMenu(); });
if(legendLink) legendLink.addEventListener('click', (e) => { e.preventDefault(); switchTab(legendLink, legendContent); });
if(thanksLink) thanksLink.addEventListener('click', (e) => { e.preventDefault(); switchTab(thanksLink, thanksContent); });
});
