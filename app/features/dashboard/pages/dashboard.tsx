import TrendCard from "../components/trend-card";
import { TrendChart } from "../components/trend-chart";

const data = [
  { date: "2025-10-01", data: 186 },
  { date: "2025-10-02", data: 200 },
  { date: "2025-10-03", data: 250 },
  { date: "2025-10-04", data: 300 },
  { date: "2025-10-05", data: 350 },
  { date: "2025-10-06", data: 400 },
  { date: "2025-10-07", data: 450 },
  { date: "2025-10-08", data: 500 },
  { date: "2025-10-09", data: 550 },
  { date: "2025-10-10", data: 600 },
  { date: "2025-10-11", data: 650 },
  { date: "2025-10-12", data: 700 },
  { date: "2025-10-13", data: 750 },
  { date: "2025-10-14", data: 800 },
  { date: "2025-10-15", data: 850 },
];

export default function Dashboard() {
  return (
    <div className="flex flex-col items-center justify-center">
      <div className="grid grid-cols-3 mt-10 gap-5 w-fill">
        <TrendCard
          title={"Total Visitors"}
          value={"123,123,123"}
          trendValue={"200%"}
          trendMessage={"Trending up"}
          periodMessage={"last 6 months"}
        />
        <TrendCard
          title={"Live Surveys"}
          value={"123"}
          trendValue={"200%"}
          trendMessage={"Trending up"}
          periodMessage={"last 6 months"}
        />
        <TrendCard
          title={"Archived Surveys"}
          value={"123,123"}
          trendValue={"200%"}
          trendMessage={"Trending up"}
          periodMessage={"last 6 months"}
        />
      </div>
      <div className="grid grid-cols-2 mt-5 gap-5 w-full">
        <TrendChart
          title={"Live Surveys"}
          description={"daily live surveys count"}
          trendMessage={""}
          periodMessage={""}
          chartData={data}
        />
        <TrendChart
          title={"Archived Surveys"}
          description={"daily archived surveys count"}
          trendMessage={""}
          periodMessage={""}
          chartData={data}
        />
      </div>
    </div>
  );
}
