"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  HAFeature,
  HasilAnalysisType,
  landRights,
  LandRightsData,
} from "@/constant/peta";
import {
  BarChart3,
  Building2,
  DollarSign,
  MapPin,
  TrendingUp,
  Search,
  Filter,
  Download,
  Eye,
  ArrowUpRight,
  ArrowDownRight,
  Users,
  Factory,
  Car,
} from "lucide-react";
import dynamic from "next/dynamic";
import { useEffect, useMemo, useState } from "react";

const landValueRanges = [
  {
    range: "Rp 0 - Rp 2.900.000",
    percentage: 15,
    color: "bg-red-400",
    description: "Nilai Rendah",
  },
  {
    range: "Rp 2.900.000 - Rp 5.800.000",
    percentage: 35,
    color: "bg-orange-400",
    description: "Nilai Sedang",
  },
  {
    range: "Rp 5.800.000 - Rp 8.700.000",
    percentage: 30,
    color: "bg-yellow-400",
    description: "Nilai Tinggi",
  },
  {
    range: "Rp 8.700.000 - Rp 11.649.000",
    percentage: 20,
    color: "bg-green-400",
    description: "Nilai Premium",
  },
];

const roadDistanceData = [
  {
    range: "0 - 500 m",
    percentage: 14,
    color: "bg-green-500",
    description: "Akses Sangat Baik",
  },
  {
    range: "500 - 1000 m",
    percentage: 57,
    color: "bg-yellow-500",
    description: "Akses Baik",
  },
  {
    range: "1000 - 1500 m",
    percentage: 29,
    color: "bg-orange-500",
    description: "Akses Sedang",
  },
];

