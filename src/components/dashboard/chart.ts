import { daily, format, type Period, type Series } from '../../data/admin';
import { dayText } from '../../data/dates';

const edge = { top: 12, right: 24, bottom: 30, left: 46 };

const measure = (series: Series, period: Period, width: number, height = 264) => {
  const values = daily[series].slice(-period);
  const steps = [5, 10, 20, 50, 100, 200, 500, 1000, 2000];
  const step = steps.find((size) => Math.max(...values) / size <= 8) ?? 5000;
  const top = Math.ceil(Math.max(...values) / step) * step;
  const x = (index: number) => edge.left + (index / (values.length - 1)) * (width - edge.left - edge.right);
  const y = (value: number) => edge.top + (1 - value / top) * (height - edge.top - edge.bottom);
  return { values, step, top, x, y, day: (index: number) => dayText(index + 1 - values.length, 'day') };
};

/** The chart as SVG text, so the page is drawn before any script runs and can be redrawn at any width. */
export const chartSvg = (series: Series, period: Period, width: number, height = 264) => {
  const { values, step, top, x, y, day } = measure(series, period, width, height);
  const line = values.map((value, index) => {
    if (!index) return `M${x(0)} ${y(value)}`;
    const middle = (x(index - 1) + x(index)) / 2;
    return `C${middle} ${y(values[index - 1])} ${middle} ${y(value)} ${x(index)} ${y(value)}`;
  }).join('');
  const last = values.length - 1;
  const every = Math.ceil(68 / ((x(last) - x(0)) / last));
  const ticks = Array.from({ length: top / step + 1 }, (_, index) => index * step);
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" aria-hidden="true">
    ${ticks.map((tick) => `<path class="grid" d="M${edge.left} ${y(tick)}H${width - edge.right}"/><text x="${edge.left - 10}" y="${y(tick) + 4}" text-anchor="end">${series === 'value' && tick ? `$${tick / 1000}k` : tick}</text>`).join('')}
    ${values.map((_, index) => ((last - index) % every ? '' : `<path class="grid" d="M${x(index)} ${edge.top}V${y(0)}"/><text x="${x(index)}" y="${height - 6}" text-anchor="middle">${day(index)}</text>`)).join('')}
    <defs><linearGradient id="chart-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="fill-top"/><stop offset="1" class="fill-bottom"/></linearGradient></defs>
    <path class="area" d="${line}V${y(0)}H${x(0)}Z"/><path class="line" d="${line}"/>
    <path class="cross" d=""/><circle class="dot" cx="${x(last)}" cy="${y(values[last])}" r="5"/>
  </svg>`;
};

export const chartRows = (series: Series, period: Period) => {
  const { values, day } = measure(series, period, 600);
  return values.map((value, index) => `<tr><th scope="row">${day(index)}</th><td>${format[series](value)}</td></tr>`).join('');
};

/** Draw into the host and follow the pointer or the arrow keys with the day and its number. */
export const bookingChart = (host: HTMLElement, tip: HTMLElement, table: HTMLElement) => {
  let series: Series = 'bookings';
  let period: Period = 30;
  let active = -1;
  const tall = () => parseFloat(getComputedStyle(host).getPropertyValue('--chart-height')) || 264;

  const point = (index: number) => {
    const { values, x, y, day } = measure(series, period, host.clientWidth, tall());
    active = index;
    const at = index < 0 ? values.length - 1 : index;
    host.querySelector('.cross')?.setAttribute('d', index < 0 ? '' : `M${x(at)} ${edge.top}V${y(0)}`);
    const dot = host.querySelector('.dot');
    dot?.setAttribute('cx', String(x(at)));
    dot?.setAttribute('cy', String(y(values[at])));
    tip.hidden = index < 0;
    if (index < 0) return;
    tip.querySelector('strong')!.textContent = `${format[series](values[at])}${series === 'bookings' ? ' bookings' : ''}`;
    tip.querySelector('span')!.textContent = day(at);
    const half = tip.offsetWidth / 2;
    tip.style.left = `${Math.min(Math.max(x(at), half), host.clientWidth - half)}px`;
    tip.style.top = `${Math.max(y(values[at]) - tip.offsetHeight - 14, -8)}px`;
  };
  const draw = () => {
    host.querySelector('svg')?.remove();
    host.insertAdjacentHTML('afterbegin', chartSvg(series, period, host.clientWidth, tall()));
    table.innerHTML = chartRows(series, period);
    point(-1);
  };

  host.addEventListener('pointermove', (event) => {
    const box = host.getBoundingClientRect();
    const zoom = 'currentCSSZoom' in host ? 1 : parseFloat(getComputedStyle(host).getPropertyValue('--dash-zoom')) || 1;
    const left = ((event.clientX / zoom - box.left) / box.width) * host.clientWidth;
    const share = (left - edge.left) / (host.clientWidth - edge.left - edge.right);
    point(Math.round(Math.min(Math.max(share, 0), 1) * (period - 1)));
  });
  host.addEventListener('pointerleave', () => point(-1));
  host.addEventListener('blur', () => point(-1));
  host.addEventListener('keydown', (event) => {
    const move = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!move) return;
    event.preventDefault();
    point(Math.min(Math.max((active < 0 ? period - 1 : active) + (active < 0 ? 0 : move), 0), period - 1));
  });
  new ResizeObserver(draw).observe(host);

  return { show: (next: { series?: Series; period?: Period }) => { series = next.series ?? series; period = next.period ?? period; draw(); } };
};
