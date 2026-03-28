import { ToastService } from "ng-components-tsi";
import { formatDate } from "shared-tsi";

export function generateDate(periodo: number, mes: number, dia: number, toast: ToastService) {
    if (dia == null || dia < 1) {
        toast.error('Error', `El día seleccionado es invalido.`);
        return null
    }

    const safeMes = mes == 0 ? 1 : mes;
    const ultimoDiaMes = new Date(periodo, safeMes, 0).getDate();
    if (dia > ultimoDiaMes) {
        toast.error('Error', `El día ingresado excede el último día del mes ${safeMes} del período ${periodo}.`);
        return null
    }

    const fecActual = new Date();
    fecActual.setDate(dia);
    fecActual.setMonth(safeMes - 1);
    fecActual.setFullYear(periodo);
    return formatDate(fecActual)
}

export function extractDayFromDateString(dateString: string): number | null {
    if (!dateString) return null;
    const dateParts = dateString.split('-');
    if (dateParts.length !== 3) return null;
    const day = Number(dateParts[2])
    return isNaN(day) ? null : day;
}

export function addDays(dateString: string, daysToAdd: number): string {
    const [y, m, d] = dateString.split('-').map(Number);
    const fecha = new Date(y, m - 1, d);
    fecha.setDate(fecha.getDate() + Number(daysToAdd));
    return formatDate(fecha)
}

export function diffDays(fechaA: string, fechaB: string): number {
    const [y1, m1, d1] = fechaA.split('-').map(Number);
    const [y2, m2, d2] = fechaB.split('-').map(Number);

    const dateA = new Date(y1, m1 - 1, d1);
    const dateB = new Date(y2, m2 - 1, d2);

    const diffMs = dateB.getTime() - dateA.getTime();
    return Math.round(diffMs / (1000 * 60 * 60 * 24));
}
export function getDayName(dateString: string): string {
    const diasSemana = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
    const [year, month, day] = dateString.split('-').map(Number);
    const fecha = new Date(year, month - 1, day);
    return diasSemana[fecha.getDay()];
}

type YearMonthDay = {
    year: number;
    month: number;
    day: number;
};

export function extractYMD(dateStr: string): YearMonthDay | null {
    if (!dateStr) return null;
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr);
    if (!match) return null;
    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    const date = new Date(year, month - 1, day);
    if (
        date.getFullYear() !== year ||
        date.getMonth() + 1 !== month ||
        date.getDate() !== day
    ) {
        return null;
    }

    return { year, month, day };
}

export function toPercent(
    value: number | null | undefined,
    decimals: number = 0,
    locale: string = 'es-PE'
): string {
    if (!Number.isFinite(value)) return '0%';

    return new Intl.NumberFormat(locale, {
        style: 'percent',
        minimumFractionDigits: Math.max(0, decimals),
        maximumFractionDigits: Math.max(0, decimals)
    }).format(value);
}