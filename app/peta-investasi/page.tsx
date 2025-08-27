"use client";

import { Download, Eye, MapPin } from "lucide-react";
import { useMemo } from "react";

import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import dynamic from "next/dynamic";
import Overview from "./_components/overview";
import InvestmentAnalysis from "./_components/investment-analysis";

function Dashboard() {
  const LeafletMap = useMemo(
    () =>
      dynamic(() => import("@/components/Leaflet"), {
        loading: () => <p>Memuat peta...</p>, // Consider using a more descriptive loading message
        ssr: false,
      }),
    []
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <MapPin className="h-8 w-8 text-blue-600" />
                <div>
                  <h1 className="text-xl font-bold text-gray-900">
                    Peta Potensi Lahan Cirebon
                  </h1>
                  <p className="text-sm text-gray-500">
                    Dashboard Analisis Potensi Lahan Kota Cirebon
                  </p>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export Data
              </Button>
              <Button size="sm">
                <Eye className="h-4 w-4 mr-2" />
                Lihat Peta
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="investment-analysis">
              Potensi Investasi
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <Overview />
          </TabsContent>
          <TabsContent value="investment-analysis" className="space-y-6">
            <InvestmentAnalysis />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

export default Dashboard;
