"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  BarChart3,
  Building2,
  Download,
  Filter,
  Info,
  TrendingDown,
  TrendingUp,
  Zap
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";

interface BuildingData {
  id: string;
  name: string;
  type: "Refurbishment" | "New build";
  status: "Complete" | "Estimate";
  emissions: number;
  target2030: number;
  target2025: number;
  year: number;
}

// Generate random building data with a seed for consistency
const generateBuildingData = (seed: number = 12345): BuildingData[] => {
  // Simple seeded random function for consistent results
  let seedValue = seed;
  const seededRandom = () => {
    seedValue = (seedValue * 9301 + 49297) % 233280;
    return seedValue / 233280;
  };

  const buildingTypes = ["Refurbishment", "New build"] as const;
  const statuses = ["Complete", "Estimate"] as const;
  const buildingNames = [
    "Tower A",
    "Office Complex B",
    "Residential Block C",
    "Commercial Center D",
    "Mixed Use E",
    "Retail Plaza F",
    "Corporate Hub G",
    "Innovation Center H",
    "Business Park I",
    "Urban Complex J",
    "Green Building K",
    "Tech Campus L",
    "Medical Center M",
    "Educational Facility N",
    "Cultural Center O",
    "Sports Complex P",
    "Convention Hall Q",
    "Research Lab R",
    "Data Center S",
    "Manufacturing Plant T",
  ];

  return Array.from({ length: 20 }, (_, i) => ({
    id: `building-${i + 1}`,
    name: buildingNames[i],
    type: buildingTypes[Math.floor(seededRandom() * buildingTypes.length)],
    status: statuses[Math.floor(seededRandom() * statuses.length)],
    emissions: Math.floor(seededRandom() * 900) + 50, // 50-950 kgCO2e/m²
    target2030: 500,
    target2025: 600,
    year: 2020 + Math.floor(seededRandom() * 4), // 2020-2023
  }));
};

