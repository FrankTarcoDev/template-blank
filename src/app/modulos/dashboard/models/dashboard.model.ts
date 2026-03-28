export class Dashboard {
    TIPDOC?: number;
    DESDOC?: string;
    NUMPEN?: number;
    LINKREL?: string;
    TIPDOCREL?: number;
    SITUACREL?: string;
    DESSITREL?: string;
    FDESDEREL?: string;
    FHASTAREL?: string;
    GROUP?: string;
}

export interface ChartDashItem {
    label: string;
    value: number;
    colorClass: string;
}

export type ViewMode = 'cards' | 'bars' | 'donut'

// ── Segmento pre-calculado para el gráfico de dona ────────────────────────────
export interface DonutSegmentItem {
    color: string;
    strokeDasharray: string;
    transform: string;
    label: string;
    value: number;
    displayValue: string;   // valor ya formateado por el padre
    percent: string;
    item: Dashboard;
}

// ── Barra pre-calculada para el gráfico de barras SVG ─────────────────────────
export interface BarChartItem {
    x: number;
    y: number;
    h: number;
    cx: number;
    barW: number;
    tooltipY: number;
    caretPoints: string;
    value: number;
    displayValue: string;   // valor ya formateado por el padre
    percent: number;
    label: string;
    color: string;
    item: Dashboard;
}

export interface BarChartData {
    bars: BarChartItem[];
    yTicks: { val: number; y: number }[];
    svgW: number;
    svgH: number;
    axisX: number;
    axisLft: number;
    svgRgt: number;
}
