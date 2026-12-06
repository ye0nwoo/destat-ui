import TrendCard from "../components/trend-card";
import { TrendChart } from "../components/trend-chart";
import type { Route } from "./+types/dashboard";
import { DateTime } from "luxon";
import { supabase } from "~/postgres/supaclient";
import { getNumberData } from "../query";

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

export const loader = async ({ request }: Route.LoaderArgs) => {
  const { data, error } = await supabase.rpc("increment_daily_visitor", {
    day: DateTime.now().startOf("day").toISO({ includeOffset: false }),
  });
  const thisWeekStart = DateTime.now()
    .startOf("week")
    .toISO({ includeOffset: false });
  const thisWeekEnd = DateTime.now().toISO({ includeOffset: false });
  const lastWeekStart = DateTime.now()
    .startOf("week")
    .minus({ week: 1 })
    .toISO({ includeOffset: false });

  const { data: liveSurveyCount } = await supabase
    .from("daily_live_survey")
    .select("count, created_at")
    .order("created_at");
  let formedLivedSurveyCount = [
    {
      date: "",
      data: 0,
    },
  ];
  if (liveSurveyCount) {
    formedLivedSurveyCount = liveSurveyCount.map((c) => {
      return {
        date: c.created_at,
        data: c.count,
      };
    });
  }

  const numberCard = await getNumberData(
    lastWeekStart,
    thisWeekStart,
    thisWeekEnd,
  );
  return {
    ...numberCard,
    formedLivedSurveyCount,
  };
};

export default function Dashboard({ loaderData }: Route.ComponentProps) {
  return (
    <div className="flex flex-col items-center justify-center">
      <div className="grid grid-cols-3 mt-10 gap-5 w-full">
        <TrendCard
          title={"Total Visitors"}
          value={loaderData.value}
          trendValue={loaderData.trendValue + "%"}
          trendMessage={loaderData.upAndDown ? "Trending Up" : "Trending Down"}
          periodMessage={"last 7 days"}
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
          chartData={loaderData.formedLivedSurveyCount}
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
