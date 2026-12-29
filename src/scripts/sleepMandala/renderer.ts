import logo from '../../../public/images/nubo-horizontal.svg?raw';
import type { SleepSession } from './import';
import type { AgePeriod } from './periods';

// ImprintPalette.swift mixes in Apple's Generic RGB, then ImprintRenderer.swift
// paints into an sRGB bitmap. Convert after mixing, including for the swatches.
// Matrix columns are the Generic RGB primaries converted by Core Graphics
// into extended linear sRGB. Generic RGB has a 1.8 transfer exponent.
function color(a: string, b = a, ratio = 0) {
  const [r, g, blue] = [1, 3, 5].map(i => {
    const from = parseInt(a.slice(i, i + 2), 16);
    const to = parseInt(b.slice(i, i + 2), 16);
    return ((from + (to - from) * ratio) / 255) ** 1.8;
  });
  const linear = [
    1.025242 * r - 0.026545 * g + 0.001304 * blue,
    0.019401 * r + 0.948009 * g + 0.032590 * blue,
    -0.001762 * r - 0.001434 * g + 1.003197 * blue,
  ];
  return '#' + linear.map(value => {
    const srgb = value <= 0.0031308 ? 12.92 * value : 1.055 * value ** (1 / 2.4) - 0.055;
    return Math.round(255 * Math.max(0, Math.min(1, srgb))).toString(16).padStart(2, '0');
  }).join('');
}

function tone<T extends string>(id: T, paper: string, ink: string, primary: string, secondary: string, accent: string, gold: string) {
  return {
    id, name: id[0].toUpperCase() + id.slice(1),
    paper: color(paper), ink: color(ink), gold: color(gold),
    primary: color(primary), secondary: color(secondary), accent: color(accent),
    guide: color(paper, ink, 0.22), muted: color(ink, paper, 0.21), focus: color(paper, gold, 0.17),
    band: (phase: number) => phase < 0.5 ? color(primary, secondary, phase * 2)
      : color(secondary, accent, (phase - 0.5) * 2),
  };
}

export const palettes = [
  tone('midnight', '#112E42', '#FFF3D8', '#F0CC8B', '#FA8A69', '#82C9C5', '#E8B96F'),
  tone('garden', '#FBF8EC', '#193F36', '#226155', '#CA5739', '#E39851', '#B47A2E'),
  tone('harbor', '#FAF3E2', '#183459', '#246485', '#D75739', '#30857A', '#CE8D28'),
  tone('petal', '#FFF0E9', '#522940', '#92455D', '#C95D52', '#875486', '#C28445'),
  tone('saffron', '#FFF9E9', '#173844', '#207974', '#D55030', '#DE852B', '#F3BA48'),
  tone('dusk', '#F6F1FC', '#393460', '#635796', '#BC5069', '#507795', '#AB793E'),
  tone('mist', '#EDF5F7', '#183653', '#31528B', '#37868E', '#7166A0', '#AB7846'),
  tone('grove', '#173B32', '#FFF5DD', '#93D2AC', '#F5B17D', '#D6DC83', '#E8BE63'),
  tone('plum', '#40233F', '#FFF0E9', '#F198AE', '#F6C380', '#BDACF0', '#E6AD75'),
];

export type Palette = typeof palettes[number]['id'];

export interface MandalaOptions {
  palette?: Palette;
  center?: AgePeriod['center'];
  title?: string;
  name?: string;
  showDates?: boolean;
  showStats?: boolean;
  highlight?: number; // Zero-based index in the selected period.
}

export interface MandalaDay {
  date: number;
  next: number;
  marks: SleepSession[];
}

export interface MandalaData {
  days: MandalaDay[];
  loggedDays: number;
  duration: number;
  hasShortSleep: boolean;
}

const shortSleep = 15 * 60_000;

// Dates and durations are milliseconds throughout. As in ImprintHistory.swift,
// union overlapping or touching intervals before splitting at local midnight.
// Both selected dates are inclusive. Each sleep interval excludes its end.
export function prepareMandala(sessions: readonly SleepSession[], start: number, end: number): MandalaData {
  const first = new Date(start).setHours(0, 0, 0, 0);
  const limit = new Date(end).setHours(24, 0, 0, 0);
  if (!(first < limit)) throw new RangeError('Choose a valid date range.');

  const stretches: SleepSession[] = [];
  const selected = sessions.filter(s => s.start < limit && s.end > first && s.start < s.end);
  for (const session of selected.sort((a, b) => a.start - b.start)) {
    const previous = stretches.at(-1);
    if (previous && previous.end >= session.start) {
      previous.end = Math.max(previous.end, session.end);
    } else {
      stretches.push({ start: session.start, end: session.end });
    }
  }

  const days: MandalaDay[] = [];
  let duration = 0;
  let loggedDays = 0;
  let hasShortSleep = false;
  let cursor = 0;
  let date = first;
  while (date < limit) {
    const next = new Date(date).setHours(24, 0, 0, 0);
    const marks: SleepSession[] = [];
    while (cursor < stretches.length && stretches[cursor].start < next) {
      const stretch = stretches[cursor];
      const start = Math.max(stretch.start, date);
      const end = Math.min(stretch.end, next);
      marks.push({ start, end });
      duration += end - start;
      if (end - start < shortSleep) hasShortSleep = true;
      if (stretch.end > next) break;
      cursor++;
    }
    if (marks.length) loggedDays++;
    days.push({ date, next, marks });
    date = next;
  }
  return { days, loggedDays, duration, hasShortSleep };
}

