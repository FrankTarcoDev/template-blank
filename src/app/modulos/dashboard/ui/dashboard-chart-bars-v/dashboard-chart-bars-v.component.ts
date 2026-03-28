import { NgClass, NgStyle } from '@angular/common';
import { Component, computed, input, output, signal } from '@angular/core';
import { Dashboard } from '@dashboard/models/dashboard.model';

interface HBarItem {
  x: number; y: number; w: number; barH: number; cy: number;
  tooltipX: number; tooltipY: number;
  value: number; displayValue: string; percent: string;
  label: string; color: string; item: any;
}

interface HBarData {
  bars:    HBarItem[];
  xTicks:  { val: number; x: number }[];
  svgW:    number;
  svgH:    number;
  axisY:   number;
  axisLft: number;
  svgRgt:  number;
  svgTop:  number;
}

@Component({
  selector: 'app-dashboard-chart-bars-v',
  imports: [NgClass, NgStyle],
  template: `
    <div class="d-flex flex-column align-items-center py-1 px-2">

      <!-- SVG: barras horizontales + ejes -->
      <div style="width:100%;">
        <svg [attr.viewBox]="'0 0 ' + chartData().svgW + ' ' + chartData().svgH"
             style="width:100%; display:block; overflow:visible;">

          <!-- Grid lines verticales + labels eje X -->
          @for (tick of chartData().xTicks; track tick.val) {
            <line [attr.x1]="tick.x" [attr.y1]="chartData().svgTop"
                  [attr.x2]="tick.x" [attr.y2]="chartData().axisY"
                  stroke="rgba(255,255,255,0.1)" stroke-width="1" />
            <text [attr.x]="tick.x" [attr.y]="chartData().axisY + 10"
                  text-anchor="middle" font-size="7" fill="rgba(255,255,255,0.45)"
                  style="pointer-events:none;">{{ tick.val }}</text>
          }

          <!-- Eje Y (izquierda) -->
          <line [attr.x1]="chartData().axisLft" [attr.y1]="chartData().svgTop"
                [attr.x2]="chartData().axisLft" [attr.y2]="chartData().axisY"
                stroke="rgba(255,255,255,0.35)" stroke-width="1" />

          <!-- Eje X (abajo) -->
          <line [attr.x1]="chartData().axisLft" [attr.y1]="chartData().axisY"
                [attr.x2]="chartData().svgRgt"  [attr.y2]="chartData().axisY"
                stroke="rgba(255,255,255,0.35)" stroke-width="1" />

          <!-- Barras -->
          @for (bar of chartData().bars; track $index) {
            <rect [attr.x]="bar.x" [attr.y]="bar.y"
                  [attr.width]="bar.w" [attr.height]="bar.barH"
                  [attr.fill]="bar.color" rx="3"
                  style="cursor:pointer; transition:opacity .2s ease;"
                  [style.opacity]="hoveredIndex() === -1 || hoveredIndex() === $index ? '1' : '0.25'"
                  (mouseenter)="hoveredIndex.set($index)"
                  (mouseleave)="hoveredIndex.set(-1)"
                  (click)="clicked.emit(bar.item)" />
          }

          <!-- Tooltips (encima de todo) -->
          @for (bar of chartData().bars; track $index) {
            @if (hoveredIndex() === $index) {
              <g style="pointer-events:none;">
                <rect [attr.x]="bar.tooltipX" [attr.y]="bar.tooltipY"
                      width="46" height="28" rx="4" fill="white"
                      style="filter:drop-shadow(0 2px 6px rgba(0,0,0,0.35));" />
                <text [attr.x]="bar.tooltipX + 23" [attr.y]="bar.tooltipY + 11"
                      text-anchor="middle" font-size="9" font-weight="700" fill="#111">
                  {{ complemento() }}{{ bar.displayValue }}
                </text>
                <text [attr.x]="bar.tooltipX + 23" [attr.y]="bar.tooltipY + 22"
                      text-anchor="middle" font-size="8" fill="#555">
                  {{ bar.percent }}%
                </text>
              </g>
            }
          }

        </svg>
      </div>

      <!-- Leyenda -->
      <ul class="list-unstyled m-0 w-100 mt-2">
        @for (bar of chartData().bars; track $index) {
          <li class="d-flex align-items-start gap-2 mb-2"
              style="cursor:pointer; transition:opacity .2s ease;"
              [style.opacity]="hoveredIndex() === -1 || hoveredIndex() === $index ? '1' : '0.35'"
              (mouseenter)="hoveredIndex.set($index)"
              (mouseleave)="hoveredIndex.set(-1)"
              (click)="clicked.emit(bar.item)">
            <span class="flex-shrink-0 mt-1"
                  [ngStyle]="{ background: bar.color }"
                  style="width:9px; height:9px; display:inline-block; border-radius:2px;">
            </span>
            <span [ngClass]="textClass()" style="font-size:.75rem; line-height:1.3; flex:1;">
              {{ bar.label }}
            </span>
            <span class="flex-shrink-0 px-1"
                  style="font-size:.75rem; font-weight:600; color:rgba(255,255,255,0.9); white-space:nowrap;">
              {{ complemento() }}{{ bar.displayValue }}
              <span style="opacity:.7;">({{ bar.percent }}%)</span>
            </span>
          </li>
        }
      </ul>

    </div>
  `
})
export class DashboardChartBarsVComponent {

