import { useEffect, useMemo, useState } from "react";
import {
    Area,
    AreaChart,
    ResponsiveContainer,
    XAxis,
    YAxis,
} from "recharts";

import styles from "./PriceChart.module.scss";
import type { Timeframe } from "../TimeframeTabs/TimeframeTabs";

type PricePoint = {
    time: number; // timestamp (ms)
    value: number;
};

const TF_CONFIG: Record<Timeframe, { points: number; stepMs: number }> = {
    // точка каждые 15 секунд, видим примерно 10 минут истории
    "15S": {
        points: 40,
        stepMs: 15_000,
    },
    // точка каждую минуту, видим час истории
    "1M": {
        points: 60,
        stepMs: 60_000,
    },
    // точка каждый час, видим сутки
    "1H": {
        points: 24,
        stepMs: 60 * 60_000,
    },
    // точка каждый день, видим две недели
    "1D": {
        points: 14,
        stepMs: 24 * 60 * 60_000,
    },
};

// форматирование подписи по оси X в зависимости от таймфрейма
const formatTimeLabel = (ts: number, timeframe: Timeframe) => {
    const d = new Date(ts);
    const h = d.getHours().toString().padStart(2, "0");
    const m = d.getMinutes().toString().padStart(2, "0");
    const s = d.getSeconds().toString().padStart(2, "0");

    switch (timeframe) {
        case "15S":
            // показываем секунды
            return `${h}:${m}:${s}`;
        case "1M":
            // минуты
            return `${h}:${m}`;
        case "1H":
            // только часы, как 12:00, 13:00...
            return `${h}:00`;
        case "1D":
            // короткий формат даты: Nov 20
            return d.toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
            });
        default:
            return `${h}:${m}`;
    }
};

// генерация мок-данных с учётом таймфрейма
const createInitialData = (timeframe: Timeframe): PricePoint[] => {
    const { points, stepMs } = TF_CONFIG[timeframe];

    const now = Date.now();
    const start = now - stepMs * (points - 1);

    const data: PricePoint[] = [];
    let price = 15_050; // базовое стартовое значение

    for (let i = 0; i < points; i++) {
        const t = start + i * stepMs;
        const trend = i * 2;
        const noise = (Math.random() - 0.5) * 30;
        const next = price + trend + noise;

        price = +next.toFixed(2);
        data.push({ time: t, value: price });
    }

    return data;
};

type Props = {
    timeframe: Timeframe;
    onStatsChange?: (price: number, changePct: number) => void;
};

export const PriceChart: React.FC<Props> = ({ timeframe, onStatsChange }) => {
    const [data, setData] = useState<PricePoint[]>(() =>
        createInitialData(timeframe),
    );

    useEffect(() => {
        setData(createInitialData(timeframe));
    }, [timeframe]);

    useEffect(() => {
        const { stepMs, points } = TF_CONFIG[timeframe];

        const interval = setInterval(() => {
            setData((prev) => {
                if (!prev.length) return createInitialData(timeframe);

                const last = prev[prev.length - 1];
                const delta = (Math.random() - 0.5) * 20;
                const nextValue = +(last.value + 3 + delta).toFixed(2);
                const nextTime = last.time + stepMs;

                const nextPoint: PricePoint = { time: nextTime, value: nextValue };
                const updated = [...prev, nextPoint];

                // ограничиваем длину массива в рамках таймфрейма
                while (updated.length > points) {
                    updated.shift();
                }

                return updated;
            });
        }, 1500);

        return () => clearInterval(interval);
    }, [timeframe]);

    const chartData = useMemo(
        () =>
            data.map((p) => ({
                ...p,
                label: formatTimeLabel(p.time, timeframe),
            })),
        [data, timeframe],
    );

    const lastValue = chartData[chartData.length - 1]?.value ?? 0;

    // считаем min/max для оси Y и линии цены
    const { yMin, yMax } = useMemo(() => {
        if (!data.length) return { yMin: 0, yMax: 0 };

        let min = Infinity;
        let max = -Infinity;
        data.forEach((p) => {
            if (p.value < min) min = p.value;
            if (p.value > max) max = p.value;
        });

        return {
            yMin: Math.floor(min - 10),
            yMax: Math.ceil(max + 10),
        };
    }, [data]);

    // позиция зелёной линии в процентах от верха контейнера
    const priceLineTop = useMemo(() => {
        if (!data.length || yMax === yMin) return 50;
        const ratio = (yMax - lastValue) / (yMax - yMin); // 0..1
        return ratio * 100;
    }, [lastValue, yMin, yMax, data.length]);

    // отдаём во внешний мир lastPrice и изменение в %
    useEffect(() => {
        if (!data.length || !onStatsChange) return;
        const first = data[0].value;
        const last = data[data.length - 1].value;
        const changePct = first ? ((last - first) / first) * 100 : 0;
        onStatsChange(last, changePct);
    }, [data, onStatsChange]);

    return (
        <div className={styles.chartContainer}>
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                    data={chartData}
                    margin={{ top: 8, right: -15, bottom: 20, left: 0 }}
                >
                    <XAxis
                        dataKey="time"
                        tickFormatter={(v) => formatTimeLabel(v as number, timeframe)}
                        tickLine={false}
                        axisLine={false}
                        tick={{ fill: "rgba(255,255,255,0.55)", fontSize: 10 }}
                        minTickGap={20}
                    />

                    <YAxis
                        dataKey="value"
                        orientation="right"
                        tickLine={false}
                        axisLine={false}
                        tick={{ fill: "rgba(255,255,255,0.55)", fontSize: 10 }}
                        width={56}
                        domain={[yMin, yMax]}
                    />

                    <defs>
                        <linearGradient id="priceGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#f5a623" stopOpacity={0.45} />
                            <stop offset="100%" stopColor="#f5a623" stopOpacity={0} />
                        </linearGradient>
                    </defs>

                    <Area
                        type="monotone"
                        dataKey="value"
                        stroke="#f5a623"
                        strokeWidth={2}
                        fill="url(#priceGradient)"
                        dot={false}
                        isAnimationActive={false}
                    />
                </AreaChart>
            </ResponsiveContainer>


            {data.length > 0 && (
                <>
                    <div
                        className={styles.priceLevelLine}
                        style={{ top: `${priceLineTop}%` }}
                    />
                    <div
                        className={styles.priceLevelBadge}
                        style={{ top: `calc(${priceLineTop}% - 9px)` }}
                    >
                        {lastValue.toFixed(2)}
                    </div>
                </>
            )}
        </div>
    );
};