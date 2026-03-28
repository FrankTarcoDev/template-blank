import { NgClass, NgStyle } from '@angular/common';
import { Component, computed, input, output, signal } from '@angular/core';
import { Dashboard, DonutSegmentItem } from '@dashboard/models/dashboard.model';

@Component({
  selector: 'app-dashboard-chart-donut',
  imports: [NgClass, NgStyle],
  template: `
    <div class="d-flex flex-column align-items-center py-1 px-2">

      <!-- SVG ring -->
      <div style="position:relative; width:160px; height:160px; flex-shrink:0;">
        <svg viewBox="0 0 200 200" style="width:100%; height:100%;">
          @for (seg of donutSegments(); track $index) {
            <circle cx="100" cy="100" r="70" fill="none"
                    [attr.stroke]="seg.color"
                    stroke-width="42"
                    [attr.stroke-dasharray]="seg.strokeDasharray"
                    [attr.transform]="seg.transform"
                    style="cursor:pointer; transition:opacity .2s ease;"
                    [style.opacity]="hoveredIndex() === -1 || hoveredIndex() === $index ? '1' : '0.3'"
                    (mouseenter)="hoveredIndex.set($index)"
                    (mouseleave)="hoveredIndex.set(-1)"
                    (click)="clicked.emit(seg.item)" />
          }
        </svg>

        <!-- Centro: cambia al hacer hover -->
        <div style="position:absolute; top:50%; left:50%; transform:translate(-50%,-50%);
                    text-align:center; pointer-events:none; line-height:1.2; width:70px;">
          <div style="font-size:1.4rem; font-weight:700; color:#fff; white-space:nowrap;">
            {{ centerDisplay().value }}
          </div>
          <div style="font-size:.7rem; color:rgba(255,255,255,0.65); text-transform:uppercase; letter-spacing:.04em;">
            {{ centerDisplay().sub }}
          </div>
        </div>
      </div>

      <!-- Leyenda -->
      <ul class="list-unstyled m-0 w-100 mt-2">
        @for (seg of donutSegments(); track $index) {
          <li class="d-flex align-items-start gap-2 mb-2"
              style="cursor:pointer; transition:opacity .2s ease;"
              [style.opacity]="hoveredIndex() === -1 || hoveredIndex() === $index ? '1' : '0.35'"
              (mouseenter)="hoveredIndex.set($index)"
              (mouseleave)="hoveredIndex.set(-1)"
              (click)="clicked.emit(seg.item)">
            <span class="rounded-circle flex-shrink-0 mt-1"
                  [ngStyle]="{ background: seg.color }"
                  style="width:9px; height:9px; display:inline-block;">
            </span>
            <span [ngClass]="textClass()" style="font-size:.75rem; line-height:1.3; flex:1;">
              {{ seg.label }}
            </span>
            <span class="flex-shrink-0 px-1"
                  style="font-size:.75rem; font-weight:600; color:rgba(255,255,255,0.9); white-space:nowrap;">
              {{ complemento() }}{{ seg.displayValue }}
              <span style="opacity:.7;">({{ seg.percent }}%)</span>
            </span>
          </li>
        }
      </ul>

    </div>
  `
})
export class DashboardChartDonutComponent {

  // segments    = input<DonutSegmentItem[]>([]);
  textClass   = input<string>('text-white');
  complemento = input<string>('');

  clicked      = output<Dashboard>();
  hoveredIndex = signal(-1);
  data = input<any[]>([])
  keyValue = input<string>('value')
  keyDescri = input<string>('descri')
  palette = input<string[]>([])

  // ── Dona ──────────────────────────────────────────────────────────────────
  private readonly C   = 2 * Math.PI * 70
  private readonly GAP = 2

  donutSegments = computed<DonutSegmentItem[]>(() => {
    const data  = this.data()
    const palette = this.palette()
    const total = data.reduce((s, i) => s + (i[this.keyValue()] || 0), 0)
    if (total === 0) return []

    let cumPercent = 0
    return data.map((item, index) => {
      const val       = item[this.keyValue()] || 0
      const percent   = val / total
      const arcLength = Math.max(0, percent * this.C - this.GAP)
      const rotation  = cumPercent * 360 - 90
      cumPercent += percent
      return {
        color:           palette[index % palette.length],
        strokeDasharray: `${arcLength} ${this.C - arcLength}`,
        transform:       `rotate(${rotation}, 100, 100)`,
        label:           item[this.keyDescri()] ?? '',
        value:           val,
        displayValue:    String(val),
        percent:         val > 0 ? (Math.round(percent * 100) < 1 ? '<1' : String(Math.round(percent * 100))) : '0',
        item,
      }
    })
  })

  centerDisplay = computed(() => {
    const idx  = this.hoveredIndex();
    const segs = this.donutSegments();
    if (idx >= 0 && segs[idx]) {
      const s = segs[idx];
      return { value: s.displayValue, sub: s.percent + '%' };
    }
    const total = segs.reduce((acc, s) => acc + s.value, 0);
    return { value: String(total), sub: 'Total' };
  });
}
