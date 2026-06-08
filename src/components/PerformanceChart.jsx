import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

import { Doughnut } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);

export default function PerformanceChart() {
  const data = {
    labels: ["Accuracy", "Remaining"],
    datasets: [
      {
        data: [92.41, 7.59],
        backgroundColor: [
          "#22a05e",
          "#1b2e23"
        ],
        borderWidth: 0
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      }
    }
  };

  return (
    <div
      style={{
        height: "250px"
      }}
    >
      <Doughnut
        data={data}
        options={options}
      />
    </div>
  );
}