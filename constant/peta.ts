// Tipe Koordinat Global
type CRS = {
  type: "name";
  properties: {
    name: string;
  };
};

type FeatureProperties = {
  OBJECTID: number;
  Klasifik_1: string;
  Shape_Leng: number;
  Shape_Area: number;
  Status_Hak: string;
  Nilai_Tana: string;
  Jarak_Jala: string;
  Luas: number;
  Kelas: number;
};

type ZNTFeatureProperties = {
  OBJECTID: number;
  Zona_Nliai: string;
  Shape_Leng: number;
  Shape_Area: number;
  Luas: number;
  Persentase: number;
};
type ZNTGeometry = {
  type: "MultiPolygon";
  coordinates: [[[[number, number]]]][]; // Struktur koordinat MultiPolygon
};
type Coordinate = [number, number, number]; // [longitude, latitude, elevation?]
type PolygonCoordinates = Coordinate[][]; // Array of linear rings
type MultiPolygonCoordinates = PolygonCoordinates[]; // Array of polygons

type Geometry = {
  type: "MultiPolygon";
  coordinates: MultiPolygonCoordinates;
};

type Feature = {
  type: "Feature";
  properties: FeatureProperties;
  geometry: Geometry;
};

export type FeatureCollection = {
  type: "FeatureCollection";
  name: string;
  crs: CRS;
  features: Feature[];
};

export type ZNTFeature = {
  type: "Feature";
  properties: ZNTFeatureProperties;
  geometry: ZNTGeometry;
};

export type ZNTFeatureCollection = {
  type: "FeatureCollection";
  name: "znt";
  crs: CRS;
  features: ZNTFeature[];
};

// Hasil Analisis Type
type HAFeatureProperties = {
  OBJECTID: number;
  Klasifik_1: string;
  Shape_Leng: number;
  Shape_Area: number;
  Status_Hak: string;
  Nilai_Tana: string;
  Jarak_Jala: string;
};

export type HAFeature = {
  type: "Feature";
  properties: HAFeatureProperties;
  geometry: Geometry;
};
export type HasilAnalysisType = {
  type: "FeatureCollection";
  name: string;
  crs: CRS;
  features: HAFeature[];
};
export type landRights = {
  rank: string;
  data: [
    { name: "Hak Milik"; value: number; color: "bg-blue-500"; count: number },
    {
      name: "Hak Guna Bangunan";
      value: number;
      color: "bg-green-500";
      count: number;
    },
    { name: "Hak Pakai"; value: number; color: "bg-yellow-500"; count: number },
    { name: "Hak Wakaf"; value: number; color: "bg-purple-500"; count: number },
    { name: "Kosong"; value: number; color: "bg-gray-500"; count: number }
  ];
};

// Type untuk entri hakMap
type HakMapEntry = {
  total: number;
  count: number;
  color: string;
  area: number;
};

// Type untuk hakMap
type HakMap = Record<string, HakMapEntry>;

// Type untuk rawData
type RawData = {
  rank: string;
  area: number;
  color: string;
  percentage: number;
  description: string;
  landRight: HakMap;
};

// Type untuk landRightsData
export type LandRightsData = RawData[];
