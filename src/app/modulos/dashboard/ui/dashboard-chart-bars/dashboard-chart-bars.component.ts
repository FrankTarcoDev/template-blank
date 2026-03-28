import { NgClass, NgStyle } from '@angular/common';
import { Component, computed, input, output, signal } from '@angular/core';
import { BarChartData, BarChartItem, Dashboard } from '@dashboard/models/dashboard.model';

@Component({
  selector: 'app-dashboard-chart-bars',
  imports: [NgClass, NgStyle],
  template: `
    <div class="d-flex flex-column align-items-center py-1 px-2">

      <!-- SVG: barras + ejes -->
      <div style="overflow-x:auto; width:100%;">
        <svg [attr.viewBox]="'0 0 ' + barChartData().svgW + ' ' + barChartData().svgH"
             style="width:100%; display:block; overflow:visible;">

          <!-- Grid lines + labels eje Y -->
          @for (tick of barChartData().yTicks; track tick.val) {
            <line [attr.x1]="barChartData().axisLft" [attr.y1]="tick.y"
                  [attr.x2]="barChartData().svgRgt"  [attr.y2]="tick.y"
                  stroke="rgba(255,255,255,0.1)" stroke-width="1" />
            <text [attr.x]="barChartData().axisLft - 3" [attr.y]="tick.y + 3"
                  text-anchor="end" font-size="7" fill="rgba(255,255,255,0.45)"
                  style="pointer-events:none;">{{ tick.val }}</text>
          }

          <!-- Eje Y -->
          <line [attr.x1]="barChartData().axisLft" [attr.y1]="barChartData().yTicks[barChartData().yTicks.length - 1].y"
                [attr.x2]="barChartData().axisLft" [attr.y2]="barChartData().axisX"
                stroke="rgba(255,255,255,0.35)" stroke-width="1" />

          <!-- Eje X -->
          <line [attr.x1]="barChartData().axisLft" [attr.y1]="barChartData().axisX"
                [attr.x2]="barChartData().svgRgt"  [attr.y2]="barChartData().axisX"
                stroke="rgba(255,255,255,0.35)" stroke-width="1" />

          <!-- Barras -->
          @for (bar of barChartData().bars; track $index) {
            <rect [attr.x]="bar.x" [attr.y]="bar.y"
                  [attr.width]="bar.barW" [attr.height]="bar.h"
                  [attr.fill]="bar.color" rx="3"
                  style="cursor:pointer; transition:opacity .2s ease;"
                  [style.opacity]="hoveredIndex() === -1 || hoveredIndex() === $index ? '1' : '0.25'"
                  (mouseenter)="hoveredIndex.set($index)"
                  (mouseleave)="hoveredIndex.set(-1)"
                  (click)="clicked.emit(bar.item)" />
          }

          <!-- Tooltips (encima de todo) -->
          @for (bar of barChartData().bars; track $index) {
            @if (hoveredIndex() === $index) {
              <g style="pointer-events:none;">
                <rect [attr.x]="bar.cx - 23" [attr.y]="bar.tooltipY"
                      width="46" height="28" rx="4" fill="white"
                      style="filter:drop-shadow(0 2px 6px rgba(0,0,0,0.35));" />
                @if (bar.caretPoints) {
                  <polygon [attr.points]="bar.caretPoints" fill="white" />
                }
                <text [attr.x]="bar.cx" [attr.y]="bar.tooltipY + 11"
                      text-anchor="middle" font-size="9" font-weight="700" fill="#111">
                  {{ complemento() }}{{ bar.displayValue }}
                </text>
                <text [attr.x]="bar.cx" [attr.y]="bar.tooltipY + 22"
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
        @for (bar of barChartData().bars; track $index) {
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
export class DashboardChartBarsComponent {

  data        = input.required<any[]>();
  maxValue = input<Number>(null)
  keyValue = input<string>('value')
  keyDescri = input<string>('descri')
  palette = input<string[]>([])

  textClass   = input<string>('text-white');
  complemento = input<string>('');

  clicked      = output<Dashboard>();
  hoveredIndex = signal(-1);

  // ── Barras verticales SVG ─────────────────────────────────────────────────
  barChartData = computed<BarChartData>(() => {
    const data  = this.data()
    const max   = Number(this.maxValue())
    const palette = this.palette()
    const total = data.reduce((s, i) => s + (i[this.keyValue()] || 0), 0)

    const CHART_H = 88, TOP = 8, BTM = 10, LFT = 20, RGT = 6, TICK_N = 4

    const yTicks = Array.from({ length: TICK_N + 1 }, (_, i) => ({
      val: Math.round((i / TICK_N) * max),
      y:   Math.round(TOP + CHART_H - (i / TICK_N) * CHART_H),
    }))

    const n = data.length, chartW = Math.max(120, n * 38)
    const svgW = LFT + chartW + RGT, svgH = TOP + CHART_H + BTM
    const slotW = chartW / n, barW = Math.max(8, slotW * 0.58)

    const bars: BarChartItem[] = data.map((item, i) => {
      const val  = item[this.keyValue()] || 0
      const h    = max > 0 ? Math.max(2, (val / max) * CHART_H) : 2
      const x    = LFT + i * slotW + (slotW - barW) / 2
      const y    = TOP + CHART_H - h
      const cx   = x + barW / 2
      const ry   = Math.round(y), rh = Math.round(h), rcx = Math.round(cx)
      const above       = ry >= 34
      const tooltipY    = above ? ry - 34 : Math.round(ry + rh / 2 - 14)
      const caretPoints = above
        ? `${rcx},${ry - 2} ${rcx - 5},${ry - 9} ${rcx + 5},${ry - 9}`
        : ''
      return {
        x: Math.round(x), y: ry, h: rh, cx: rcx, barW: Math.round(barW),
        tooltipY, caretPoints,
        value: val, displayValue: String(val),
        percent: total > 0 ? Math.round((val / total) * 100) : 0,
        label:   item[this.keyDescri()] ?? '',
        color:   palette[i % palette.length],
        item,
      }
    })

    return { bars, yTicks, svgW, svgH, axisX: TOP + CHART_H, axisLft: LFT, svgRgt: svgW - RGT }
  })
}
