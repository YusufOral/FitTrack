import { kaloriHesapla, hizHesapla } from './calculations.js';
export function activityValues({ type, steps, duration, distance, date }) {
 const s = Number(steps), t = Number(duration), d = Number(String(distance).replace(',', '.'));
 if (!['Yürüyüş', 'Koşu', 'Bisiklet'].includes(type)) throw new Error('Aktivite türünü seçin.');
 if (!Number.isInteger(s) || s < 0 || s > 100000) throw new Error('Adım 0–100000 arasında tam sayı olmalıdır.');
 if (!Number.isFinite(t) || t <= 0 || t > 86400) throw new Error('Süre 0 saniyeden büyük, en fazla 24 saat olmalıdır.');
 if (!Number.isFinite(d) || d < 0 || d > 2000) throw new Error('Geçerli bir mesafe girin (0–2000 km).');
 const parsed = new Date(date+'T12:00:00');
 if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(parsed.getTime()) || parsed.getDate() !== Number(date.slice(8))) throw new Error('Geçerli tarih girin (YYYY-AA-GG).');
 return { type, steps: type === 'Bisiklet' ? 0 : s, duration: Math.round(t), distance: d, date, calories: kaloriHesapla(type,t), speed: hizHesapla(d,t) };
}