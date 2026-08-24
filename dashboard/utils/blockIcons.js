/**
 * blockIcons.js — the per-block icons used by the dashboard's Blocks toggle grid.
 *
 * Only this plugin's own block (`icon-list`) ships here, so the Pro blocks have no
 * local source to re-export an icon from. They are kept in this one file, in the
 * same shape as the Pro build (24x24 viewBox, `fill='currentColor'`), so both
 * dashboards render an identical grid.
 */

export const iconListIcon = <svg xmlns='http://www.w3.org/2000/svg' width={24} height={24} viewBox='0 0 24 24' fill='currentColor' aria-hidden='true'>
	<path d='M4.6 3.2 7.4 6l-2.8 2.8L1.8 6z' />
	<path d='M4.6 9.2 7.4 12l-2.8 2.8L1.8 12z' />
	<path d='M4.6 15.2 7.4 18l-2.8 2.8L1.8 18z' />
	<rect x='10' y='4.6' width='12.2' height='2.8' rx='1.4' />
	<rect x='10' y='10.6' width='12.2' height='2.8' rx='1.4' />
	<rect x='10' y='16.6' width='8.6' height='2.8' rx='1.4' />
</svg>;

export const animatedChecklistIcon = <svg xmlns='http://www.w3.org/2000/svg' width={24} height={24} viewBox='0 0 24 24' fill='currentColor' aria-hidden='true'>
	<path fillRule='evenodd' d='M1.6 6.4a4.4 4.4 0 1 0 8.8 0a4.4 4.4 0 1 0 -8.8 0zM8.62 4.3 5.5 8.02 3.4 5.92l1-1 1.15 1.15 2.1-2.52z' />
	<path fillRule='evenodd' d='M1.6 17.6a4.4 4.4 0 1 0 8.8 0a4.4 4.4 0 1 0 -8.8 0zM3.1 17.6a2.9 2.9 0 1 0 5.8 0a2.9 2.9 0 1 0 -5.8 0z' />
	<rect x='13' y='5' width='9.2' height='2.8' rx='1.4' />
	<rect x='13' y='16.2' width='9.2' height='2.8' rx='1.4' />
</svg>;

export const circularProgressIcon = <svg xmlns='http://www.w3.org/2000/svg' width={24} height={24} viewBox='0 0 24 24' fill='currentColor' aria-hidden='true'>
	<path d='M12 2.6a9.4 9.4 0 1 1-9.4 9.4h2.9A6.5 6.5 0 1 0 12 5.5z' />
	<circle cx='12' cy='12' r='2.5' />
	<circle cx='4.05' cy='12' r='1.45' />
</svg>;

export const faqAccordionIcon = <svg xmlns='http://www.w3.org/2000/svg' width={24} height={24} viewBox='0 0 24 24' fill='currentColor' aria-hidden='true'>
	<rect x='2' y='3.2' width='14.4' height='3.4' rx='1.7' />
	<path d='M18.2 3.9h4.4l-2.2 3z' />
	<rect x='4.4' y='9.2' width='13.2' height='1.9' rx='0.95' />
	<rect x='4.4' y='12.7' width='9.4' height='1.9' rx='0.95' />
	<rect x='2' y='17.4' width='14.4' height='3.4' rx='1.7' />
	<path d='M18.2 18.1h4.4l-2.2 3z' />
</svg>;

export const hexagonIconsIcon = <svg xmlns='http://www.w3.org/2000/svg' width={24} height={24} viewBox='0 0 24 24' fill='currentColor' aria-hidden='true'>
	<path d='M7.1 2.3L11.084 4.6v4.6L7.1 11.5L3.116 9.2v-4.6z' />
	<path d='M16.1 2.3L20.084 4.6v4.6L16.1 11.5L12.116 9.2v-4.6z' />
	<path d='M11.6 10L15.584 12.3v4.6L11.6 19.2L7.616 16.9v-4.6z' />
</svg>;

export const magazineListIcon = <svg xmlns='http://www.w3.org/2000/svg' width={24} height={24} viewBox='0 0 24 24' fill='currentColor' aria-hidden='true'>
	<rect x='8.4' y='2.2' width='7.2' height='2' rx='1' />
	<rect x='1.6' y='6' width='20.8' height='1.5' rx='0.75' />
	<rect x='1.6' y='9.6' width='14.4' height='2.9' rx='1.45' />
	<rect x='1.6' y='14.4' width='20.8' height='0.9' rx='0.45' />
	<rect x='1.6' y='17.2' width='17.6' height='2.9' rx='1.45' />
	<rect x='1.6' y='22' width='20.8' height='0.9' rx='0.45' />
