export const formatDateToYYYYMMDD = (date: Date): string => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
};

export const getTodayDateString = (): string => {
    return formatDateToYYYYMMDD(new Date());
};

export const getNDaysAgoDateString = (days: number): string => {
    const d = new Date();
    d.setDate(d.getDate() - days);
    return formatDateToYYYYMMDD(d);
};

export const getTodayCompactDateString = (): string => {
    return formatDateToCompactYYYYMMDD(new Date());
};

export const getStartOfMonthDateString = (date: Date = new Date()): string => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    return `${year}-${month}-01`;
};

export const getEndOfMonthDateString = (date: Date = new Date()): string => {
    const lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 0);
    return formatDateToYYYYMMDD(lastDay);
};

export const toDateInput = (s: string | null | undefined): string => {
    if (!s) return "";
    if (/^\d{8}$/.test(s)) {
        return `${s.slice(0, 4)}-${s.slice(4, 6)}-${s.slice(6, 8)}`;
    }
    if (/^\d{4}-\d{2}-\d{2}/.test(s)) {
        return s.slice(0, 10);
    }
    return s;
};

export const toTimeInput = (s: string | null | undefined): string => {
    if (!s) return "";
    if (s.length === 4 && !s.includes(":")) return `${s.slice(0, 2)}:${s.slice(2, 4)}`;
    return s.slice(0, 5);
};

export const toDateDb = (s: string | null | undefined): string => {
    if (!s) return "";
    return s.replace(/-/g, "").slice(0, 8);
};

export const toTimeDb = (s: string | null | undefined): string => {
    if (!s) return "";
    return s.replace(/:/g, "").slice(0, 4);
};

export const fmtDate8 = (d: string | null | undefined): string => {
    if (!d || d.length !== 8) return d || "—";
    return `${d.slice(6, 8)}/${d.slice(4, 6)}/${d.slice(0, 4)}`;
};

export const fmtDateTime = (s: string | null | undefined): string => {
    if (!s || s.length < 12) return s || "—";
    const year = s.slice(0, 4);
    const month = s.slice(4, 6);
    const day = s.slice(6, 8);
    const hours24 = parseInt(s.slice(8, 10), 10);
    const minutes = s.slice(10, 12);
    if (isNaN(hours24)) return s || "—";
    const ampm = hours24 >= 12 ? "PM" : "AM";
    const hours12 = hours24 % 12 || 12;
    const hoursStr = String(hours12).padStart(2, "0");
    return `${day}/${month}/${year} ${hoursStr}:${minutes} ${ampm}`;
};

export const fmtTime4 = (t: string | null | undefined): string => {
    if (!t || t.length !== 4) return "";
    let hours = parseInt(t.slice(0, 2), 10);
    const minutes = t.slice(2, 4);
    if (isNaN(hours)) return "";
    const ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12 || 12;
    return `${String(hours).padStart(2, "0")}:${minutes} ${ampm}`;
};

export const fmtTime12 = fmtTime4;

export const isSameDay = (d1: Date | string | null | undefined, d2: Date | string | null | undefined): boolean => {
    if (!d1 || !d2) return false;
    const date1 = typeof d1 === "string" ? new Date(d1) : d1;
    const date2 = typeof d2 === "string" ? new Date(d2) : d2;
    if (isNaN(date1.getTime()) || isNaN(date2.getTime())) return false;
    return (
        date1.getFullYear() === date2.getFullYear() &&
        date1.getMonth() === date2.getMonth() &&
        date1.getDate() === date2.getDate()
    );
};

export const isToday = (d: Date | string | null | undefined): boolean => {
    return isSameDay(d, new Date());
};

export const formatDateTimeDisplay = (dateStr: string | Date | null | undefined): string => {
    if (!dateStr) return "";
    let date: Date;
    if (typeof dateStr === 'string') {
        // Handle YYYYMMDDHHMMSS format from backend
        if (/^\d{14}$/.test(dateStr)) {
            const y = parseInt(dateStr.substring(0, 4));
            const m = parseInt(dateStr.substring(4, 6)) - 1;
            const d = parseInt(dateStr.substring(6, 8));
            const h = parseInt(dateStr.substring(8, 10));
            const min = parseInt(dateStr.substring(10, 12));
            const s = parseInt(dateStr.substring(12, 14));
            date = new Date(y, m, d, h, min, s);
        }
        // If it looks like a simple date, avoid timezone normalization
        else if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
            const [y, m, d] = dateStr.split('-').map(Number);
            return `${String(d).padStart(2, '0')}/${String(m).padStart(2, '0')}/${y}`;
        } else {
            date = new Date(dateStr);
        }
    } else {
        date = dateStr;
    }
    
    if (isNaN(date.getTime())) return String(dateStr);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    
    let hours = date.getHours();
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12;
    const strHours = String(hours).padStart(2, '0');

    return `${day}/${month}/${year} ${strHours}:${minutes} ${ampm}`;
};

