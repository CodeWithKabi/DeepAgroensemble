import {
  Chart as ChartJS,
  ArcElement,
  Tooltip
} from "chart.js";

import { Doughnut } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip
);

export default function PerformanceChart() {

  const data = {
    datasets: [
      {
        data: [92.41, 7.59],
        backgroundColor: [
          "#22a05e",
          "#1b2e23"
        ]
      }
    ]
  };

  return (
    <Doughnut
      data={data}
    />
  );
}