import { __, sprintf } from '@wordpress/i18n';

const slug = "icon-list-block";

export const dashboardInfo = (info) => {
  const { version, licenseActiveNonce, adminUrl, deleteDataOnUninstall, uninstallNonce } = info;

  return {
    name: `Icon List Block`,
    displayName: `Icon List Block - Add Icon-Based Lists with Custom Styles`,
    description:
      "Create clean and customizable icon-based lists to highlight features, services, or key information. Fully compatible with the Full Site Editor and requires no external block libraries.",
    slug,
    version,
    displayOurPlugins: true,
    media: {
      logo: `https://ps.w.org/${slug}/assets/icon-128x128.png`,
      banner: `https://ps.w.org/${slug}/assets/banner-772x250.png`,
      thumbnail: `https://ps.w.org/icon-list-block/assets/icon.svg?rev=3623285`,
      // proThumbnail: `https://bplugins.com/wp-content/themes/b-technologies/assets/images/products/${slug}-pro.png`,
      // video: 'https://youtu.be/n3B4SpbDS30',
      // isYoutube: true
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

    licenseActiveNonce,
    adminUrl,
    deleteDataOnUninstall,
    uninstallNonce,
    startButton: {
      label: 'Start Now',
      url: 'wp-admin/post-new.php?post_type=icon-list-block'
    }
  }
}

export const welcomeInfo = (adminUrl = '') => ({
  // Hero card keyword chips
  keywords: ['Icon Lists', 'Shortcode', 'Themes'],
  keywordsLabel: 'Features',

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
            body: 'Add your items with icons, labels, links, and badges.',
          },
          {
            num: 3,
            title: 'Pick a Theme',
            body: 'Choose a theme and customize backgrounds, grids, and pulse effects.',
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
    '<strong>New:</strong> Added 11+ new blocks.',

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
      "description": "Clean player with basic controls.",
      "url": "https://bblockswp.com/demo/icon-list-block-default/",
      "icon": (<svg stroke='#000' fill='#000' strokeWidth='0' viewBox='0 0 24 24' height='1em' width='1em' xmlns='http://www.w3.org/2000/svg'><path d='M5 9V7H7V9H5Z' fill='currentColor'></path><path d='M9 9H19V7H9V9Z' fill='currentColor'></path><path d='M5 15V17H7V15H5Z' fill='currentColor'></path><path d='M19 17H9V15H19V17Z' fill='currentColor'></path><path fillRule='evenodd' clipRule='evenodd' d='M1 6C1 4.34315 2.34315 3 4 3H20C21.6569 3 23 4.34315 23 6V18C23 19.6569 21.6569 21 20 21H4C2.34315 21 1 19.6569 1 18V6ZM4 5H20C20.5523 5 21 5.44772 21 6V11H3V6C3 5.44772 3.44772 5 4 5ZM3 13V18C3 18.5523 3.44772 19 4 19H20C20.5523 19 21 18.5523 21 18V13H3Z' fill='currentColor'></path></svg>),
      "type": 'iframe'
    },
    {
      "title": "Linked Badge",
      "description": "Starts muted and plays automatically.",
      "url": "https://bblockswp.com/demo/icon-list-block-linked-badge/",
      "icon": (<svg stroke='#000' fill='#000' strokeWidth='0' viewBox='0 0 24 24' height='1em' width='1em' xmlns='http://www.w3.org/2000/svg'><path d='M5 9V7H7V9H5Z' fill='currentColor'></path><path d='M9 9H19V7H9V9Z' fill='currentColor'></path><path d='M5 15V17H7V15H5Z' fill='currentColor'></path><path d='M19 17H9V15H19V17Z' fill='currentColor'></path><path fillRule='evenodd' clipRule='evenodd' d='M1 6C1 4.34315 2.34315 3 4 3H20C21.6569 3 23 4.34315 23 6V18C23 19.6569 21.6569 21 20 21H4C2.34315 21 1 19.6569 1 18V6ZM4 5H20C20.5523 5 21 5.44772 21 6V11H3V6C3 5.44772 3.44772 5 4 5ZM3 13V18C3 18.5523 3.44772 19 4 19H20C20.5523 19 21 18.5523 21 18V13H3Z' fill='currentColor'></path></svg>),
      "type": 'iframe'
    },
    {
      "title": "Smart Grid",
      "description": "Resize player to fit your layout.",
      "url": "https://bblockswp.com/demo/icon-list-block-smart-grid/",
      "icon": (<svg stroke='#000' fill='#000' strokeWidth='0' viewBox='0 0 24 24' height='1em' width='1em' xmlns='http://www.w3.org/2000/svg'><path d='M5 9V7H7V9H5Z' fill='currentColor'></path><path d='M9 9H19V7H9V9Z' fill='currentColor'></path><path d='M5 15V17H7V15H5Z' fill='currentColor'></path><path d='M19 17H9V15H19V17Z' fill='currentColor'></path><path fillRule='evenodd' clipRule='evenodd' d='M1 6C1 4.34315 2.34315 3 4 3H20C21.6569 3 23 4.34315 23 6V18C23 19.6569 21.6569 21 20 21H4C2.34315 21 1 19.6569 1 18V6ZM4 5H20C20.5523 5 21 5.44772 21 6V11H3V6C3 5.44772 3.44772 5 4 5ZM3 13V18C3 18.5523 3.44772 19 4 19H20C20.5523 19 21 18.5523 21 18V13H3Z' fill='currentColor'></path></svg>),
      "type": 'iframe'
    },
    {
      "title": "Icon Badge",
      "description": "Shows every available control option.",
      "url": "https://bblockswp.com/demo/icon-list-block-icon-badge/",
      "icon": (<svg stroke='#000' fill='#000' strokeWidth='0' viewBox='0 0 24 24' height='1em' width='1em' xmlns='http://www.w3.org/2000/svg'><path d='M5 9V7H7V9H5Z' fill='currentColor'></path><path d='M9 9H19V7H9V9Z' fill='currentColor'></path><path d='M5 15V17H7V15H5Z' fill='currentColor'></path><path d='M19 17H9V15H19V17Z' fill='currentColor'></path><path fillRule='evenodd' clipRule='evenodd' d='M1 6C1 4.34315 2.34315 3 4 3H20C21.6569 3 23 4.34315 23 6V18C23 19.6569 21.6569 21 20 21H4C2.34315 21 1 19.6569 1 18V6ZM4 5H20C20.5523 5 21 5.44772 21 6V11H3V6C3 5.44772 3.44772 5 4 5ZM3 13V18C3 18.5523 3.44772 19 4 19H20C20.5523 19 21 18.5523 21 18V13H3Z' fill='currentColor'></path></svg>),
      "type": 'iframe'
    },
    {
      "title": "Pulse Grid Glow",
      "description": "Skip 2s and set preload behavior.",
      "url": "https://bblockswp.com/demo/icon-list-block-pulse-grid-glow/",
      "icon": (<svg stroke='#000' fill='#000' strokeWidth='0' viewBox='0 0 24 24' height='1em' width='1em' xmlns='http://www.w3.org/2000/svg'><path d='M5 9V7H7V9H5Z' fill='currentColor'></path><path d='M9 9H19V7H9V9Z' fill='currentColor'></path><path d='M5 15V17H7V15H5Z' fill='currentColor'></path><path d='M19 17H9V15H19V17Z' fill='currentColor'></path><path fillRule='evenodd' clipRule='evenodd' d='M1 6C1 4.34315 2.34315 3 4 3H20C21.6569 3 23 4.34315 23 6V18C23 19.6569 21.6569 21 20 21H4C2.34315 21 1 19.6569 1 18V6ZM4 5H20C20.5523 5 21 5.44772 21 6V11H3V6C3 5.44772 3.44772 5 4 5ZM3 13V18C3 18.5523 3.44772 19 4 19H20C20.5523 19 21 18.5523 21 18V13H3Z' fill='currentColor'></path></svg>),
      "type": 'iframe'
    },
    {
      "title": "Click Badge",
      "description": "Loop tracks endlessly when enabled.",
      "url": "https://bblockswp.com/demo/icon-list-block-click-badge/",
      "icon": (<svg stroke='#000' fill='#000' strokeWidth='0' viewBox='0 0 24 24' height='1em' width='1em' xmlns='http://www.w3.org/2000/svg'><path d='M5 9V7H7V9H5Z' fill='currentColor'></path><path d='M9 9H19V7H9V9Z' fill='currentColor'></path><path d='M5 15V17H7V15H5Z' fill='currentColor'></path><path d='M19 17H9V15H19V17Z' fill='currentColor'></path><path fillRule='evenodd' clipRule='evenodd' d='M1 6C1 4.34315 2.34315 3 4 3H20C21.6569 3 23 4.34315 23 6V18C23 19.6569 21.6569 21 20 21H4C2.34315 21 1 19.6569 1 18V6ZM4 5H20C20.5523 5 21 5.44772 21 6V11H3V6C3 5.44772 3.44772 5 4 5ZM3 13V18C3 18.5523 3.44772 19 4 19H20C20.5523 19 21 18.5523 21 18V13H3Z' fill='currentColor'></path></svg>),
      "type": 'iframe'
    },
    {
      "title": "Orbit Grid",
      "description": "Sleek modern Fusion skin design.",
      "url": "https://bblockswp.com/demo/icon-list-block-orbit-grid/",
      "icon": (<svg stroke='#000' fill='#000' strokeWidth='0' viewBox='0 0 24 24' height='1em' width='1em' xmlns='http://www.w3.org/2000/svg'><path d='M5 9V7H7V9H5Z' fill='currentColor'></path><path d='M9 9H19V7H9V9Z' fill='currentColor'></path><path d='M5 15V17H7V15H5Z' fill='currentColor'></path><path d='M19 17H9V15H19V17Z' fill='currentColor'></path><path fillRule='evenodd' clipRule='evenodd' d='M1 6C1 4.34315 2.34315 3 4 3H20C21.6569 3 23 4.34315 23 6V18C23 19.6569 21.6569 21 20 21H4C2.34315 21 1 19.6569 1 18V6ZM4 5H20C20.5523 5 21 5.44772 21 6V11H3V6C3 5.44772 3.44772 5 4 5ZM3 13V18C3 18.5523 3.44772 19 4 19H20C20.5523 19 21 18.5523 21 18V13H3Z' fill='currentColor'></path></svg>),
      "type": 'iframe'
    },
    {
      "title": "Animated Checklist",
      "description": "Checklist items that tick in with motion.",
      "url": "https://bblockswp.com/demo/icon-list-block-animated-checklist/",
      "icon": (<svg stroke='#000' fill='#000' strokeWidth='0' viewBox='0 0 24 24' height='1em' width='1em' xmlns='http://www.w3.org/2000/svg'><path d='M5 9V7H7V9H5Z' fill='currentColor'></path><path d='M9 9H19V7H9V9Z' fill='currentColor'></path><path d='M5 15V17H7V15H5Z' fill='currentColor'></path><path d='M19 17H9V15H19V17Z' fill='currentColor'></path><path fillRule='evenodd' clipRule='evenodd' d='M1 6C1 4.34315 2.34315 3 4 3H20C21.6569 3 23 4.34315 23 6V18C23 19.6569 21.6569 21 20 21H4C2.34315 21 1 19.6569 1 18V6ZM4 5H20C20.5523 5 21 5.44772 21 6V11H3V6C3 5.44772 3.44772 5 4 5ZM3 13V18C3 18.5523 3.44772 19 4 19H20C20.5523 19 21 18.5523 21 18V13H3Z' fill='currentColor'></path></svg>),
      "type": 'iframe'
    },
    {
      "title": "Circular Progress",
      "description": "Circular progress rings for each list item.",
      "url": "https://bblockswp.com/demo/icon-list-block-circular-progress/",
      "icon": (<svg stroke='#000' fill='#000' strokeWidth='0' viewBox='0 0 24 24' height='1em' width='1em' xmlns='http://www.w3.org/2000/svg'><path d='M5 9V7H7V9H5Z' fill='currentColor'></path><path d='M9 9H19V7H9V9Z' fill='currentColor'></path><path d='M5 15V17H7V15H5Z' fill='currentColor'></path><path d='M19 17H9V15H19V17Z' fill='currentColor'></path><path fillRule='evenodd' clipRule='evenodd' d='M1 6C1 4.34315 2.34315 3 4 3H20C21.6569 3 23 4.34315 23 6V18C23 19.6569 21.6569 21 20 21H4C2.34315 21 1 19.6569 1 18V6ZM4 5H20C20.5523 5 21 5.44772 21 6V11H3V6C3 5.44772 3.44772 5 4 5ZM3 13V18C3 18.5523 3.44772 19 4 19H20C20.5523 19 21 18.5523 21 18V13H3Z' fill='currentColor'></path></svg>),
      "type": 'iframe'
    },
    {
      "title": "FAQ Accordion",
      "description": "Collapsible question and answer list.",
      "url": "https://bblockswp.com/demo/icon-list-block-faq-accordion/",
      "icon": (<svg stroke='#000' fill='#000' strokeWidth='0' viewBox='0 0 24 24' height='1em' width='1em' xmlns='http://www.w3.org/2000/svg'><path d='M5 9V7H7V9H5Z' fill='currentColor'></path><path d='M9 9H19V7H9V9Z' fill='currentColor'></path><path d='M5 15V17H7V15H5Z' fill='currentColor'></path><path d='M19 17H9V15H19V17Z' fill='currentColor'></path><path fillRule='evenodd' clipRule='evenodd' d='M1 6C1 4.34315 2.34315 3 4 3H20C21.6569 3 23 4.34315 23 6V18C23 19.6569 21.6569 21 20 21H4C2.34315 21 1 19.6569 1 18V6ZM4 5H20C20.5523 5 21 5.44772 21 6V11H3V6C3 5.44772 3.44772 5 4 5ZM3 13V18C3 18.5523 3.44772 19 4 19H20C20.5523 19 21 18.5523 21 18V13H3Z' fill='currentColor'></path></svg>),
      "type": 'iframe'
    },
    {
      "title": "Hexagon Icons",
      "description": "Hexagon shaped icon tiles for list items.",
      "url": "https://bblockswp.com/demo/icon-list-block-hexagon-icons/",
      "icon": (<svg stroke='#000' fill='#000' strokeWidth='0' viewBox='0 0 24 24' height='1em' width='1em' xmlns='http://www.w3.org/2000/svg'><path d='M5 9V7H7V9H5Z' fill='currentColor'></path><path d='M9 9H19V7H9V9Z' fill='currentColor'></path><path d='M5 15V17H7V15H5Z' fill='currentColor'></path><path d='M19 17H9V15H19V17Z' fill='currentColor'></path><path fillRule='evenodd' clipRule='evenodd' d='M1 6C1 4.34315 2.34315 3 4 3H20C21.6569 3 23 4.34315 23 6V18C23 19.6569 21.6569 21 20 21H4C2.34315 21 1 19.6569 1 18V6ZM4 5H20C20.5523 5 21 5.44772 21 6V11H3V6C3 5.44772 3.44772 5 4 5ZM3 13V18C3 18.5523 3.44772 19 4 19H20C20.5523 19 21 18.5523 21 18V13H3Z' fill='currentColor'></path></svg>),
      "type": 'iframe'
    },
    {
      "title": "Magazine List",
      "description": "Editorial magazine style list layout.",
      "url": "https://bblockswp.com/demo/icon-list-block-magazine-list/",
      "icon": (<svg stroke='#000' fill='#000' strokeWidth='0' viewBox='0 0 24 24' height='1em' width='1em' xmlns='http://www.w3.org/2000/svg'><path d='M5 9V7H7V9H5Z' fill='currentColor'></path><path d='M9 9H19V7H9V9Z' fill='currentColor'></path><path d='M5 15V17H7V15H5Z' fill='currentColor'></path><path d='M19 17H9V15H19V17Z' fill='currentColor'></path><path fillRule='evenodd' clipRule='evenodd' d='M1 6C1 4.34315 2.34315 3 4 3H20C21.6569 3 23 4.34315 23 6V18C23 19.6569 21.6569 21 20 21H4C2.34315 21 1 19.6569 1 18V6ZM4 5H20C20.5523 5 21 5.44772 21 6V11H3V6C3 5.44772 3.44772 5 4 5ZM3 13V18C3 18.5523 3.44772 19 4 19H20C20.5523 19 21 18.5523 21 18V13H3Z' fill='currentColor'></path></svg>),
      "type": 'iframe'
    },
    {
      "title": "Minimal List",
      "description": "Clean minimal list with subtle styling.",
      "url": "https://bblockswp.com/demo/icon-list-block-minimal-list/",
      "icon": (<svg stroke='#000' fill='#000' strokeWidth='0' viewBox='0 0 24 24' height='1em' width='1em' xmlns='http://www.w3.org/2000/svg'><path d='M5 9V7H7V9H5Z' fill='currentColor'></path><path d='M9 9H19V7H9V9Z' fill='currentColor'></path><path d='M5 15V17H7V15H5Z' fill='currentColor'></path><path d='M19 17H9V15H19V17Z' fill='currentColor'></path><path fillRule='evenodd' clipRule='evenodd' d='M1 6C1 4.34315 2.34315 3 4 3H20C21.6569 3 23 4.34315 23 6V18C23 19.6569 21.6569 21 20 21H4C2.34315 21 1 19.6569 1 18V6ZM4 5H20C20.5523 5 21 5.44772 21 6V11H3V6C3 5.44772 3.44772 5 4 5ZM3 13V18C3 18.5523 3.44772 19 4 19H20C20.5523 19 21 18.5523 21 18V13H3Z' fill='currentColor'></path></svg>),
      "type": 'iframe'
    },
    {
      "title": "Process Steps",
      "description": "Numbered steps for step by step flows.",
      "url": "https://bblockswp.com/demo/icon-list-block-process-steps/",
      "icon": (<svg stroke='#000' fill='#000' strokeWidth='0' viewBox='0 0 24 24' height='1em' width='1em' xmlns='http://www.w3.org/2000/svg'><path d='M5 9V7H7V9H5Z' fill='currentColor'></path><path d='M9 9H19V7H9V9Z' fill='currentColor'></path><path d='M5 15V17H7V15H5Z' fill='currentColor'></path><path d='M19 17H9V15H19V17Z' fill='currentColor'></path><path fillRule='evenodd' clipRule='evenodd' d='M1 6C1 4.34315 2.34315 3 4 3H20C21.6569 3 23 4.34315 23 6V18C23 19.6569 21.6569 21 20 21H4C2.34315 21 1 19.6569 1 18V6ZM4 5H20C20.5523 5 21 5.44772 21 6V11H3V6C3 5.44772 3.44772 5 4 5ZM3 13V18C3 18.5523 3.44772 19 4 19H20C20.5523 19 21 18.5523 21 18V13H3Z' fill='currentColor'></path></svg>),
      "type": 'iframe'
    },
    {
      "title": "Services Cards",
      "description": "Service items presented as feature cards.",
      "url": "https://bblockswp.com/demo/icon-list-block-service-cards/",
      "icon": (<svg stroke='#000' fill='#000' strokeWidth='0' viewBox='0 0 24 24' height='1em' width='1em' xmlns='http://www.w3.org/2000/svg'><path d='M5 9V7H7V9H5Z' fill='currentColor'></path><path d='M9 9H19V7H9V9Z' fill='currentColor'></path><path d='M5 15V17H7V15H5Z' fill='currentColor'></path><path d='M19 17H9V15H19V17Z' fill='currentColor'></path><path fillRule='evenodd' clipRule='evenodd' d='M1 6C1 4.34315 2.34315 3 4 3H20C21.6569 3 23 4.34315 23 6V18C23 19.6569 21.6569 21 20 21H4C2.34315 21 1 19.6569 1 18V6ZM4 5H20C20.5523 5 21 5.44772 21 6V11H3V6C3 5.44772 3.44772 5 4 5ZM3 13V18C3 18.5523 3.44772 19 4 19H20C20.5523 19 21 18.5523 21 18V13H3Z' fill='currentColor'></path></svg>),
      "type": 'iframe'
    },
    {
      "title": "Terminal List",
      "description": "Command line terminal styled list.",
      "url": "https://bblockswp.com/demo/icon-list-block-terminal-list/",
      "icon": (<svg stroke='#000' fill='#000' strokeWidth='0' viewBox='0 0 24 24' height='1em' width='1em' xmlns='http://www.w3.org/2000/svg'><path d='M5 9V7H7V9H5Z' fill='currentColor'></path><path d='M9 9H19V7H9V9Z' fill='currentColor'></path><path d='M5 15V17H7V15H5Z' fill='currentColor'></path><path d='M19 17H9V15H19V17Z' fill='currentColor'></path><path fillRule='evenodd' clipRule='evenodd' d='M1 6C1 4.34315 2.34315 3 4 3H20C21.6569 3 23 4.34315 23 6V18C23 19.6569 21.6569 21 20 21H4C2.34315 21 1 19.6569 1 18V6ZM4 5H20C20.5523 5 21 5.44772 21 6V11H3V6C3 5.44772 3.44772 5 4 5ZM3 13V18C3 18.5523 3.44772 19 4 19H20C20.5523 19 21 18.5523 21 18V13H3Z' fill='currentColor'></path></svg>),
      "type": 'iframe'
    },
    {
      "title": "Vertical Timeline",
      "description": "Vertical timeline with connected milestones.",
      "url": "https://bblockswp.com/demo/icon-list-block-vertical-timeline/",
      "icon": (<svg stroke='#000' fill='#000' strokeWidth='0' viewBox='0 0 24 24' height='1em' width='1em' xmlns='http://www.w3.org/2000/svg'><path d='M5 9V7H7V9H5Z' fill='currentColor'></path><path d='M9 9H19V7H9V9Z' fill='currentColor'></path><path d='M5 15V17H7V15H5Z' fill='currentColor'></path><path d='M19 17H9V15H19V17Z' fill='currentColor'></path><path fillRule='evenodd' clipRule='evenodd' d='M1 6C1 4.34315 2.34315 3 4 3H20C21.6569 3 23 4.34315 23 6V18C23 19.6569 21.6569 21 20 21H4C2.34315 21 1 19.6569 1 18V6ZM4 5H20C20.5523 5 21 5.44772 21 6V11H3V6C3 5.44772 3.44772 5 4 5ZM3 13V18C3 18.5523 3.44772 19 4 19H20C20.5523 19 21 18.5523 21 18V13H3Z' fill='currentColor'></path></svg>),
      "type": 'iframe'
    },
    {
      "title": "Zigzag List",
      "description": "Alternating left and right zigzag layout.",
      "url": "https://bblockswp.com/demo/icon-list-block-zigzag-list/",
      "icon": (<svg stroke='#000' fill='#000' strokeWidth='0' viewBox='0 0 24 24' height='1em' width='1em' xmlns='http://www.w3.org/2000/svg'><path d='M5 9V7H7V9H5Z' fill='currentColor'></path><path d='M9 9H19V7H9V9Z' fill='currentColor'></path><path d='M5 15V17H7V15H5Z' fill='currentColor'></path><path d='M19 17H9V15H19V17Z' fill='currentColor'></path><path fillRule='evenodd' clipRule='evenodd' d='M1 6C1 4.34315 2.34315 3 4 3H20C21.6569 3 23 4.34315 23 6V18C23 19.6569 21.6569 21 20 21H4C2.34315 21 1 19.6569 1 18V6ZM4 5H20C20.5523 5 21 5.44772 21 6V11H3V6C3 5.44772 3.44772 5 4 5ZM3 13V18C3 18.5523 3.44772 19 4 19H20C20.5523 19 21 18.5523 21 18V13H3Z' fill='currentColor'></path></svg>),
      "type": 'iframe'
    }
  ]
}

