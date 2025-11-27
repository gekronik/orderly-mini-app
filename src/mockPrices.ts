// простые мок-данные для стартовой отрисовки
export type PricePoint = {
    time: number; // unix timestamp (seconds)
    value: number;
};

// базовый генератор синусоиды с шумом
export function generateMockPrices(
    startTime: number,
    count: number,
    startPrice: number
): PricePoint[] {
    const points: PricePoint[] = [];
    let current = startPrice;

    for (let i = 0; i < count; i++) {
        const t = startTime + i * 60; // шаг 1 минута
        const noise = (Math.random() - 0.5) * 40;
        current += noise;
        points.push({
            time: t,
            value: Math.round(current * 100) / 100,
        });
    }

    return points;
}