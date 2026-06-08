import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

export default function DetectionChart() {
  const data = {
    labels: [
      "Mon",
      "Tue",
      "Wed",
      "Thu",
      "Fri",
      "Sat",
      "Sun"
    ],
    datasets: [
      {
        label: "Weed",
        data: [420,580,510,690,620,780,842],
        borderColor: "#ef4444"
      },
      {
        label: "Crop",
        data: [180,210,195,260,230,310,406],
        borderColor: "#34c97a"
      }
    ]
  };

  return <Line data={data} />;
}