</svg>;

export const minimalListIcon = <svg xmlns='http://www.w3.org/2000/svg' width={24} height={24} viewBox='0 0 24 24' fill='currentColor' aria-hidden='true'>
	<circle cx='3.4' cy='6' r='1.5' />
	<rect x='6.8' y='5.2' width='10.4' height='1.6' rx='0.8' />
	<path d='M19.4 4.1 22.8 6l-3.4 1.9z' />
	<circle cx='3.4' cy='12' r='1.5' />
	<rect x='6.8' y='11.2' width='14.6' height='1.6' rx='0.8' />
	<circle cx='3.4' cy='18' r='1.5' />
	<rect x='6.8' y='17.2' width='8.2' height='1.6' rx='0.8' />
</svg>;

export const processStepsIcon = <svg xmlns='http://www.w3.org/2000/svg' width={24} height={24} viewBox='0 0 24 24' fill='currentColor' aria-hidden='true'>
	<rect x='7.4' y='8.2' width='2.4' height='1.6' rx='0.8' />
	<rect x='14.2' y='8.2' width='2.4' height='1.6' rx='0.8' />
	<circle cx='4.6' cy='9' r='2.8' />
	<circle cx='12' cy='9' r='2.8' />
	<path fillRule='evenodd' d='M16.6 9a2.8 2.8 0 1 0 5.6 0a2.8 2.8 0 1 0 -5.6 0zM17.9 9a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0z' />
	<rect x='1.8' y='15' width='5.6' height='1.8' rx='0.9' />
	<rect x='9.2' y='15' width='5.6' height='1.8' rx='0.9' />
	<rect x='16.6' y='15' width='5.6' height='1.8' rx='0.9' />
	<rect x='1.8' y='18.6' width='3.8' height='1.8' rx='0.9' />
	<rect x='9.2' y='18.6' width='3.8' height='1.8' rx='0.9' />
	<rect x='16.6' y='18.6' width='3.8' height='1.8' rx='0.9' />
</svg>;

export const serviceCardsIcon = <svg xmlns='http://www.w3.org/2000/svg' width={24} height={24} viewBox='0 0 24 24' fill='currentColor' aria-hidden='true'>
	<path fillRule='evenodd' d='M4.4 2.2h4.6a2.2 2.2 0 0 1 2.2 2.2v4.6a2.2 2.2 0 0 1 -2.2 2.2h-4.6a2.2 2.2 0 0 1 -2.2 -2.2v-4.6a2.2 2.2 0 0 1 2.2 -2.2zM3.8 5.2a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0 -2.8 0zM3.8 7.9h5.6v0.95h-5.6zM3.8 9.4h3.4v0.95h-3.4z' />
	<path fillRule='evenodd' d='M15 2.2h4.6a2.2 2.2 0 0 1 2.2 2.2v4.6a2.2 2.2 0 0 1 -2.2 2.2h-4.6a2.2 2.2 0 0 1 -2.2 -2.2v-4.6a2.2 2.2 0 0 1 2.2 -2.2zM14.4 5.2a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0 -2.8 0zM14.4 7.9h5.6v0.95h-5.6zM14.4 9.4h3.4v0.95h-3.4z' />
	<path fillRule='evenodd' d='M4.4 12.8h4.6a2.2 2.2 0 0 1 2.2 2.2v4.6a2.2 2.2 0 0 1 -2.2 2.2h-4.6a2.2 2.2 0 0 1 -2.2 -2.2v-4.6a2.2 2.2 0 0 1 2.2 -2.2zM3.8 15.8a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0 -2.8 0zM3.8 18.5h5.6v0.95h-5.6zM3.8 20h3.4v0.95h-3.4z' />
	<path fillRule='evenodd' d='M15 12.8h4.6a2.2 2.2 0 0 1 2.2 2.2v4.6a2.2 2.2 0 0 1 -2.2 2.2h-4.6a2.2 2.2 0 0 1 -2.2 -2.2v-4.6a2.2 2.2 0 0 1 2.2 -2.2zM14.4 15.8a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0 -2.8 0zM14.4 18.5h5.6v0.95h-5.6zM14.4 20h3.4v0.95h-3.4z' />
</svg>;