export const formatDateWithTime = formatDateTimeDisplay;

export const formatDateDisplay = (dateStr: string | Date | null | undefined, delimiter: string = "/"): string => {
    if (!dateStr) return "";
    if (typeof dateStr === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
        const [y, m, d] = dateStr.split('-').map(Number);
        return `${String(d).padStart(2, '0')}${delimiter}${String(m).padStart(2, '0')}${delimiter}${y}`;
    }
    if (typeof dateStr === 'string' && /^\d{8}$/.test(dateStr)) {
        const y = dateStr.substring(0, 4);
        const m = dateStr.substring(4, 6);
        const d = dateStr.substring(6, 8);
        return `${d}${delimiter}${m}${delimiter}${y}`;
    }
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return String(dateStr);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}${delimiter}${month}${delimiter}${year}`;
};

export const formatDateDash = (dateStr: string | Date | null | undefined): string => {
    if (!dateStr) return "";
    if (typeof dateStr === 'string' && /^\d{4}-\d{2}-\d{2}/.test(dateStr)) {
        const [y, m, d] = dateStr.split('T')[0].split('-').map(Number);
        return `${String(d).padStart(2, '0')}-${String(m).padStart(2, '0')}-${y}`;
    }
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return String(dateStr);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
};

export const formatDateFull = (dateStr: string | Date | null | undefined): string => {
    if (!dateStr) return "";
    let date: Date;
    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    
    if (typeof dateStr === 'string') {
        if (/^\d{4}-\d{2}-\d{2}/.test(dateStr)) {
            const parts = dateStr.split('T')[0].split('-');
            const y = parseInt(parts[0]);
            const m = parseInt(parts[1]) - 1;
            const d = parseInt(parts[2]);
            date = new Date(y, m, d);
        } else {
            date = new Date(dateStr);
        }
    } else {
        date = dateStr;
    }
    
    if (isNaN(date.getTime())) return String(dateStr);
    const d = String(date.getDate()).padStart(2, '0');
    const m = months[date.getMonth()];
    const y = date.getFullYear();
    return `${d} ${m}, ${y}`;
};

export const formatTimeDisplay = (time: string | null | undefined): string => {
    if (!time) return "";
    const parts = time.split(':');
    if (parts.length < 2) return time;
    let h = parseInt(parts[0]);
    const m = parts[1];
    if (isNaN(h)) return time;
    const ampm = h >= 12 ? 'PM' : 'AM';
    h = h % 12 || 12;
    return `${String(h).padStart(2, '0')}:${m} ${ampm}`;
};

export const formatDateToCompactYYYYMMDD = (date: Date): string => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}${month}${day}`;
};

export const getCurrentTimeString = (): string => {
    const n = new Date();
    return `${String(n.getHours()).padStart(2, '0')}:${String(n.getMinutes()).padStart(2, '0')}`;
};

export const formatTimeHHMM = (date: Date = new Date()): string => {
    return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
};

export const formatAppointDateTime = (date: string, time: string): string => {
    if (!date) return "--";
    const d = date.length === 8
        ? `${date.slice(0, 4)}-${date.slice(4, 6)}-${date.slice(6, 8)}`
        : date;
    const t = time && time.length === 4
        ? `${time.slice(0, 2)}:${time.slice(2, 4)}`
        : (time || "");
    if (!t) {
        return formatDateDisplay(d);
    }
    const dt = new Date(`${d}T${t}`);
    if (isNaN(dt.getTime())) {
        return formatDateDisplay(d);
    }
    const dd = String(dt.getDate()).padStart(2, '0');
    const mm = String(dt.getMonth() + 1).padStart(2, '0');
    const yyyy = dt.getFullYear();
    const hh = dt.getHours();
    const min = String(dt.getMinutes()).padStart(2, '0');
    const ampm = hh >= 12 ? 'PM' : 'AM';
    const h12 = String(hh % 12 || 12).padStart(2, '0');
    return `${dd}/${mm}/${yyyy} ${h12}:${min} ${ampm}`;
};

export const getNowDateTime14 = (date: Date = new Date()): string => {
    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, '0');
    const dd = String(date.getDate()).padStart(2, '0');
    const hh = String(date.getHours()).padStart(2, '0');
    const min = String(date.getMinutes()).padStart(2, '0');
    const ss = String(date.getSeconds()).padStart(2, '0');
    return `${yyyy}${mm}${dd}${hh}${min}${ss}`;
};


