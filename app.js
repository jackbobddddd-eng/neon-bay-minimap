const defaultView = { center: [25.7617, -80.1918], zoom: 12 };

const elements = {
  clock: document.querySelector("#clock"),
  locateButton: document.querySelector("#locate-button"),
  locateLabel: document.querySelector("#locate-label"),
  resetButton: document.querySelector("#reset-button"),
  locationTitle: document.querySelector("#location-title"),
  locationSubtitle: document.querySelector("#location-subtitle"),
  latitude: document.querySelector("#latitude"),
  longitude: document.querySelector("#longitude"),
  statusMessage: document.querySelector("#status-message"),
  mapStatus: document.querySelector("#map-status"),
  mapLoading: document.querySelector("#map-loading"),
  locationCard: document.querySelector("#location-card"),
};

let map;
let userMarker;
let accuracyCircle;

function updateClock() {
  elements.clock.textContent = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date());
}

function setStatus(message, state = "normal") {
  elements.statusMessage.textContent = message;
  elements.statusMessage.dataset.state = state;
}

function initializeMap() {
  if (!window.L) {
    elements.mapLoading.textContent = "Map library unavailable — check your connection.";
    elements.mapStatus.textContent = "MAP OFFLINE";
    setStatus("The map could not load. Check your connection and refresh.", "error");
    elements.locateButton.disabled = true;
    return;
  }

  map = L.map("map", {
    zoomControl: false,
    scrollWheelZoom: true,
  }).setView(defaultView.center, defaultView.zoom);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    subdomains: "abc",
    maxZoom: 20,
  }).addTo(map);

  L.control.zoom({ position: "bottomright" }).addTo(map);
  L.control.scale({ imperial: true, metric: true, position: "bottomleft" }).addTo(map);
  elements.mapLoading.remove();
  window.setTimeout(() => map.invalidateSize(), 0);
}

function renderPosition(position) {
  const { latitude, longitude, accuracy } = position.coords;
  const coordinates = [latitude, longitude];
  const icon = L.divIcon({
    className: "",
    html: '<span class="user-marker"><span class="user-marker-core"></span></span>',
    iconSize: [28, 28],
    iconAnchor: [14, 14],
  });

  if (!userMarker) {
    userMarker = L.marker(coordinates, { icon, title: "Your location" }).addTo(map);
    accuracyCircle = L.circle(coordinates, {
      radius: accuracy,
      color: "#66e4e6",
      weight: 1,
      opacity: 0.5,
      fillColor: "#66e4e6",
      fillOpacity: 0.08,
    }).addTo(map);
  } else {
    userMarker.setLatLng(coordinates);
    accuracyCircle.setLatLng(coordinates).setRadius(accuracy);
  }

  map.flyTo(coordinates, Math.max(map.getZoom(), 15), { duration: 1.2 });
  elements.locationTitle.textContent = "Location found";
  elements.locationSubtitle.textContent = `Accuracy ±${Math.round(accuracy)} m`;
  elements.latitude.textContent = latitude.toFixed(5);
  elements.longitude.textContent = longitude.toFixed(5);
  elements.locationCard.classList.add("is-located");
  document.querySelector(".side-panel").classList.add("is-located");
  elements.mapStatus.textContent = "GPS LOCKED";
  setStatus("Showing your position on the map. Coordinates are not saved.", "normal");
  elements.locateLabel.textContent = "Update my location";
  elements.locateButton.disabled = false;
}

function handleLocationError(error) {
  const messages = {
    1: "Location permission was denied. Allow it in your browser settings to try again.",
    2: "Your position is unavailable right now. Check your device location settings and retry.",
    3: "The location request timed out. Try again when you have a clearer signal.",
  };
  const message = messages[error.code] ?? "Could not read your location. Please try again.";
  elements.locationTitle.textContent = "No GPS lock";
  elements.locationSubtitle.textContent = "Location was not shared";
  elements.mapStatus.textContent = "MAP ONLINE";
  elements.locateLabel.textContent = "Try again";
  elements.locateButton.disabled = false;
  setStatus(message, "error");
}

function findLocation() {
  if (!navigator.geolocation) {
    setStatus("This browser does not support geolocation.", "error");
    return;
  }

  userMarker?.remove();
  accuracyCircle?.remove();
  userMarker = undefined;
  accuracyCircle = undefined;
  elements.latitude.textContent = "--.------";
  elements.longitude.textContent = "--.------";
  elements.locationCard.classList.remove("is-located");
  document.querySelector(".side-panel").classList.remove("is-located");
  elements.locateButton.disabled = true;
  elements.locateLabel.textContent = "Finding you…";
  elements.locationTitle.textContent = "Finding your position";
  elements.locationSubtitle.textContent = "Waiting for browser permission";
  setStatus("Your browser may ask for permission. Coordinates stay on this device.");

  navigator.geolocation.getCurrentPosition(renderPosition, handleLocationError, {
    enableHighAccuracy: true,
    timeout: 15000,
    maximumAge: 0,
  });
}

function resetMap() {
  map?.flyTo(defaultView.center, defaultView.zoom, { duration: 0.8 });
  if (userMarker) {
    elements.mapStatus.textContent = "MAP ONLINE";
    setStatus("Map returned to Miami. Select locate again to recenter on your position.");
  }
}

updateClock();
window.setInterval(updateClock, 30000);
initializeMap();

elements.locateButton.addEventListener("click", findLocation);
elements.resetButton.addEventListener("click", resetMap);
