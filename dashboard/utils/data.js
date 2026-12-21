import { __ } from '@wordpress/i18n';

import pluginIcon from '../images/icon-128x128.png';
import pluginThumbnail from '../images/icon.svg';

const slug = "icon-list-block";

export const dashboardInfo = (info) => {
  const { version, adminUrl = '', googleFonts = false, googleFontsNonce = '' } = info;

  return {
    name: __('Icon List Block', 'icon-list-block'),
    displayName: __('Icon List Block - Add Icon-Based Lists with Custom Styles', 'icon-list-block'),
    description:
      __("Create clean and customizable icon-based lists to highlight features, services, or key information. Fully compatible with the Full Site Editor and requires no external block libraries.", 'icon-list-block'),
    slug,
    version,
    displayOurPlugins: false,
    // Bundled with the plugin (dashboard/images), so the dashboard loads nothing from WordPress.org.
    media: {
      logo: pluginIcon,
      thumbnail: pluginThumbnail,
    },
    pages: {
      org: `https://wordpress.org/plugins/${slug}/`,
      landing: `https://bplugins.com/products/${slug}/`,
      docs: `https://bplugins.com/docs/${slug}/`,
      pricing: `https://bplugins.com/products/${slug}/pricing`,
    },
    freemius: {
      product_id: 17174,
      plan_id: 28639,
      public_key: 'pk_51f816736288458da2dd37c719fd3'
    },

    adminUrl,
    googleFonts,
    googleFontsNonce,
    startButton: {
      label: __('Start Now', 'icon-list-block'),
      url: `${adminUrl}post-new.php?post_type=icon-list-block`
    }
  }
}