export const terminalListIcon = <svg xmlns='http://www.w3.org/2000/svg' width={24} height={24} viewBox='0 0 24 24' fill='currentColor' aria-hidden='true'>
	<path fillRule='evenodd' d='M4.6 3.4h14.8a2.8 2.8 0 0 1 2.8 2.8v11.6a2.8 2.8 0 0 1 -2.8 2.8h-14.8a2.8 2.8 0 0 1 -2.8 -2.8v-11.6a2.8 2.8 0 0 1 2.8 -2.8zM4.45 7.1a0.95 0.95 0 1 0 1.9 0a0.95 0.95 0 1 0 -1.9 0zM7.35 7.1a0.95 0.95 0 1 0 1.9 0a0.95 0.95 0 1 0 -1.9 0zM10.25 7.1a0.95 0.95 0 1 0 1.9 0a0.95 0.95 0 1 0 -1.9 0zM5.5 11.3 8.9 13.4 5.5 15.5zM10.6 12.4h7.6v1.6h-7.6zM5.5 16.9h9.8v1.6h-9.8z' />
</svg>;

export const verticalTimelineIcon = <svg xmlns='http://www.w3.org/2000/svg' width={24} height={24} viewBox='0 0 24 24' fill='currentColor' aria-hidden='true'>
	<rect x='5.25' y='9.6' width='1.5' height='4.8' rx='0.75' />
	<circle cx='6' cy='6.2' r='3.1' />
	<path fillRule='evenodd' d='M2.9 17.8a3.1 3.1 0 1 0 6.2 0a3.1 3.1 0 1 0 -6.2 0zM4.3 17.8a1.7 1.7 0 1 0 3.4 0a1.7 1.7 0 1 0 -3.4 0z' />
	<path fillRule='evenodd' d='M13.2 3h7.2a1.8 1.8 0 0 1 1.8 1.8v2.8a1.8 1.8 0 0 1 -1.8 1.8h-7.2a1.8 1.8 0 0 1 -1.8 -1.8v-2.8a1.8 1.8 0 0 1 1.8 -1.8zM13.4 4.4h6.8a0.6 0.6 0 0 1 0.6 0.6v2.4a0.6 0.6 0 0 1 -0.6 0.6h-6.8a0.6 0.6 0 0 1 -0.6 -0.6v-2.4a0.6 0.6 0 0 1 0.6 -0.6z' />
	<path fillRule='evenodd' d='M13.2 14.6h7.2a1.8 1.8 0 0 1 1.8 1.8v2.8a1.8 1.8 0 0 1 -1.8 1.8h-7.2a1.8 1.8 0 0 1 -1.8 -1.8v-2.8a1.8 1.8 0 0 1 1.8 -1.8zM13.4 16h6.8a0.6 0.6 0 0 1 0.6 0.6v2.4a0.6 0.6 0 0 1 -0.6 0.6h-6.8a0.6 0.6 0 0 1 -0.6 -0.6v-2.4a0.6 0.6 0 0 1 0.6 -0.6z' />
</svg>;

export const zigzagListIcon = <svg xmlns='http://www.w3.org/2000/svg' width={24} height={24} viewBox='0 0 24 24' fill='currentColor' aria-hidden='true'>
	<path fillRule='evenodd' d='M3.8 2.6h8.6a2 2 0 0 1 2 2v2.8a2 2 0 0 1 -2 2h-8.6a2 2 0 0 1 -2 -2v-2.8a2 2 0 0 1 2 -2zM3.9 4.1h8.4a0.6 0.6 0 0 1 0.6 0.6v2.6a0.6 0.6 0 0 1 -0.6 0.6h-8.4a0.6 0.6 0 0 1 -0.6 -0.6v-2.6a0.6 0.6 0 0 1 0.6 -0.6z' />
	<path fillRule='evenodd' d='M11.6 14.6h8.6a2 2 0 0 1 2 2v2.8a2 2 0 0 1 -2 2h-8.6a2 2 0 0 1 -2 -2v-2.8a2 2 0 0 1 2 -2zM11.7 16.1h8.4a0.6 0.6 0 0 1 0.6 0.6v2.6a0.6 0.6 0 0 1 -0.6 0.6h-8.4a0.6 0.6 0 0 1 -0.6 -0.6v-2.6a0.6 0.6 0 0 1 0.6 -0.6z' />
	<circle cx='9' cy='11' r='1.1' />
	<circle cx='12' cy='12.1' r='1.1' />
	<circle cx='15' cy='13.2' r='1.1' />
</svg>;
