"use client";
import { HAFeature, HasilAnalysisType } from "@/constant/peta";
import { LatLngExpression } from "leaflet";
import "leaflet-defaulticon-compatibility";
import "leaflet-defaulticon-compatibility/dist/leaflet-defaulticon-compatibility.css";
import "leaflet/dist/leaflet.css";
import { GeoJSON, MapContainer, TileLayer } from "react-leaflet";
import { useMap } from "react-leaflet/hooks";

const centerMapPair = [
  {
    key: "pertanian",
    coord: [-6.781947, 108.538849],
  },
];

// Komponen Legenda
const Legend = () => {
  const map = useMap();

  return (
    <div className="leaflet-top leaflet-right">
      <div className="leaflet-control leaflet-bar bg-white p-2 shadow-md">
        <div className="font-semibold mb-1">Klasifikasi</div>
        <div className="flex items-center mb-1">
          <div className="w-4 h-4 bg-green-500 mr-2"></div>
          <span>Tinggi</span>
        </div>
        <div className="flex items-center mb-1">
          <div className="w-4 h-4 bg-yellow-500 mr-2"></div>
          <span>Sedang</span>
        </div>
        <div className="flex items-center">
          <div className="w-4 h-4 bg-red-500 mr-2"></div>
          <span>Rendah</span>
        </div>
      </div>
    </div>
  );
};

const LeafletHA = ({
  geojson,
  selectedFeaturesId,
}: {
  geojson: HasilAnalysisType;
  selectedFeaturesId?: number | undefined;
}) => {
  const centerCoord: LatLngExpression | undefined =
    (centerMapPair.find((item) => item.key === geojson?.name?.toLowerCase())
      ?.coord as LatLngExpression) || ([-6.73, 108.5555] as LatLngExpression);

  // Fungsi untuk menentukan style berdasarkan klasifikasi
  const getStyle = (feature: HAFeature) => {
    const klasifikasi =
      feature?.properties?.Klasifik_1 || feature?.properties?.Klasifik_1;
    let color = "#808080"; // Default gray

    if (klasifikasi === "Tinggi") color = "#4CAF50"; // Green
    else if (klasifikasi === "Sedang") color = "#FFC107"; // Yellow
    else if (klasifikasi === "Rendah") color = "#F44336"; // Red

    return {
      fillColor: color,
      weight: 1,
      opacity: 1,
      color: "white",
      fillOpacity: 0.7,
    };
  };

  return (
    <MapContainer
      center={centerCoord}
      zoom={15}
      scrollWheelZoom={true}
      style={{ height: "600px", position: "relative" }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {geojson?.features.map((feature) => (
        <GeoJSON
          key={feature.properties.OBJECTID}
          data={feature}
          style={getStyle(feature)}
        />
      ))}

      <Legend />
    </MapContainer>
  );
};

export default LeafletHA;
