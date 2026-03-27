import React from 'react';
import { View, StyleSheet } from 'react-native';

export default function MapBackground({ mapType = 'standard' }: { mapType?: 'standard' | 'hybrid' }) {
  const mapUrl = mapType === 'standard' 
    ? "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
    : "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}";

  return (
    <View style={styles.container}>
      <iframe
        srcDoc={`
          <!DOCTYPE html>
          <html>
          <head>
            <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
            <style>body, html, #map { margin: 0; padding: 0; height: 100vh; }</style>
          </head>
          <body>
            <div id="map"></div>
            <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
            <script>
              var map = L.map('map', { zoomControl: false, attributionControl: false }).setView([6.368, 2.449], 15);
              L.tileLayer('${mapUrl.replace('{s}', 'a')}').addTo(map);
              
              var agentIcon = L.divIcon({ 
                className: 'agent-marker', 
                html: '<div style="background:#14b8a6; color:white; border-radius:8px; border:2px solid white; width:30px; height:30px; display:flex; align-items:center; justify-content:center; font-weight:bold; font-family:sans-serif;">K</div>', 
                iconSize: [30, 30] 
              });
              
              [[6.372, 2.445], [6.365, 2.455], [6.362, 2.442]].forEach(coord => L.marker(coord, {icon: agentIcon}).addTo(map));
              L.circleMarker([6.368, 2.449], { radius: 8, fillColor: "#3b82f6", color: "#fff", weight: 3, opacity: 1, fillOpacity: 1 }).addTo(map);
            </script>
          </body>
          </html>
        `}
        style={{ width: '100%', height: '100%', border: 'none' }}
      />
    </View>
  );
}

export function MapToggle() {
  return null;
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#f3f4f6',
  },
});