export const welcomeInfo = (adminUrl = '') => ({
  // Hero card keyword chips
  keywords: [__('Icon Lists', 'icon-list-block'), __('Shortcode', 'icon-list-block'), __('Custom Styles', 'icon-list-block')],
  keywordsLabel: __('Features', 'icon-list-block'),

  // Getting Started tabbed steps
  gettingStarted: {
    tabs: [
      {
        key: 'gutenberg',
        label: 'Gutenberg',
        steps: [
          {
            num: 1,
            title: 'Add the Block',
            body: 'Open the block editor. Click <strong>+</strong> or type <strong>/Icon List</strong>.',
            link: { url: `${adminUrl}post-new.php`, label: 'Open Editor' },
          },
          {
            num: 2,
            title: 'Add List Items',
            body: __('Add your items with icons, text and links.', 'icon-list-block'),
          },
          {
            num: 3,
            title: 'Style the Card',
            body: 'Set the width, background, padding, border and shadow of the list card.',
          },
          {
            num: 4,
            title: 'Style & Publish',
            body: 'Adjust colors, typography, and spacing, then publish.',
          },
        ],
      },
      {
        key: 'shortcode',
        label: 'Shortcode',
        steps: [
          {
            num: 1,
            title: 'Create an Icon List',
            body: 'Go to <strong>Icon List</strong> in your admin menu and click <strong>Add New</strong>.',
            link: { url: `${adminUrl}post-new.php?post_type=icon-list-block`, label: 'Add New' },
          },
          {
            num: 2,
            title: 'Build & Publish',
            body: 'Configure your list and <strong>Publish</strong> the post.',
          },
          {
            num: 3,
            title: 'Copy the Shortcode',
            body: 'Go to <strong>Icon List -> All Items</strong> to find and copy the shortcode (e.g. <code>[icon-list id="123"]</code>).',
            link: { url: `${adminUrl}edit.php?post_type=icon-list-block`, label: 'All Items' },
          },
          {
            num: 4,
            title: 'Paste & Display',
            body: 'Paste the shortcode into any post, page, widget, or page builder layout.',
          },
        ],
      },
      {
        key: 'elementor',
        label: 'Elementor',
        steps: [
          {
            num: 1,
            title: 'Create an Icon List',
            body: 'Go to <strong>Icon List -> Add New</strong> to build and publish, then copy its shortcode.',
            link: { url: `${adminUrl}post-new.php?post_type=icon-list-block`, label: 'Add New' },
          },
          {
            num: 2,
            title: 'Edit with Elementor',
            body: 'Open any post or page in the <strong>Elementor</strong> editor.',
          },
          {
            num: 3,
            title: 'Add Shortcode Widget',
            body: 'Search for the <strong>Shortcode</strong> widget in the Elementor elements panel and drag it into your layout.',
          },
          {
            num: 4,
            title: 'Paste Shortcode',
            body: 'Paste your shortcode (e.g., <code>[icon-list id="123"]</code>) into the widget input field and save your changes.',
          },
        ],
      },
      {
        key: 'php',
        label: 'PHP',
        steps: [
          {
            num: 1,
            title: 'Get the ID',
            body: 'Go to <strong>Icon List -> All Items</strong> and note the <strong>ID</strong> you want to embed.',
            link: { url: `${adminUrl}edit.php?post_type=icon-list-block`, label: 'All Items' },
          },
          {
            num: 2,
            title: 'Copy PHP Function',
            body: "Copy the WordPress <code>do_shortcode</code> function: <pre><code>&lt;?php echo do_shortcode('[icon-list id=\"YOUR_ID\"]'); ?&gt;</code></pre>",
          },
          {
            num: 3,
            title: 'Insert in Template',
            body: 'Open your theme or template files (e.g., <code>single.php</code>, <code>page.php</code>) in an editor.',
          },
          {
            num: 4,
            title: 'Replace ID & Save',
            body: 'Paste the code into your PHP file and replace <code>YOUR_ID</code> with the actual ID.',
          },
        ],
      },
    ],
  },

  // Changelogs — each list item starts with <strong>Type:</strong> for badges
  changelogs: [
    {
      version: "1.2.13 - 21 December, 2026",
      type: "update",
      list: [
        "<strong>New:</strong> \"Load Google Fonts\" setting (Help & Demos > Settings). Sites that already use a Google font keep it.",
        "<strong>Update:</strong> The dashboard and the editor no longer load anything from other servers.",
        "<strong>Fixed:</strong> The Title Typography control now shows the title's own settings.",
        "<strong>Security:</strong> Safer shortcode, list text and style handling.",
      ],
    },
    {
      version: "1.2.12 - 04 December, 2026",
      type: "new",
      list: [
        "<strong>New:</strong> Added Text Color control for list items in the default theme.",
      ],
    },
    {
      version: "1.2.11 - 02 December, 2026",
      type: "new",
      list: [
        "<strong>New:</strong> Added a Black Friday deal page with live sale prices; the promotional banner and plugin action link now open it.",
      ],
    },
    {
      version: "1.2.10",
      type: "update",
      list: [
        "<strong>Update</strong>: Added Black Friday & Cyber Monday (BFCM) promotional banner.",
      ],
    },
     {
  version: '1.2.9 – 05 September 26',
  type: 'new',
  list: [
    '<strong>New:</strong> Added 11+ new blocks (Pro).',

  ]
},
 {
  version: '1.2.8 – 24 August 26',
  type: 'update',
  list: [
    '<strong>Update:</strong>Added a modern and intuitive dashboard layout.',

  ]
},
{
  version: '1.2.7 – 14 March 26',
  type: 'update',
  list: [
    '<strong>Fixed:</strong> Resolved the dataset issue.',
    '<strong>Update:</strong> Imported the Alert Pro modal from bpl-tools.',
    '<strong>Update:</strong> Updated competitor compatibility with WordPress.',
  ]
},
{
  version: '1.2.6 – 1 March 26',
  type: 'fixed',
  list: [
    '<strong>Fixed:</strong> Resolved the plugin update license prompt issue.',
  ]
},
{
  version: '1.2.5 – 26 February 26',
  type: 'update',
  list: [
    '<strong>Update:</strong> Updated the dashboard.',
    '<strong>Update:</strong> Renamed the dashboard menu item.',
  ]
},
    {
      version: '1.2.4 – 17 Feb 26',
      type: 'update',
      list: [
        '<strong>Update:</strong> Pro modal upgraded with premium-quality design and quick theme-change options.'
      ]
    },
    {
      version: '1.2.3 – 13 Nov 25',
      type: 'update',
      list: [
        '<strong>Update:</strong> Freemius SDK version updated.',
        '<strong>New:</strong> Demo created and applied.'
      ]
    },
    {
      version: '1.2.2 – 9 Nov 25',
      type: 'fix',
      list: [
        '<strong>Fix:</strong> Shortcode copy issue fixed.'
      ]
    }
  ],
  changelogsLimit: 6,
  changelogsReadMoreLabel: 'View More Changelogs',

  proFeatures: [
    'Select the theme of your choice to personalize your experience and give your website the look and feel that suits your style',
    'Customize the background of your list items to enhance their appearance and match your design preferences',
    'Toggle the visibility of URL icons for list items, allowing you to show or hide them based on your design needs',
    'Enable or disable badges for list items to highlight specific content or keep the design clean and simple',
    'Set variant styles for the animated pulse effect to draw attention and enhance visual engagement',
    'Upload and use custom images to personalize your list items and make your content stand out',
    'Customize grid layouts for themes to organize and display your list items with precision and style',
    'Exclusive smooth effects available only in Pro'
  ],
});

