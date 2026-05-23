import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Tooltip,
    Legend,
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

type Props = {
    data: {
        name: string;
        total: number;
    }[];
};

export default function ProductsLineChart({ data }: Props) {
    const chartData = {
        labels: data.map((x) => x.name),
        datasets: [
            {
                label: "Ventas",
                data: data.map((x) => x.total),
                borderColor: "blue",
                backgroundColor: "rgba(59,130,246,0.5)",
                tension: 0.4,
            },
        ],
    };

    return <Line data={chartData} />;
}