/**
 * blocks.js — the block list handed to bpl-tools' Admin/Blocks toggle grid.
 *
 * Mirrors the registry in the Pro build (src/utils/blocks.js there) so the two
 * dashboards show the same grid in the same order.
 *
 * `name` is the block's folder name in the Pro build, which is exactly what gets
 * stored in the `ilbBlocks` option and read back by the AJAX handler.
 *
 * The two flags are all that decide how a card behaves:
 *   required  — `icon-list` is this plugin's own block, the one every existing post
 *               and shortcode already contains, so its toggle is locked ON.
 *   isPremium — every other block only ships with Pro. Admin/Blocks renders those
 *               with a Pro badge and a locked, OFF toggle, so they cannot be
 *               switched on from the free build.
 *
 * `demo` points at the block's live demo page on bblockswp.com. bpl-tools'
 * Admin/Blocks renders the demo action icon beside the On/Off toggle only when
 * `demo` is truthy, so every card gets one. The slugs follow the site's
 * `icon-list-block-<block name>` pattern, except where the published page spells it
 * differently (`hexagon-icon` -> `hexagon-icons`, `mininal-list` -> `minimal-list`);
 * `icon-list` itself has no single-style page, so it points at the plugin's demo
 * hub, the same link the Demos tab uses.
 *
 * No `docs` key is set on purpose: Admin/Blocks renders the documentation action
 * icon only when `docs` is truthy, so omitting it keeps that icon off the cards.
 */

import {
	iconListIcon,
	animatedChecklistIcon,
	circularProgressIcon,
	faqAccordionIcon,
	hexagonIconsIcon,
	magazineListIcon,
	minimalListIcon,
	processStepsIcon,
	serviceCardsIcon,
	terminalListIcon,
	verticalTimelineIcon,
	zigzagListIcon,
} from './blockIcons';

const demoLink = 'https://bblockswp.com/demo';

export default [
	{
		name: 'icon-list',
		title: 'Icon List',
		icon: iconListIcon,
		demo: `${demoLink}/icon-list-block-default/`,
		isPremium: false,
		required: true,
		status: 'published',
	},
	{
		name: 'animated-checklist',
		title: 'Animated Checklist',
		icon: animatedChecklistIcon,
		demo: `${demoLink}/icon-list-block-animated-checklist/`,
		isPremium: true,
		required: false,
		status: 'published',
	},
	{
		name: 'circular-progress',
		title: 'Circular Progress',
		icon: circularProgressIcon,
		demo: `${demoLink}/icon-list-block-circular-progress/`,
		isPremium: true,
		required: false,
		status: 'published',
	},
	{
		name: 'faq-accordion',
		title: 'FAQ Accordion',
		icon: faqAccordionIcon,
		demo: `${demoLink}/icon-list-block-faq-accordion/`,
		isPremium: true,
		required: false,
		status: 'published',
	},
	{
		name: 'hexagon-icon',
		title: 'Hexagon Icons',
		icon: hexagonIconsIcon,
		demo: `${demoLink}/icon-list-block-hexagon-icons/`,
		isPremium: true,
		required: false,
		status: 'published',
	},
	{
		name: 'magazine-list',
		title: 'Magazine List',
		icon: magazineListIcon,
		demo: `${demoLink}/icon-list-block-magazine-list/`,
		isPremium: true,
		required: false,
		status: 'published',
	},
	{
		name: 'mininal-list',
		title: 'Minimal List',
		icon: minimalListIcon,
		demo: `${demoLink}/icon-list-block-minimal-list/`,
		isPremium: true,
		required: false,
		status: 'published',
	},
	{
		name: 'process-steps',
		title: 'Process Steps',
		icon: processStepsIcon,
		demo: `${demoLink}/icon-list-block-process-steps/`,
		isPremium: true,
		required: false,
		status: 'published',
	},
	{
		name: 'service-cards',
		title: 'Service Cards',
		icon: serviceCardsIcon,
		demo: `${demoLink}/icon-list-block-service-cards/`,
		isPremium: true,
		required: false,
		status: 'published',
	},
	{
		name: 'terminal-list',
		title: 'Terminal List',
		icon: terminalListIcon,
		demo: `${demoLink}/icon-list-block-terminal-list/`,
		isPremium: true,
		required: false,
		status: 'published',
	},
	{
		name: 'vertical-timeline',
		title: 'Vertical Timeline',
		icon: verticalTimelineIcon,
		demo: `${demoLink}/icon-list-block-vertical-timeline/`,
		isPremium: true,
		required: false,
		status: 'published',
	},
	{
		name: 'zigzag-list',
		title: 'Zigzag List',
		icon: zigzagListIcon,
		demo: `${demoLink}/icon-list-block-zigzag-list/`,
		isPremium: true,
		required: false,
		status: 'published',
	},
];