export const pricingInfo = {
  logo: `https://ps.w.org/${slug}/assets/icon-128x128.png`, // Optional
  pluginId: 17174,
  planId: 28639,
  licenses: [
    1,
    3,
    null
  ],
  button: {
    label: 'Buy Now ➜'
  },
  featured: {
    selected: 3, // choose from licenses item
  }
}

// Sale page (the "Black Friday" submenu). Dates, discount and coupon come from PHP (ILB\Admin\Deal).
export const dealPageInfo = (info) => {
  const { version, endTime = 0, discount = 0, upTo = 0, coupon = '', dashboardUrl = '' } = info;
  const { media, freemius } = dashboardInfo({ version });
  const utm = 'utm_source=admin&utm_medium=deal-page&utm_campaign=bfcm2026';

  const endDate = new Date(endTime).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

  return {
    name: 'Icon List Block',
    version,
    media,
    freemius,
    deal: {
      endTime,
      discount,
      upTo,
      coupon,
      label: __('Black Friday · Cyber Monday', 'icon-list'),
      licenses: [1, 3, null],
      featured: 'unlimited',
      cycles: ['lifetime'],
      hero: {
        description: __('You are on the free version. Upgrade at our lowest price of the year and unlock ready-made themes, item badges and animated icon pulses.', 'icon-list')
      },
      spotlight: {
        licenses: 1,
        cycle: 'lifetime',
        items: [
          { title: __('Ready-Made Themes', 'icon-list'), description: __('Pick a preferred theme for any list', 'icon-list') },
          { title: __('List Item Backgrounds', 'icon-list'), description: __('Add a background to each list item', 'icon-list') },
          { title: __('Item Badges', 'icon-list'), description: __('Badge titles with show/hide per item', 'icon-list') },
          { title: __('Badge Styling', 'icon-list'), description: __('Badge text styles, color and background', 'icon-list') },
          { title: __('Animated Icon Pulse', 'icon-list'), description: __('Pulse color with a blurred background', 'icon-list') },
          { title: __('Custom Grid Layouts', 'icon-list'), description: __('Set theme grids and add grid styles', 'icon-list') }
        ]
      },
      pricingUrl: `https://bplugins.com/products/${slug}/pricing/?${utm}`,
      supportUrl: 'https://bplugins.com/support/',
      dashboardUrl,
      terms: sprintf(
        /* translators: %s: Last day of the sale. */
        __('Sale ends %s. Prices are in USD.', 'icon-list'),
        endDate
      )
    }
  };
};