export function formatDuration(ms: number) {
  const minutes = Math.floor(ms / 60_000);
  const hours = Math.floor(minutes / 60);
  if (!minutes) return Math.floor(ms / 1000) + 's';
  return [hours && hours + 'h', minutes % 60 && (minutes % 60) + 'm'].filter(Boolean).join(' ');
}

// Bundle the same local vector signature as the site, so it's present even
// when the parent saves immediately. The CSV is never interpreted as markup.
let signature: Path2D | undefined;
function signaturePath() {
  if (signature) return signature;
  const svg = new DOMParser().parseFromString(logo, 'image/svg+xml');
  const path = new Path2D();
  svg.querySelectorAll('path').forEach(part => {
    path.addPath(new Path2D(part.getAttribute('d')!), part.transform.baseVal.consolidate()?.matrix);
  });
  signature = path;
  return path;
}

const tau = 2 * Math.PI;
const inner = 88;
const outer = 352;
const labelRadius = outer + 44;
const serif = 'Baskerville, Georgia, serif';

function polar(radius: number, angle: number): [number, number] {
  return [500 + radius * Math.cos(angle), 455 + radius * Math.sin(angle)];
}

// SleepMandala.swift and ImprintCanvas.swift use a 1000 × 1250 artboard.
// Draw once at the iOS PNG resolution so preview and file share every pixel.
export function drawMandala(canvas: HTMLCanvasElement, data: MandalaData, options: MandalaOptions = {}) {
  canvas.width = 1280;
  canvas.height = 1600;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Canvas is unavailable.');
  const ctx = context;
  ctx.scale(canvas.width / 1000, canvas.width / 1000);
  ctx.lineCap = ctx.lineJoin = 'round';
  const c = palettes.find(tone => tone.id === options.palette) ?? palettes[0];
  const { guide, muted } = c;
  ctx.fillStyle = c.paper;
  ctx.fillRect(0, 0, 1000, 1250);

  function stroke(color: string, width: number) {
    ctx.lineWidth = width;
    ctx.strokeStyle = color;
    ctx.stroke();
  }

  function arc(r: number, a: number, b: number, color: string, width: number) {
    ctx.beginPath();
    ctx.arc(500, 455, r, a, b);
    stroke(color, width);
  }

  function dot(r: number, angle: number, size: number) {
    ctx.beginPath();
    ctx.arc(...polar(r, angle), size, 0, tau);
    ctx.fillStyle = c.ink;
    ctx.fill();
  }

  function sector(from: number, to: number, a: number, b: number, fill: string) {
    ctx.beginPath();
    ctx.arc(500, 455, to, a, b);
    ctx.arc(500, 455, from, b, a, true);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
  }

  // Match Core Text's optical centering and uniform shrink-to-fit.
  function text(value: string, x: number, y: number, font: string, color = c.ink, width = 890, spacing = 0) {
    ctx.save();
    ctx.font = font;
    ctx.letterSpacing = spacing + 'px';
    const metrics = ctx.measureText(value);
    const bounds = metrics.actualBoundingBoxLeft + metrics.actualBoundingBoxRight;
    const scale = Math.min(1, width / Math.max(bounds, 1));
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.fillStyle = color;
    ctx.fillText(value, (metrics.actualBoundingBoxLeft - metrics.actualBoundingBoxRight) / 2,
      (metrics.actualBoundingBoxAscent - metrics.actualBoundingBoxDescent) / 2);
    ctx.restore();
  }

  const count = data.days.length;
  const step = tau / count;
  const gap = Math.min(0.011, step * 0.065);
  const dense = count > 31;
  const stride = dense ? 7 * Math.ceil(count / (7 * 28)) : 1;
  const { highlight } = options;
  arc(outer + 7, 0, tau, c.gold, 2);
  arc(inner - 6, 0, tau, c.gold, 1.7);
  data.days.forEach(({ date, next, marks }, i) => {
    const a = i * step - Math.PI / 2;
    const b = a + step;
    const mid = a + step / 2;
    const focus = i === highlight;
    if (focus) {
      sector(inner, outer, a, b, c.focus);
      stroke(c.gold, Math.min(2, inner * step * 0.5));
    }
    ctx.beginPath();
    ctx.moveTo(...polar(inner, a));
    ctx.lineTo(...polar(outer, a));
    stroke(guide, Math.min(1.1, inner * step * 0.25));
    if (i > 0 && i % stride === 0) {
      ctx.beginPath();
      ctx.moveTo(...polar(outer + 7, a));
      ctx.lineTo(...polar(outer + (dense ? 12 : 19), a));
      stroke(c.gold, 1.7);
    }

    // Every ray remains visible. On long dials label weeks, keeping
    // the space on either side of a highlighted day clear.
    const distance = highlight === undefined ? 0 : Math.abs(highlight - i);
    const nearFocus = highlight !== undefined && Math.min(distance, count - distance) * step * labelRadius < 76;
    if (focus || !dense || ((i + 1) % stride === 0 && !nearFocus)) {
      if (focus) dot(labelRadius, mid, dense ? 24 : 22);
      text(String(i + 1), ...polar(labelRadius, mid), '700 24px system-ui', focus ? c.paper : c.ink, 40);
    }
    if (marks.length) {
      if (data.loggedDays < count) arc(outer + 7, a + gap, b - gap, c.gold, Math.min(5.5, outer * step * 0.5));
      dot(outer + 16, mid, Math.min(5, outer * step * 0.35));
    }

    // Local six-hour guides move on 23- and 25-hour days. Keep exact
    // elapsed time for each sleep, including the repeated hour in fall.
    const fraction = (time: number) => (time - date) / (next - date);
    const radius = (time: number) => inner + fraction(time) * (outer - inner);
    for (const hour of [0, 6, 12, 18, 24]) {
      const time = new Date(date).setHours(hour, 0, 0, 0);
      arc(radius(time), a, b, guide, 1.15);
    }
    marks.forEach(({ start, end }, j) => {
      const r1 = radius(start);
      const r2 = radius(end);
      const phase = fraction((start + end) / 2);
      sector(r1, r2, a + gap, b - gap, c.band(phase));

      // Give thin bands a separate diamond without extending sleep.
      if (end - start < shortSleep) {
        const previous = j === 0 ? inner - 16 : radius(marks[j - 1].end);
        const following = j + 1 < marks.length ? radius(marks[j + 1].start) : outer + 16;
        const r = (r1 + r2) / 2;
        const side = Math.min(7, r1 * step * 0.4, (r - previous) * 0.48, (following - r) * 0.48) * Math.SQRT2;
        ctx.save();
        ctx.translate(...polar(r, mid));
        ctx.rotate(mid + Math.PI / 4);
        ctx.fillStyle = c.ink;
        ctx.fillRect(-side / 2, -side / 2, side, side);
        ctx.restore();
      }
    });
  });

  ctx.fillStyle = c.gold;
  ctx.fill(new Path2D(dense ? 'M490 93H510L500 101Z' : 'M490 64H510L500 89Z'));
  ctx.lineWidth = 3.5;
  ctx.strokeStyle = c.gold;
  ctx.stroke(new Path2D('M496 24Q532 24 564 29L552 19M564 29L550 36'));
  if (options.center) {
    text(options.center.unit.toUpperCase(), 500, 421, '700 21px system-ui', muted, 116, 2);
    text(options.center.value, 500, 474, '600 72px ' + serif, c.ink, 128);
  } else {
    text(String(count), 500, 439, '600 72px ' + serif, c.ink, 126);
    text(count === 1 ? 'DAY' : 'DAYS', 500, 490, '700 19px system-ui', muted, 118, 3);
  }

  const dates = options.showDates
    ? new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' }).formatRange(data.days[0].date, data.days[count - 1].date)
    : '';
  const name = options.name?.trim();
  const details = [dates, options.showStats ? formatDuration(data.duration) + ' of sleep logged' : '']
    .filter(Boolean).join('  ·  ');
  const y = 1020 - (name ? 45 : 0) - (details ? 34 : 0);
  const title = options.title?.trim() || 'Sleep Mandala';
  ctx.font = '600 78px ' + serif;
  if (ctx.measureText(title).width < 886 * 1.6) {
    text(title, 500, y, ctx.font, c.ink, 886, -1);
  } else {
    const letters = Array.from(title);
    const middle = Math.floor(letters.length / 2);
    const breaks = letters.flatMap((letter, i) => /\s/.test(letter) ? [i] : []);
    const split = breaks.sort((a, b) => Math.abs(middle - a) - Math.abs(middle - b))[0] ?? middle;
    text(letters.slice(0, split).join('').trim(), 500, y - 25, '600 44px ' + serif, c.ink, 886);
    text(letters.slice(split).join('').trim(), 500, y + 25, '600 44px ' + serif, c.ink, 886);
  }
  if (name) text(name, 500, y + 94, 'italic 58px ' + serif, c.ink, 880);
  if (details) text(details, 500, y + (name ? 162 : 82), '600 28px system-ui', muted, 890, 1);

  ctx.save();
  const scale = 138 / 158.8351;
  ctx.translate(500 - 69, 1250 - 46 - 36.8 * scale);
  ctx.scale(scale, scale);
  ctx.fillStyle = c.ink;
  ctx.fill(signaturePath(), 'evenodd');
  ctx.restore();
}

export function mandalaPNG(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('Unable to save this image.')), 'image/png');
  });
}