export const demoInfo = {
  allInOneLabel: 'See All Demos',
  allInOneLink: 'https://bblockswp.com/demo/icon-list-block/',
  demos: [
    {
      "title": "Default",
      "description": "The free default list with icons.",
      "url": "https://bblockswp.com/demo/icon-list-block-default/",
      "icon": (<svg stroke='#000' fill='#000' strokeWidth='0' viewBox='0 0 24 24' height='1em' width='1em' xmlns='http://www.w3.org/2000/svg'><path d='M5 9V7H7V9H5Z' fill='currentColor'></path><path d='M9 9H19V7H9V9Z' fill='currentColor'></path><path d='M5 15V17H7V15H5Z' fill='currentColor'></path><path d='M19 17H9V15H19V17Z' fill='currentColor'></path><path fillRule='evenodd' clipRule='evenodd' d='M1 6C1 4.34315 2.34315 3 4 3H20C21.6569 3 23 4.34315 23 6V18C23 19.6569 21.6569 21 20 21H4C2.34315 21 1 19.6569 1 18V6ZM4 5H20C20.5523 5 21 5.44772 21 6V11H3V6C3 5.44772 3.44772 5 4 5ZM3 13V18C3 18.5523 3.44772 19 4 19H20C20.5523 19 21 18.5523 21 18V13H3Z' fill='currentColor'></path></svg>)
    },
    {
      "title": "Linked Badge",
      "description": "List items with links and badges (Pro).",
      "url": "https://bblockswp.com/demo/icon-list-block-linked-badge/",
      "icon": (<svg stroke='#000' fill='#000' strokeWidth='0' viewBox='0 0 24 24' height='1em' width='1em' xmlns='http://www.w3.org/2000/svg'><path d='M5 9V7H7V9H5Z' fill='currentColor'></path><path d='M9 9H19V7H9V9Z' fill='currentColor'></path><path d='M5 15V17H7V15H5Z' fill='currentColor'></path><path d='M19 17H9V15H19V17Z' fill='currentColor'></path><path fillRule='evenodd' clipRule='evenodd' d='M1 6C1 4.34315 2.34315 3 4 3H20C21.6569 3 23 4.34315 23 6V18C23 19.6569 21.6569 21 20 21H4C2.34315 21 1 19.6569 1 18V6ZM4 5H20C20.5523 5 21 5.44772 21 6V11H3V6C3 5.44772 3.44772 5 4 5ZM3 13V18C3 18.5523 3.44772 19 4 19H20C20.5523 19 21 18.5523 21 18V13H3Z' fill='currentColor'></path></svg>)
    },
    {
      "title": "Smart Grid",
      "description": "List items in a responsive grid (Pro).",
      "url": "https://bblockswp.com/demo/icon-list-block-smart-grid/",
      "icon": (<svg stroke='#000' fill='#000' strokeWidth='0' viewBox='0 0 24 24' height='1em' width='1em' xmlns='http://www.w3.org/2000/svg'><path d='M5 9V7H7V9H5Z' fill='currentColor'></path><path d='M9 9H19V7H9V9Z' fill='currentColor'></path><path d='M5 15V17H7V15H5Z' fill='currentColor'></path><path d='M19 17H9V15H19V17Z' fill='currentColor'></path><path fillRule='evenodd' clipRule='evenodd' d='M1 6C1 4.34315 2.34315 3 4 3H20C21.6569 3 23 4.34315 23 6V18C23 19.6569 21.6569 21 20 21H4C2.34315 21 1 19.6569 1 18V6ZM4 5H20C20.5523 5 21 5.44772 21 6V11H3V6C3 5.44772 3.44772 5 4 5ZM3 13V18C3 18.5523 3.44772 19 4 19H20C20.5523 19 21 18.5523 21 18V13H3Z' fill='currentColor'></path></svg>)
    },
    {
      "title": "Icon Badge",
      "description": "Icons with item badges (Pro).",
      "url": "https://bblockswp.com/demo/icon-list-block-icon-badge/",
      "icon": (<svg stroke='#000' fill='#000' strokeWidth='0' viewBox='0 0 24 24' height='1em' width='1em' xmlns='http://www.w3.org/2000/svg'><path d='M5 9V7H7V9H5Z' fill='currentColor'></path><path d='M9 9H19V7H9V9Z' fill='currentColor'></path><path d='M5 15V17H7V15H5Z' fill='currentColor'></path><path d='M19 17H9V15H19V17Z' fill='currentColor'></path><path fillRule='evenodd' clipRule='evenodd' d='M1 6C1 4.34315 2.34315 3 4 3H20C21.6569 3 23 4.34315 23 6V18C23 19.6569 21.6569 21 20 21H4C2.34315 21 1 19.6569 1 18V6ZM4 5H20C20.5523 5 21 5.44772 21 6V11H3V6C3 5.44772 3.44772 5 4 5ZM3 13V18C3 18.5523 3.44772 19 4 19H20C20.5523 19 21 18.5523 21 18V13H3Z' fill='currentColor'></path></svg>)
    },
    {
      "title": "Pulse Grid Glow",
      "description": "Grid with animated icon pulses (Pro).",
      "url": "https://bblockswp.com/demo/icon-list-block-pulse-grid-glow/",
      "icon": (<svg stroke='#000' fill='#000' strokeWidth='0' viewBox='0 0 24 24' height='1em' width='1em' xmlns='http://www.w3.org/2000/svg'><path d='M5 9V7H7V9H5Z' fill='currentColor'></path><path d='M9 9H19V7H9V9Z' fill='currentColor'></path><path d='M5 15V17H7V15H5Z' fill='currentColor'></path><path d='M19 17H9V15H19V17Z' fill='currentColor'></path><path fillRule='evenodd' clipRule='evenodd' d='M1 6C1 4.34315 2.34315 3 4 3H20C21.6569 3 23 4.34315 23 6V18C23 19.6569 21.6569 21 20 21H4C2.34315 21 1 19.6569 1 18V6ZM4 5H20C20.5523 5 21 5.44772 21 6V11H3V6C3 5.44772 3.44772 5 4 5ZM3 13V18C3 18.5523 3.44772 19 4 19H20C20.5523 19 21 18.5523 21 18V13H3Z' fill='currentColor'></path></svg>)
    },
    {
      "title": "Click Badge",
      "description": "Clickable items with badges (Pro).",
      "url": "https://bblockswp.com/demo/icon-list-block-click-badge/",
      "icon": (<svg stroke='#000' fill='#000' strokeWidth='0' viewBox='0 0 24 24' height='1em' width='1em' xmlns='http://www.w3.org/2000/svg'><path d='M5 9V7H7V9H5Z' fill='currentColor'></path><path d='M9 9H19V7H9V9Z' fill='currentColor'></path><path d='M5 15V17H7V15H5Z' fill='currentColor'></path><path d='M19 17H9V15H19V17Z' fill='currentColor'></path><path fillRule='evenodd' clipRule='evenodd' d='M1 6C1 4.34315 2.34315 3 4 3H20C21.6569 3 23 4.34315 23 6V18C23 19.6569 21.6569 21 20 21H4C2.34315 21 1 19.6569 1 18V6ZM4 5H20C20.5523 5 21 5.44772 21 6V11H3V6C3 5.44772 3.44772 5 4 5ZM3 13V18C3 18.5523 3.44772 19 4 19H20C20.5523 19 21 18.5523 21 18V13H3Z' fill='currentColor'></path></svg>)
    },
    {
      "title": "Orbit Grid",
      "description": "Grid theme with orbit-style icons (Pro).",
      "url": "https://bblockswp.com/demo/icon-list-block-orbit-grid/",
      "icon": (<svg stroke='#000' fill='#000' strokeWidth='0' viewBox='0 0 24 24' height='1em' width='1em' xmlns='http://www.w3.org/2000/svg'><path d='M5 9V7H7V9H5Z' fill='currentColor'></path><path d='M9 9H19V7H9V9Z' fill='currentColor'></path><path d='M5 15V17H7V15H5Z' fill='currentColor'></path><path d='M19 17H9V15H19V17Z' fill='currentColor'></path><path fillRule='evenodd' clipRule='evenodd' d='M1 6C1 4.34315 2.34315 3 4 3H20C21.6569 3 23 4.34315 23 6V18C23 19.6569 21.6569 21 20 21H4C2.34315 21 1 19.6569 1 18V6ZM4 5H20C20.5523 5 21 5.44772 21 6V11H3V6C3 5.44772 3.44772 5 4 5ZM3 13V18C3 18.5523 3.44772 19 4 19H20C20.5523 19 21 18.5523 21 18V13H3Z' fill='currentColor'></path></svg>)
    },
    {
      "title": "Animated Checklist",
      "description": "Checklist items that tick in with motion (Pro).",
      "url": "https://bblockswp.com/demo/icon-list-block-animated-checklist/",
      "icon": (<svg stroke='#000' fill='#000' strokeWidth='0' viewBox='0 0 24 24' height='1em' width='1em' xmlns='http://www.w3.org/2000/svg'><path d='M5 9V7H7V9H5Z' fill='currentColor'></path><path d='M9 9H19V7H9V9Z' fill='currentColor'></path><path d='M5 15V17H7V15H5Z' fill='currentColor'></path><path d='M19 17H9V15H19V17Z' fill='currentColor'></path><path fillRule='evenodd' clipRule='evenodd' d='M1 6C1 4.34315 2.34315 3 4 3H20C21.6569 3 23 4.34315 23 6V18C23 19.6569 21.6569 21 20 21H4C2.34315 21 1 19.6569 1 18V6ZM4 5H20C20.5523 5 21 5.44772 21 6V11H3V6C3 5.44772 3.44772 5 4 5ZM3 13V18C3 18.5523 3.44772 19 4 19H20C20.5523 19 21 18.5523 21 18V13H3Z' fill='currentColor'></path></svg>)
    },
    {
      "title": "Circular Progress",
      "description": "Circular progress rings for each list item (Pro).",
      "url": "https://bblockswp.com/demo/icon-list-block-circular-progress/",
      "icon": (<svg stroke='#000' fill='#000' strokeWidth='0' viewBox='0 0 24 24' height='1em' width='1em' xmlns='http://www.w3.org/2000/svg'><path d='M5 9V7H7V9H5Z' fill='currentColor'></path><path d='M9 9H19V7H9V9Z' fill='currentColor'></path><path d='M5 15V17H7V15H5Z' fill='currentColor'></path><path d='M19 17H9V15H19V17Z' fill='currentColor'></path><path fillRule='evenodd' clipRule='evenodd' d='M1 6C1 4.34315 2.34315 3 4 3H20C21.6569 3 23 4.34315 23 6V18C23 19.6569 21.6569 21 20 21H4C2.34315 21 1 19.6569 1 18V6ZM4 5H20C20.5523 5 21 5.44772 21 6V11H3V6C3 5.44772 3.44772 5 4 5ZM3 13V18C3 18.5523 3.44772 19 4 19H20C20.5523 19 21 18.5523 21 18V13H3Z' fill='currentColor'></path></svg>)
    },
    {
      "title": "FAQ Accordion",
      "description": "Collapsible question and answer list (Pro).",
      "url": "https://bblockswp.com/demo/icon-list-block-faq-accordion/",
      "icon": (<svg stroke='#000' fill='#000' strokeWidth='0' viewBox='0 0 24 24' height='1em' width='1em' xmlns='http://www.w3.org/2000/svg'><path d='M5 9V7H7V9H5Z' fill='currentColor'></path><path d='M9 9H19V7H9V9Z' fill='currentColor'></path><path d='M5 15V17H7V15H5Z' fill='currentColor'></path><path d='M19 17H9V15H19V17Z' fill='currentColor'></path><path fillRule='evenodd' clipRule='evenodd' d='M1 6C1 4.34315 2.34315 3 4 3H20C21.6569 3 23 4.34315 23 6V18C23 19.6569 21.6569 21 20 21H4C2.34315 21 1 19.6569 1 18V6ZM4 5H20C20.5523 5 21 5.44772 21 6V11H3V6C3 5.44772 3.44772 5 4 5ZM3 13V18C3 18.5523 3.44772 19 4 19H20C20.5523 19 21 18.5523 21 18V13H3Z' fill='currentColor'></path></svg>)
    },
    {
      "title": "Hexagon Icons",
      "description": "Hexagon shaped icon tiles for list items (Pro).",
      "url": "https://bblockswp.com/demo/icon-list-block-hexagon-icons/",
      "icon": (<svg stroke='#000' fill='#000' strokeWidth='0' viewBox='0 0 24 24' height='1em' width='1em' xmlns='http://www.w3.org/2000/svg'><path d='M5 9V7H7V9H5Z' fill='currentColor'></path><path d='M9 9H19V7H9V9Z' fill='currentColor'></path><path d='M5 15V17H7V15H5Z' fill='currentColor'></path><path d='M19 17H9V15H19V17Z' fill='currentColor'></path><path fillRule='evenodd' clipRule='evenodd' d='M1 6C1 4.34315 2.34315 3 4 3H20C21.6569 3 23 4.34315 23 6V18C23 19.6569 21.6569 21 20 21H4C2.34315 21 1 19.6569 1 18V6ZM4 5H20C20.5523 5 21 5.44772 21 6V11H3V6C3 5.44772 3.44772 5 4 5ZM3 13V18C3 18.5523 3.44772 19 4 19H20C20.5523 19 21 18.5523 21 18V13H3Z' fill='currentColor'></path></svg>)
    },
    {
      "title": "Magazine List",
      "description": "Editorial magazine style list layout (Pro).",
      "url": "https://bblockswp.com/demo/icon-list-block-magazine-list/",
      "icon": (<svg stroke='#000' fill='#000' strokeWidth='0' viewBox='0 0 24 24' height='1em' width='1em' xmlns='http://www.w3.org/2000/svg'><path d='M5 9V7H7V9H5Z' fill='currentColor'></path><path d='M9 9H19V7H9V9Z' fill='currentColor'></path><path d='M5 15V17H7V15H5Z' fill='currentColor'></path><path d='M19 17H9V15H19V17Z' fill='currentColor'></path><path fillRule='evenodd' clipRule='evenodd' d='M1 6C1 4.34315 2.34315 3 4 3H20C21.6569 3 23 4.34315 23 6V18C23 19.6569 21.6569 21 20 21H4C2.34315 21 1 19.6569 1 18V6ZM4 5H20C20.5523 5 21 5.44772 21 6V11H3V6C3 5.44772 3.44772 5 4 5ZM3 13V18C3 18.5523 3.44772 19 4 19H20C20.5523 19 21 18.5523 21 18V13H3Z' fill='currentColor'></path></svg>)
    },
    {
      "title": "Minimal List",
      "description": "Clean minimal list with subtle styling (Pro).",
      "url": "https://bblockswp.com/demo/icon-list-block-minimal-list/",
      "icon": (<svg stroke='#000' fill='#000' strokeWidth='0' viewBox='0 0 24 24' height='1em' width='1em' xmlns='http://www.w3.org/2000/svg'><path d='M5 9V7H7V9H5Z' fill='currentColor'></path><path d='M9 9H19V7H9V9Z' fill='currentColor'></path><path d='M5 15V17H7V15H5Z' fill='currentColor'></path><path d='M19 17H9V15H19V17Z' fill='currentColor'></path><path fillRule='evenodd' clipRule='evenodd' d='M1 6C1 4.34315 2.34315 3 4 3H20C21.6569 3 23 4.34315 23 6V18C23 19.6569 21.6569 21 20 21H4C2.34315 21 1 19.6569 1 18V6ZM4 5H20C20.5523 5 21 5.44772 21 6V11H3V6C3 5.44772 3.44772 5 4 5ZM3 13V18C3 18.5523 3.44772 19 4 19H20C20.5523 19 21 18.5523 21 18V13H3Z' fill='currentColor'></path></svg>)
    },
    {
      "title": "Process Steps",
      "description": "Numbered steps for step by step flows (Pro).",
      "url": "https://bblockswp.com/demo/icon-list-block-process-steps/",
      "icon": (<svg stroke='#000' fill='#000' strokeWidth='0' viewBox='0 0 24 24' height='1em' width='1em' xmlns='http://www.w3.org/2000/svg'><path d='M5 9V7H7V9H5Z' fill='currentColor'></path><path d='M9 9H19V7H9V9Z' fill='currentColor'></path><path d='M5 15V17H7V15H5Z' fill='currentColor'></path><path d='M19 17H9V15H19V17Z' fill='currentColor'></path><path fillRule='evenodd' clipRule='evenodd' d='M1 6C1 4.34315 2.34315 3 4 3H20C21.6569 3 23 4.34315 23 6V18C23 19.6569 21.6569 21 20 21H4C2.34315 21 1 19.6569 1 18V6ZM4 5H20C20.5523 5 21 5.44772 21 6V11H3V6C3 5.44772 3.44772 5 4 5ZM3 13V18C3 18.5523 3.44772 19 4 19H20C20.5523 19 21 18.5523 21 18V13H3Z' fill='currentColor'></path></svg>)
    },
    {
      "title": "Services Cards",
      "description": "Service items presented as feature cards (Pro).",
      "url": "https://bblockswp.com/demo/icon-list-block-service-cards/",
      "icon": (<svg stroke='#000' fill='#000' strokeWidth='0' viewBox='0 0 24 24' height='1em' width='1em' xmlns='http://www.w3.org/2000/svg'><path d='M5 9V7H7V9H5Z' fill='currentColor'></path><path d='M9 9H19V7H9V9Z' fill='currentColor'></path><path d='M5 15V17H7V15H5Z' fill='currentColor'></path><path d='M19 17H9V15H19V17Z' fill='currentColor'></path><path fillRule='evenodd' clipRule='evenodd' d='M1 6C1 4.34315 2.34315 3 4 3H20C21.6569 3 23 4.34315 23 6V18C23 19.6569 21.6569 21 20 21H4C2.34315 21 1 19.6569 1 18V6ZM4 5H20C20.5523 5 21 5.44772 21 6V11H3V6C3 5.44772 3.44772 5 4 5ZM3 13V18C3 18.5523 3.44772 19 4 19H20C20.5523 19 21 18.5523 21 18V13H3Z' fill='currentColor'></path></svg>)
    },
    {
      "title": "Terminal List",
      "description": "Command line terminal styled list (Pro).",
      "url": "https://bblockswp.com/demo/icon-list-block-terminal-list/",
      "icon": (<svg stroke='#000' fill='#000' strokeWidth='0' viewBox='0 0 24 24' height='1em' width='1em' xmlns='http://www.w3.org/2000/svg'><path d='M5 9V7H7V9H5Z' fill='currentColor'></path><path d='M9 9H19V7H9V9Z' fill='currentColor'></path><path d='M5 15V17H7V15H5Z' fill='currentColor'></path><path d='M19 17H9V15H19V17Z' fill='currentColor'></path><path fillRule='evenodd' clipRule='evenodd' d='M1 6C1 4.34315 2.34315 3 4 3H20C21.6569 3 23 4.34315 23 6V18C23 19.6569 21.6569 21 20 21H4C2.34315 21 1 19.6569 1 18V6ZM4 5H20C20.5523 5 21 5.44772 21 6V11H3V6C3 5.44772 3.44772 5 4 5ZM3 13V18C3 18.5523 3.44772 19 4 19H20C20.5523 19 21 18.5523 21 18V13H3Z' fill='currentColor'></path></svg>)
    },
    {
      "title": "Vertical Timeline",
      "description": "Vertical timeline with connected milestones (Pro).",
      "url": "https://bblockswp.com/demo/icon-list-block-vertical-timeline/",
      "icon": (<svg stroke='#000' fill='#000' strokeWidth='0' viewBox='0 0 24 24' height='1em' width='1em' xmlns='http://www.w3.org/2000/svg'><path d='M5 9V7H7V9H5Z' fill='currentColor'></path><path d='M9 9H19V7H9V9Z' fill='currentColor'></path><path d='M5 15V17H7V15H5Z' fill='currentColor'></path><path d='M19 17H9V15H19V17Z' fill='currentColor'></path><path fillRule='evenodd' clipRule='evenodd' d='M1 6C1 4.34315 2.34315 3 4 3H20C21.6569 3 23 4.34315 23 6V18C23 19.6569 21.6569 21 20 21H4C2.34315 21 1 19.6569 1 18V6ZM4 5H20C20.5523 5 21 5.44772 21 6V11H3V6C3 5.44772 3.44772 5 4 5ZM3 13V18C3 18.5523 3.44772 19 4 19H20C20.5523 19 21 18.5523 21 18V13H3Z' fill='currentColor'></path></svg>)
    },
    {
      "title": "Zigzag List",
      "description": "Alternating left and right zigzag layout (Pro).",
      "url": "https://bblockswp.com/demo/icon-list-block-zigzag-list/",
      "icon": (<svg stroke='#000' fill='#000' strokeWidth='0' viewBox='0 0 24 24' height='1em' width='1em' xmlns='http://www.w3.org/2000/svg'><path d='M5 9V7H7V9H5Z' fill='currentColor'></path><path d='M9 9H19V7H9V9Z' fill='currentColor'></path><path d='M5 15V17H7V15H5Z' fill='currentColor'></path><path d='M19 17H9V15H19V17Z' fill='currentColor'></path><path fillRule='evenodd' clipRule='evenodd' d='M1 6C1 4.34315 2.34315 3 4 3H20C21.6569 3 23 4.34315 23 6V18C23 19.6569 21.6569 21 20 21H4C2.34315 21 1 19.6569 1 18V6ZM4 5H20C20.5523 5 21 5.44772 21 6V11H3V6C3 5.44772 3.44772 5 4 5ZM3 13V18C3 18.5523 3.44772 19 4 19H20C20.5523 19 21 18.5523 21 18V13H3Z' fill='currentColor'></path></svg>)
    }
  ]
}

export const pricingInfo = {
  logo: pluginIcon,
  pluginId: 17174,
  planId: 28639,
  licenses: [
    1,
    3,
    null
  ],
  button: {
    label: __('Buy Now ➜', 'icon-list-block')
  },
  featured: {
    selected: 3, // choose from licenses item
  }
}