  data        = input.required<any[]>();
  maxValue    = input<Number>(null);
  keyValue    = input<string>('value');
  keyDescri   = input<string>('descri');
  palette     = input<string[]>([]);
  textClass   = input<string>('text-white');
  complemento = input<string>('');

  clicked      = output<Dashboard>();
  hoveredIndex = signal(-1);

  // ── Barras horizontales SVG ───────────────────────────────────────────────
  chartData = computed<HBarData>(() => {
    const data    = this.data();
    const max     = Number(this.maxValue());
    const palette = this.palette();
    const total   = data.reduce((s, i) => s + (i[this.keyValue()] || 0), 0);

    const LFT = 6, RGT = 6, TOP = 4, BTM = 16, SLOT_H = 18, TICK_N = 4, SVG_W = 260;
    const BAR_H  = Math.round(SLOT_H * 0.6);
    const chartW = SVG_W - LFT - RGT;
    const chartH = data.length * SLOT_H;
    const svgH   = TOP + chartH + BTM;
    const axisY  = TOP + chartH;

    const xTicks = Array.from({ length: TICK_N + 1 }, (_, i) => ({
      val: Math.round((i / TICK_N) * max),
      x:   Math.round(LFT + (i / TICK_N) * chartW),
    }));

    const bars: HBarItem[] = data.map((item, i) => {
      const val  = item[this.keyValue()] || 0;
      const w    = max > 0 ? Math.max(2, Math.round((val / max) * chartW)) : 2;
      const y    = TOP + i * SLOT_H + Math.round((SLOT_H - BAR_H) / 2);
      const cy   = y + Math.round(BAR_H / 2);
      const tipX = Math.min(LFT + w + 4, SVG_W - 50);
      const tipY = Math.max(0, cy - 14);
      return {
        x: LFT, y, w, barH: BAR_H, cy,
        tooltipX: tipX, tooltipY: tipY,
        value: val, displayValue: String(val),
        percent: total > 0 ? (val > 0 ? (Math.round((val / total) * 100) < 1 ? '<1' : String(Math.round((val / total) * 100))) : '0') : '0',
        label:   (item[this.keyDescri()] ?? '').toString(),
        color:   palette[i % palette.length],
        item,
      };
    });

    return { bars, xTicks, svgW: SVG_W, svgH, axisY, axisLft: LFT, svgRgt: SVG_W - RGT, svgTop: TOP };
  });
}
