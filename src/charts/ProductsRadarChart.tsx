import {
    Chart as ChartJS,
    RadialLinearScale,
    PointElement,
    LineElement,
    Filler,
    Tooltip,
    Legend,
} from "chart.js";

import { Radar } from "react-chartjs-2";

ChartJS.register(
    RadialLinearScale,
    PointElement,
    LineElement,
    Filler,
    Tooltip,
    Legend
);

type Props = {
    data: {
        name: string;
        total: number;
    }[];
};

export default function ProductsRadarChart({ data }: Props) {
    const chartData = {
        labels: data.map((x) => x.name),
        datasets: [
            {
                label: "Inventario",
                data: data.map((x) => x.total),
                backgroundColor: "rgba(168,85,247,0.3)",
                borderColor: "purple",
                borderWidth: 2,
            },
        ],
    };

    return <Radar data={chartData} />;
}