const getLandRights = ({ data }: { data: HAFeature[] }): LandRightsData => {
  const landRightsData: LandRightsData = [];
  const totalLand = data.reduce(
    (sum, item) => sum + item.properties.Shape_Area,
    0
  );

  data.forEach((item) => {
    const hakLines = item.properties.Status_Hak.split("\n");
    const hakMap: Record<
      string,
      { total: number; count: number; area: number; color: string }
    > = {
      "Hak Milik": { total: 0, count: 0, area: 0, color: "bg-blue-500" },
      "Hak Guna Bangunan": {
        total: 0,
        count: 0,
        area: 0,
        color: "bg-green-500",
      },
      "Hak Pakai": { total: 0, count: 0, area: 0, color: "bg-yellow-500" },
      "Hak Wakaf": { total: 0, count: 0, area: 0, color: "bg-purple-500" },
      Kosong: { total: 0, count: 0, area: 0, color: "bg-gray-500" },
    };
    hakLines.forEach((line) => {
      const [hakName, percentageStr] = line.split(" = ");
      const percentage = parseFloat(
        percentageStr.replace("%", "").replace(",", ".")
      );

      if (hakMap[hakName]) {
        hakMap[hakName].total += percentage;
        hakMap[hakName].count += 1;
        hakMap[hakName].area += (percentage / 100) * item.properties.Shape_Area;
      }
    });
    let color = "";
    let description = "";
    if (item.properties.Klasifik_1 == "Tinggi") {
      color = "bg-green-500";
      description = "Sangat layak investasi";
    } else if (item.properties.Klasifik_1 == "Sedang") {
      color = "bg-yellow-500";
      description = "Layak dengan pertimbangan";
    } else if (item.properties.Klasifik_1 == "Rendah") {
      color = "bg-red-500";
      description = "Perlu pengembangan infrastruktur";
    }
    const rawData = {
      rank: item.properties.Klasifik_1,
      area: item.properties.Shape_Area,
      percentage: parseFloat(
        ((item.properties.Shape_Area / totalLand) * 100).toFixed(2)
      ),
      color: color,
      description: description,
      landRight: hakMap,
    };
    landRightsData.push(rawData);
  });
  return landRightsData;
};
const InvestmentAnalysis = () => {
  const LeafletHA = useMemo(
    () =>
      dynamic(() => import("@/components/leaflet-ha"), {
        loading: () => <p>Memuat peta...</p>, // Consider using a more descriptive loading message
        ssr: false,
      }),
    []
  );
  const accesspair = [
    {
      key: "pertanian",
      path: "/geojson/hasil-analisis/pertanian.geojson",
    },
    {
      key: "industri",
      path: "/geojson/hasil-analisis/industri.geojson",
    },
  ];

  const [selectedStat, setSelectedStat] = useState("pertanian");
  const [selectedRank, setSelectedRank] = useState("Rendah");

  const [landRights, setLandRights] = useState<LandRightsData | null>();
  const [geoJSON, setGeoJSON] = useState<HasilAnalysisType | null>();
  useEffect(() => {
    const selected = accesspair.find((item) => item.key === selectedStat);
    if (selected) {
      fetch(selected.path)
        .then((res) => {
          if (!res.ok) throw new Error("Failed to fetch geojson");
          return res.json();
        })
        .then((data) => {
          setGeoJSON(data);
          const rightsData = getLandRights({ data: data.features });
          setLandRights(rightsData);
        })

        .catch((err) => {
          console.error(err);
          setGeoJSON(null);
        });

      if (geoJSON) {
        getLandRights({ data: geoJSON.features });
      }
    }
  }, [selectedStat]);

  return (
    <>
      <div className="bg-white">
        <Select value={selectedStat} onValueChange={setSelectedStat}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Pilih Analisis Investasi" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="industri">
              Kawasan Peruntukan Industri
            </SelectItem>
            <SelectItem value="perdagangan-jasa">
              Perdagangan dan Jasa
            </SelectItem>
            <SelectItem value="perkantoran">Perkantoran</SelectItem>
            <SelectItem value="pertanian">Pertanian</SelectItem>
            <SelectItem value="perumahan">Perumahan</SelectItem>
            <SelectItem value="pariwisata">Pariwisata</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {landRights && landRights.length > 0 ? (
          landRights.map((classification, index) => (
            <Card key={`${classification.rank}-${index}`}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">
                  Potensi {classification.rank}
                </CardTitle>
                <div
                  className={`w-4 h-4 rounded-full ${classification.color}`}
                  aria-label={`Indikator ${classification.rank}`}
                />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-900">
                  {classification.percentage.toFixed(2)}%
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  {classification.area.toLocaleString()} m²
                </p>
                <p className="text-sm text-gray-600 mt-2">
                  {classification.description}
                </p>
              </CardContent>
            </Card>
          ))
        ) : (
          <div className="col-span-full py-4 text-center text-gray-400">
            Tidak ada data hak tanah yang tersedia
          </div>
        )}
      </div>

      {geoJSON && <LeafletHA geojson={geoJSON} />}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Status Hak Tanah */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <BarChart3 className="h-5 w-5 mr-2" />
              Status Hak Tanah
            </CardTitle>
            <CardDescription>
              Distribusi kepemilikan lahan untuk investasi
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {landRights ? (
                landRights.map((rights, index) => (
                  <div
                    key={`${rights.rank}-${index}`}
                    className="flex items-center justify-between py-1"
                  >
                    {/* Bagian kiri: Nama dan warna indikator */}
                    <div className="flex items-center space-x-3 min-w-[120px]">
                      <div
                        className={`w-3 h-3 rounded-full `}
                        aria-label={`Indikator ${rights.rank}`}
                      />
                      <span className="text-sm font-medium text-gray-700">
                        {rights.rank}
                      </span>
                    </div>

                    {/* Bagian kanan: Progress bar dan persentase */}
                    <div className="flex items-center space-x-2 w-full max-w-[180px]">
                      <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                        <div
                          className={`h-2 rounded-full  transition-all duration-300`}
                          style={{
                            width: `${100}%`,
                            minWidth: "0.5rem", // Memastikan progress bar tetap terlihat untuk nilai kecil
                          }}
                          role="progressbar"
                          aria-valuenow={100}
                          aria-valuemin={0}
                          aria-valuemax={100}
                        />
                      </div>
                      <span className="text-sm text-gray-500 w-8 text-right">
                        {100}%
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-gray-400 italic py-2">
                  Tidak ada data hak tanah tersedia
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Akses Jalan */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Car className="h-5 w-5 mr-2" />
              Akses ke Jalan Utama
            </CardTitle>
            <CardDescription>
              Jarak lahan ke infrastruktur jalan
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {roadDistanceData.map((distance, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${distance.color}`} />
                    <div>
                      <span className="text-sm font-medium">
                        {distance.range}
                      </span>
                      <p className="text-xs text-gray-500">
                        {distance.description}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${distance.color}`}
                        style={{ width: `${distance.percentage}%` }}
                      />
                    </div>
                    <span className="text-sm text-gray-600 w-8">
                      {distance.percentage}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Rentang Nilai Tanah */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <DollarSign className="h-5 w-5 mr-2" />
            Distribusi Nilai Tanah
          </CardTitle>
          <CardDescription>
            Rentang harga tanah per meter persegi di Kota Cirebon
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {landValueRanges.map((range, index) => (
              <div key={index} className="p-4 border rounded-lg text-center">
                <div
                  className={`w-full h-3 rounded-full ${range.color} mb-3`}
                />
                <p className="text-xs font-medium mb-1 text-gray-600">
                  {range.description}
                </p>
                <p className="text-sm font-medium mb-2">{range.range}</p>
                <p className="text-lg font-bold text-gray-900">
                  {range.percentage}%
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </>
  );
};

export default InvestmentAnalysis;
