import googleTrends from 'google-trends-api';

interface TrendsData {
    averageInterest: number;
    trend: 'rising' | 'stable' | 'declining';
    relatedQueries: string[];
}

export async function getMarketTrends(keyword: string): Promise<TrendsData> {
    try {
        // Get interest over time (last 12 months)
        const interestOverTime = await googleTrends.interestOverTime({
            keyword: keyword,
            startTime: new Date(Date.now() - 365 * 24 * 60 * 60 * 1000), // 1 year ago
            endTime: new Date(),
        });

        const timeData = JSON.parse(interestOverTime);
        const values = timeData.default?.timelineData?.map((d: any) => d.value[0]) || [];

        // Calculate average interest
        const averageInterest = values.length > 0
            ? values.reduce((a: number, b: number) => a + b, 0) / values.length
            : 50;

        // Determine trend (compare first half vs second half)
        const midpoint = Math.floor(values.length / 2);
        const firstHalf = values.slice(0, midpoint);
        const secondHalf = values.slice(midpoint);

        const firstAvg = firstHalf.reduce((a: number, b: number) => a + b, 0) / firstHalf.length;
        const secondAvg = secondHalf.reduce((a: number, b: number) => a + b, 0) / secondHalf.length;

        let trend: 'rising' | 'stable' | 'declining' = 'stable';
        if (secondAvg > firstAvg * 1.2) trend = 'rising';
        else if (secondAvg < firstAvg * 0.8) trend = 'declining';

        // Get related queries
        const relatedQueries = await googleTrends.relatedQueries({
            keyword: keyword,
        });

        const queriesData = JSON.parse(relatedQueries);
        const topQueries = queriesData.default?.rankedList?.[0]?.rankedKeyword
            ?.slice(0, 5)
            .map((q: any) => q.query) || [];

        return {
            averageInterest: Math.round(averageInterest),
            trend,
            relatedQueries: topQueries,
        };
    } catch (error) {
        console.error('Google Trends API error:', error);
        // Return default values if API fails
        return {
            averageInterest: 50,
            trend: 'stable',
            relatedQueries: [],
        };
    }
}

// Estimate TAM based on search interest
export function estimateTAM(averageInterest: number, baseMarketSize: number = 1000000000): number {
    // Scale TAM based on search interest (0-100 scale)
    // Higher interest = larger market potential
    const scaleFactor = averageInterest / 50; // Normalize around 50
    return Math.round(baseMarketSize * scaleFactor);
}