export default function GraphsPage() {
  const [selectedType, setSelectedType] = useState<
    "All" | "Refurbishment" | "New build"
  >("All");
  const [selectedStatus, setSelectedStatus] = useState<
    "All" | "Complete" | "Estimate"
  >("All");
  const [hoveredBar, setHoveredBar] = useState<string | null>(null);
  const [buildingData, setBuildingData] = useState<BuildingData[]>([]);
  const [isClient, setIsClient] = useState(false);

  // Generate data only on client-side to avoid hydration mismatch
  useEffect(() => {
    setBuildingData(generateBuildingData());
    setIsClient(true);
  }, []);

  const filteredData = useMemo(() => {
    if (!isClient || buildingData.length === 0) return [];
    return buildingData.filter((building) => {
      const typeMatch =
        selectedType === "All" || building.type === selectedType;
      const statusMatch =
        selectedStatus === "All" || building.status === selectedStatus;
      return typeMatch && statusMatch;
    });
  }, [buildingData, selectedType, selectedStatus, isClient]);

  const maxEmissions =
    filteredData.length > 0
      ? Math.max(...filteredData.map((d) => d.emissions))
      : 0;
  const avgEmissions =
    filteredData.length > 0
      ? Math.round(
          filteredData.reduce((sum, d) => sum + d.emissions, 0) /
            filteredData.length
        )
      : 0;
  const totalBuildings = filteredData.length;
  const completedBuildings = filteredData.filter(
    (d) => d.status === "Complete"
  ).length;

  const getBarColor = (building: BuildingData) => {
    if (building.emissions <= building.target2030) return "bg-green-500";
    if (building.emissions <= building.target2025) return "bg-yellow-500";
    return "bg-red-500";
  };

  const getBarHoverColor = (building: BuildingData) => {
    if (building.emissions <= building.target2030) return "hover:bg-green-600";
    if (building.emissions <= building.target2025) return "hover:bg-yellow-600";
    return "hover:bg-red-600";
  };

  // Don't render the chart until client-side hydration is complete
  if (!isClient) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 pt-4">
        <div className="container mx-auto px-4 py-8">
          <div className="flex justify-center items-center h-64">
            <div className="text-slate-600 dark:text-slate-400">Loading...</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 pt-4">
      <div className="container mx-auto px-4 py-8">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 gap-4">
          <div>
            <h1 className="text-4xl font-bold text-slate-900 dark:text-slate-100 mb-2">
              EMBODIED CARBON EMISSIONS
            </h1>
            <p className="text-slate-600 dark:text-slate-400 flex items-center gap-2">
              <Zap className="h-4 w-4" />
              Intensity measured by kgCO₂e/m²
            </p>
          </div>
          <Button variant="outline" className="flex items-center gap-2">
            <Download className="h-4 w-4" />
            Download the data
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="border-l-4 border-l-blue-500">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Total Buildings
                  </p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                    {totalBuildings}
                  </p>
                </div>
                <Building2 className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-green-500">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Completed
                  </p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                    {completedBuildings}
                  </p>
                </div>
                <TrendingUp className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-orange-500">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Avg Emissions
                  </p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                    {avgEmissions}
                  </p>
                </div>
                <BarChart3 className="h-8 w-8 text-orange-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-purple-500">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Max Emissions
                  </p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                    {maxEmissions}
                  </p>
                </div>
                <TrendingDown className="h-8 w-8 text-purple-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Chart Card */}
        <Card className="mb-8">
          <CardHeader className="pb-4">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
              <CardTitle className="text-xl font-semibold">
                Carbon Emissions by Building
              </CardTitle>

              {/* Filters */}
              <div className="flex flex-wrap gap-2">
                <div className="flex items-center gap-2">
                  <Filter className="h-4 w-4 text-slate-500" />
                  <span className="text-sm text-slate-600 dark:text-slate-400">
                    Filter by:
                  </span>
                </div>

                {/* Type Filter */}
                <div className="flex gap-1">
                  {(["All", "Refurbishment", "New build"] as const).map(
                    (type) => (
                      <Button
                        key={type}
                        variant={selectedType === type ? "default" : "outline"}
                        size="sm"
                        onClick={() => setSelectedType(type)}
                        className="text-xs"
                      >
                        {type}
                      </Button>
                    )
                  )}
                </div>

                {/* Status Filter */}
                <div className="flex gap-1">
                  {(["All", "Complete", "Estimate"] as const).map((status) => (
                    <Button
                      key={status}
                      variant={
                        selectedStatus === status ? "default" : "outline"
                      }
                      size="sm"
                      onClick={() => setSelectedStatus(status)}
                      className="text-xs"
                    >
                      {status}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </CardHeader>

          <CardContent>
            {/* Legend */}
            <div className="flex flex-wrap gap-4 mb-6 p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-green-500 rounded"></div>
                <span className="text-sm">≤ 500 kgCO₂e/m² - Target 2030</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-yellow-500 rounded"></div>
                <span className="text-sm">≤ 600 kgCO₂e/m² - Target 2025</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-red-500 rounded"></div>
                <span className="text-sm"> 600 kgCO₂e/m² - Above Target</span>
              </div>
            </div>

            {/* Chart */}
            <div className="relative">
              {/* Y-axis labels */}
              <div className="absolute left-0 top-0 bottom-0 w-12 flex flex-col justify-between text-xs text-slate-500 py-4">
                <span>{maxEmissions}</span>
                <span>{Math.round(maxEmissions * 0.8)}</span>
                <span>{Math.round(maxEmissions * 0.6)}</span>
                <span>{Math.round(maxEmissions * 0.4)}</span>
                <span>{Math.round(maxEmissions * 0.2)}</span>
                <span>0</span>
              </div>

              {/* Target lines */}
              <div className="ml-12 relative h-96 border-l border-b border-slate-200 dark:border-slate-700">
                {/* Target 2030 line */}
                <div
                  className="absolute w-full border-t-2 border-dashed border-green-500 opacity-60"
                  style={{ bottom: `${maxEmissions > 0 ? (500 / maxEmissions) * 100 : 50}%` }}
                >
                  <span className="absolute right-2 -top-5 text-xs text-green-600 bg-white dark:bg-slate-800 px-1">
                    Target 2030
                  </span>
                </div>

                {/* Target 2025 line */}
                <div
                  className="absolute w-full border-t-2 border-dashed border-yellow-500 opacity-60"
                  style={{ bottom: `${maxEmissions > 0 ? (600 / maxEmissions) * 100 : 40}%` }}
                >
                  <span className="absolute right-2 -top-5 text-xs text-yellow-600 bg-white dark:bg-slate-800 px-1">
                    Target 2025
                  </span>
                </div>

                {/* Bars */}
                <div className="flex items-end justify-between h-full px-2 gap-1">
                  {filteredData.map((building) => (
                    <div
                      key={building.id}
                      className="relative flex-1 max-w-8 group cursor-pointer"
                      onMouseEnter={() => setHoveredBar(building.id)}
                      onMouseLeave={() => setHoveredBar(null)}
                    >
                      <div
                        className={`w-full transition-all duration-300 ${getBarColor(
                          building
                        )} ${getBarHoverColor(building)} rounded-t-sm relative`}
                        style={{
                          height: `${maxEmissions > 0 ? (building.emissions / maxEmissions) * 100 : 0}%`,
                        }}
                      >
                        {/* Tooltip */}
                        {hoveredBar === building.id && (
                          <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 z-10">
                            <div className="bg-slate-900 text-white text-xs rounded-lg p-3 shadow-lg min-w-48">
                              <div className="font-semibold mb-1">
                                {building.name}
                              </div>
                              <div className="space-y-1">
                                <div className="flex justify-between">
                                  <span>Type:</span>
                                  <Badge
                                    variant={
                                      building.type === "New build"
                                        ? "default"
                                        : "secondary"
                                    }
                                    className="text-xs"
                                  >
                                    {building.type}
                                  </Badge>
                                </div>
                                <div className="flex justify-between">
                                  <span>Status:</span>
                                  <Badge
                                    variant={
                                      building.status === "Complete"
                                        ? "default"
                                        : "outline"
                                    }
                                    className="text-xs"
                                  >
                                    {building.status}
                                  </Badge>
                                </div>
                                <div className="flex justify-between">
                                  <span>Emissions:</span>
                                  <span className="font-semibold">
                                    {building.emissions} kgCO₂e/m²
                                  </span>
                                </div>
                                <div className="flex justify-between">
                                  <span>Year:</span>
                                  <span>{building.year}</span>
                                </div>
                              </div>
                              <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-slate-900"></div>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Building label */}
                      <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-xs text-slate-500 whitespace-nowrap rotate-45 origin-left">
                        {building.name.split(" ")[0]}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* X-axis label */}
              <div className="ml-12 mt-8 text-center text-sm text-slate-600 dark:text-slate-400">
                Buildings
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Additional Info */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-start gap-3">
              <Info className="h-5 w-5 text-blue-500 mt-0.5" />
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-slate-100 mb-2">
                  About Embodied Carbon Emissions
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Embodied carbon represents the CO₂ emissions associated with
                  materials and construction processes throughout a building's
                  lifecycle. Our targets aim for 500 kgCO₂e/m² by 2030 and 600
                  kgCO₂e/m² by 2025. This interactive dashboard allows you to
                  filter by building type and completion status to analyze
                  performance across your portfolio.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
