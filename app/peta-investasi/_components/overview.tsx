"use client";
import {
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  Building2,
  DollarSign,
  Factory,
  MapPin,
  TrendingUp,
  Users,
} from "lucide-react";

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
import { useState } from "react";
// Statistik Umum Kota Cirebon
const cityStats = [
  {
    title: "Jumlah Penduduk",
    value: "356.629",
    change: "+14.649",
    trend: "up",
    icon: Users,
    description: "Jiwa (2024)",
  },
  {
    title: "Luas Wilayah",
    value: "37,54",
    change: "0%",
    trend: "neutral",
    icon: MapPin,
    description: "Km² total",
  },
  {
    title: "PDRB",
    value: "Rp 28,772 T",
    change: "+5.8%",
    trend: "up",
    icon: DollarSign,
    description: "dalam satuan rupiah (BPS, 2024)",
  },
  {
    title: "Tingkat Pengangguran",
    value: "6,29%",
    change: "-1.37%",
    trend: "down",
    icon: TrendingUp,
    description: "(BPS, 2025)",
  },
];
const economicSectors = [
  {
    name: "Perdagangan Besar dan Eceran",
    contribution: 28.27,
    growth: "+6,22%",
  },
  { name: "Transportasi dan Pergudangan", contribution: 14.43, growth: "+18%" },
  { name: "Jasa Keuangan dan Asuransi", contribution: 11.16, growth: "+2,06%" },
  { name: "Industri Pengolahan", contribution: 10.44, growth: "+8,84%" },
  { name: "Konstruksi", contribution: 8.79, growth: "+5,91%" },
];

const Overview = () => {
  const [selectedStat, setSelectedStat] = useState("");
  const geoJsonData = null;
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cityStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">
                  {stat.title}
                </CardTitle>
                <Icon className="h-4 w-4 text-gray-400" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-900">
                  {stat.value}
                </div>
                <div className="flex items-center text-xs text-gray-500 mt-1">
                  {stat.trend === "up" ? (
                    <ArrowUpRight className="h-3 w-3 text-green-500 mr-1" />
                  ) : stat.trend === "down" ? (
                    <ArrowDownRight className="h-3 w-3 text-red-500 mr-1" />
                  ) : null}
                  <span
                    className={
                      stat.trend === "up"
                        ? "text-green-600"
                        : stat.trend === "down"
                        ? "text-red-600"
                        : ""
                    }
                  >
                    {stat.change}
                  </span>
                  <span className="ml-1">{stat.description}</span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sektor Ekonomi */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Factory className="h-5 w-5 mr-2" />
              Kontribusi Sektor Ekonomi
            </CardTitle>
            <CardDescription>
              Kontribusi terhadap PDRB Kota Cirebon (BPS, 2023)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {economicSectors.map((sector, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm font-medium">{sector.name}</span>
                      <span className="text-sm text-green-600 font-medium">
                        {sector.growth}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-500 h-2 rounded-full"
                        style={{ width: `${sector.contribution}%` }}
                      />
                    </div>
                    <span className="text-xs text-gray-500">
                      {sector.contribution}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Infrastruktur */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Building2 className="h-5 w-5 mr-2" />
              Infrastruktur Kota
            </CardTitle>
            <CardDescription>
              Tingkat ketersediaan infrastruktur dasar
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              {/* {infrastructureStats.map((infra, index) => {
                      const Icon = infra.icon;
                      return (
                        <div
                          key={index}
                          className="text-center p-4 bg-gray-50 rounded-lg"
                        >
                          <Icon className="h-8 w-8 mx-auto mb-2 text-blue-600" />
                          <div className="text-2xl font-bold text-gray-900">
                            {infra.value}
                          </div>
                          <div className="text-sm font-medium text-gray-700">
                            {infra.title}
                          </div>
                          <div className="text-xs text-gray-500">
                            {infra.description}
                          </div>
                        </div>
                      );
                    })} */}
            </div>
          </CardContent>
        </Card>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Map Placeholder */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-start">
              <div>
                <CardTitle className="flex items-center">
                  <MapPin className="h-5 w-5 mr-2" />
                  Statistik dalam Peta
                </CardTitle>
                <CardDescription>Statistik Kota Cirebon</CardDescription>
              </div>
              <Select value={selectedStat} onValueChange={setSelectedStat}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Pilih Statistik" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pola-ruang">Pola Ruang</SelectItem>
                  <SelectItem value="persil-tanah">Persil Tanah</SelectItem>
                  <SelectItem value="znt">ZNT</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardHeader>
          <CardContent>
            {geoJsonData ? (
              //   <LeafletMap geojson={geoJsonData} selectedFeaturesId={1} />
              <></>
            ) : (
              <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-500">Peta Interaktif</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
        {/* Land Rights Distribution Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <BarChart3 className="h-5 w-5 mr-2" />
              Distribusi Status Hak Tanah
            </CardTitle>
            <CardDescription>
              Persentase berdasarkan status kepemilikan lahan
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* {landRightsData.map((rights, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${rights.color}`} />
                    <span className="text-sm font-medium">{rights.name}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${rights.color}`}
                        style={{ width: `${rights.value}%` }}
                      />
                    </div>
                    <span className="text-sm text-gray-600 w-12">
                      {rights.value}%
                    </span>
                    <span className="text-xs text-gray-500">
                      ({rights.count})
                    </span>
                  </div>
                </div>
              ))} */}
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
};

export default Overview;
