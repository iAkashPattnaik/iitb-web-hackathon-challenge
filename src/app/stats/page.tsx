import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowDown, Download, ExternalLink } from "lucide-react";

interface MetricData {
  year: number;
  value: number;
  maxValue: number;
}

interface PortfolioMetric {
  title: string;
  unit: string;
  currentValue: string;
  changeFromPrevious: string;
  changeDirection: "up" | "down";
  data: MetricData[];
  downloadText: string;
}

const portfolioMetrics: PortfolioMetric[] = [
  {
    title: "Managed portfolio carbon footprint",
    unit: "tCO₂e",
    currentValue: "45,048",
    changeFromPrevious: "16%",
    changeDirection: "down",
    data: [
      { year: 2022, value: 45048, maxValue: 65000 },
      { year: 2021, value: 14111, maxValue: 65000 },
      { year: 2020, value: 32813, maxValue: 65000 },
      { year: 2019, value: 38673, maxValue: 65000 },
    ],
    downloadText: "See full breakdown of carbon footprint",
  },
  {
    title: "Managed portfolio energy intensity",
    unit: "kWh/m²",
    currentValue: "123",
    changeFromPrevious: "22%",
    changeDirection: "down",
    data: [
      { year: 2022, value: 123, maxValue: 200 },
      { year: 2021, value: 128, maxValue: 200 },
      { year: 2020, value: 135, maxValue: 200 },
      { year: 2019, value: 157, maxValue: 200 },
    ],
    downloadText: "Download the data",
  },
  {
    title: "Managed portfolio energy consumption",
    unit: "kWh",
    currentValue: "47,790,662",
    changeFromPrevious: "27%",
    changeDirection: "down",
    data: [
      { year: 2022, value: 47790662, maxValue: 70000000 },
      { year: 2021, value: 49324077, maxValue: 70000000 },
      { year: 2020, value: 48784205, maxValue: 70000000 },
      { year: 2019, value: 65198706, maxValue: 70000000 },
    ],
    downloadText: "Download the data",
  },
];

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return (
      (num / 1000000).toLocaleString("en-US", { maximumFractionDigits: 0 }) +
      "M"
    );
  } else if (num >= 1000) {
    return (
      (num / 1000).toLocaleString("en-US", { maximumFractionDigits: 0 }) + "K"
    );
  }
  return num.toLocaleString("en-US");
}

function ProgressBar({
  value,
  maxValue,
  year,
}: {
  value: number;
  maxValue: number;
  year: number;
}) {
  const percentage = (value / maxValue) * 100;

  return (
    <div className="flex items-center gap-4 mb-3">
      <span className="text-sm text-gray-600 w-8">{year}</span>
      <div className="flex-1 bg-gray-200 rounded-full h-2 relative">
        <div
          className="bg-red-400 h-2 rounded-full transition-all duration-500"
          style={{ width: `${Math.min(percentage, 100)}%` }}
        />
      </div>
      <span className="text-sm text-gray-700 w-20 text-right font-medium">
        {formatNumber(value)}
      </span>
    </div>
  );
}

function MetricCard({ metric }: { metric: PortfolioMetric }) {
  return (
    <Card className="bg-gray-50 border-0 shadow-none">
      <CardHeader className="pb-4">
        <CardTitle className="text-gray-700 text-base font-normal leading-tight">
          {metric.title}
        </CardTitle>
        <div className="flex items-baseline gap-2 mt-4">
          <span className="text-3xl font-light text-gray-900">
            {metric.currentValue}
          </span>
          <span className="text-sm text-gray-500">{metric.unit}</span>
        </div>
        <div className="flex items-center gap-1 mt-2">
          <span className="text-xs text-gray-500">from 2019</span>
          <ArrowDown className="w-3 h-3 text-green-600" />
          <span className="text-xs text-green-600 font-medium">
            {metric.changeFromPrevious}
          </span>
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        <div className="space-y-1 mb-6">
          {metric.data.map((item) => (
            <ProgressBar
              key={item.year}
              value={item.value}
              maxValue={item.maxValue}
              year={item.year}
            />
          ))}
        </div>

        <button className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors text-sm">
          <span>{metric.downloadText}</span>
          {metric.downloadText.includes("breakdown") ? (
            <ExternalLink className="w-4 h-4" />
          ) : (
            <Download className="w-4 h-4" />
          )}
        </button>
      </CardContent>
    </Card>
  );
}

export default function StatsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 pt-4">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mb-2">
            Portfolio Statistics
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Track your environmental impact and performance metrics
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3">
          {portfolioMetrics.map((metric, index) => (
            <MetricCard key={index} metric={metric} />
          ))}
        </div>
      </div>
    </div>
  );
}
