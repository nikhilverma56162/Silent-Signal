var map = L.map('map').setView([30.7333, 76.7794], 12);

// Map tiles
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19
}).addTo(map);

// Find user location
map.locate({ setView: true, maxZoom: 16 });

// Mark user position
function onLocationFound(e) {
    L.marker(e.latlng).addTo(map)
     .bindPopup("📍 You are here")
     .openPopup();
}

map.on('locationfound', onLocationFound);

// If error
map.on('locationerror', () => {
    alert("Location blocked! Allow GPS.");
});