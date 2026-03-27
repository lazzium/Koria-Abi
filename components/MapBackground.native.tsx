import React from 'react';
import { View, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { WebView } from 'react-native-webview';

// Leaflet HTML + CartoDB Voyager Tiles (No API Key Required)
const mapHtml = `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
    <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
    <style>
        body, html, #map { margin: 0; padding: 0; height: 100%; width: 100%; overflow: hidden; }
        .agent-marker { 
            background: #14b8a6; border-radius: 8px; border: 2px solid #fff; 
            color: white; font-weight: bold; font-family: sans-serif; 
            display: flex; align-items: center; justify-content: center; 
            box-shadow: 0 2px 5px rgba(0,0,0,0.2); font-size: 14px;
        }
        .user-marker { 
            background: #3b82f6; border: 3px solid #fff; border-radius: 50%; 
            box-shadow: 0 0 10px rgba(59, 130, 246, 0.5);
        }
        .leaflet-control-attribution { display: none !important; }
    </style>
</head>
<body>
    <div id="map"></div>
    <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
    <script>
        var map = L.map('map', { zoomControl: false, attributionControl: false }).setView([6.368, 2.449], 15);

        var standardTiles = L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', { maxZoom: 19 });
        var hybridTiles = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', { maxZoom: 19 });

        standardTiles.addTo(map);

        var currentMode = 'standard';

        window.addEventListener('message', function(event) {
            var data = JSON.parse(event.data);
            if (data.type === 'TOGGLE_MAP_TYPE') {
                if (data.mapType === 'hybrid') {
                    map.removeLayer(standardTiles);
                    hybridTiles.addTo(map);
                } else {
                    map.removeLayer(hybridTiles);
                    standardTiles.addTo(map);
                }
            }
        });

        // Agents
        var agentIcon = L.divIcon({ className: 'agent-marker', html: 'K', iconSize: [32, 32], iconAnchor: [16, 16] });
        [[6.372, 2.445], [6.365, 2.455], [6.362, 2.442]].forEach(coord => {
            L.marker(coord, { icon: agentIcon }).addTo(map);
        });

        // User
        var userIcon = L.divIcon({ className: 'user-marker', iconSize: [20, 20], iconAnchor: [10, 10] });
        L.marker([6.368, 2.449], { icon: userIcon }).addTo(map);
    </script>
</body>
</html>
`;

export default function MapBackground({ mapType = 'standard' }: { mapType?: 'standard' | 'hybrid' }) {
  const webViewRef = React.useRef<WebView>(null);

  React.useEffect(() => {
    if (webViewRef.current) {
      webViewRef.current.postMessage(JSON.stringify({ type: 'TOGGLE_MAP_TYPE', mapType }));
    }
  }, [mapType]);

  return (
    <View style={StyleSheet.absoluteFillObject}>
      <WebView
        ref={webViewRef}
        originWhitelist={['*']}
        source={{ html: mapHtml }}
        style={styles.map}
        scrollEnabled={true}
      />
    </View>
  );
}

export function MapToggle({ mapType, onToggle }: { mapType: string; onToggle: () => void }) {
  return (
    <TouchableOpacity style={styles.mapTypeBtn} onPress={onToggle}>
      <Ionicons name={mapType === 'standard' ? "layers" : "map"} size={24} color="#374151" />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  map: { flex: 1 },
  mapTypeBtn: {
    position: 'absolute', right: 16, top: 180, width: 48, height: 48, backgroundColor: '#fff', borderRadius: 24,
    alignItems: 'center', justifyContent: 'center', elevation: 3, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 3
  },
});

