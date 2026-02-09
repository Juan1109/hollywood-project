// Centro aproximado de Hollywood, FL
const hollywoodCenter = [26.0112, -80.1495];

// 1) Crear mapa
const map = L.map("map").setView([26.0112, -80.1495], 13);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "© OpenStreetMap"
}).addTo(map);


setTimeout(() => {
  map.invalidateSize();
}, 200);


// 2) Cargar tiles (OpenStreetMap)
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

// 3) Marcador de prueba (vehículo fake)
const vehicleMarker = L.marker(hollywoodCenter).addTo(map);
vehicleMarker.bindPopup("Vehicle #1 (test)").openPopup();

// 4) Movimiento fake (para que veas que funciona)
let step = 0;
setInterval(() => {
  step += 0.001;
  const newLat = hollywoodCenter[0] + step;
  const newLng = hollywoodCenter[1] + step;
  vehicleMarker.setLatLng([newLat, newLng]);
}, 2000);
