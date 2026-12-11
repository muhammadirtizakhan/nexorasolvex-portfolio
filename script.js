(() => {
'use strict';
const projectsByCategory = {
  "Websites": [
    {
      "title": "Edusity",
      "description": "Explore university programs, watch an introduction and contact the admissions team.",
      "tags": [
        "React",
        "Tailwind",
        "Vercel"
      ],
      "links": [
        [
          "Visit Website",
          "https://edusity-com-beige.vercel.app/"
        ],
        [
          "Watch Demo",
          "https://drive.google.com/file/d/1Dm7yCt_4WZ0QCYQFVR3w6OeLCQ9es3Gd/view?usp=drive_link"
        ]
      ],
      "label": "University Website",
      "detail": "Embedded video and contact form",
      "device": "laptop",
      "preview": "components"
    },
    {
      "title": "QuickStay",
      "description": "Search hotels, check room availability and book through a secure account.",
      "tags": [
        "MERN stack",
        "Cloudinary",
        "Clerk"
      ],
      "links": [
        [
          "Visit Website",
          "https://hotel-booking-app-amber-omega.vercel.app/"
        ],
        [
          "Watch Demo",
          "https://drive.google.com/file/d/1UuAwdkqZ3BZe7XyIjOqZ2ZBNPnmPMLzt/view?usp=drive_link"
        ]
      ],
      "label": "Hotel Booking Platform",
      "detail": "Real-time room availability",
      "device": "laptop",
      "preview": "calendar"
    },
    {
      "title": "Aetheric Store",
      "description": "Browse collections, save favourites and purchase products through a full-stack storefront.",
      "tags": [
        "HTML",
        "CSS",
        "JS",
        "Node",
        "Express",
        "Firebase",
        "Supabase",
        "Cloudinary"
      ],
      "links": [
        [
          "Visit Website",
          "https://aetheric-neon.vercel.app"
        ]
      ],
      "label": "Luxury Online Store",
      "detail": "Storefront and order management",
      "device": "laptop",
      "preview": "shop"
    },
    {
      "title": "Hot N Tasty Roll",
      "description": "Browse the menu, explore offers and get answers from the restaurant’s AI assistant.",
      "tags": [
        "HTML",
        "CSS",
        "JS",
        "Node",
        "Express",
        "Supabase"
      ],
      "links": [
        [
          "Visit Website",
          "https://hot-n-tasty-roll.vercel.app/"
        ],
        [
          "Watch Demo",
          "https://drive.google.com/file/d/113tFBU9iyjCWPTC4FDVpN8BdU3_3iLLa/view?usp=drive_link"
        ]
      ],
      "label": "Restaurant Website",
      "detail": "Food ordering and AI assistance",
      "device": "laptop",
      "preview": "shop"
    },
    {
      "title": "MedixWeb",
      "description": "Get symptom-based doctor recommendations and book appointments with email and WhatsApp confirmations.",
      "tags": [
        "React",
        "Node.js",
        "Supabase",
        "Groq",
        "Clerk",
        "Whapi",
        "Brevo"
      ],
      "links": [
        [
          "Visit Website",
          "https://medixweb-x89r.vercel.app/"
        ],
        [
          "Watch Demo",
          "https://drive.google.com/file/d/1x5Eu8hp9pSWr51d_PhTPJ8pEEVdbXX00/view?usp=drive_link"
        ]
      ],
      "label": "Hospital Booking Platform",
      "detail": "AI-assisted appointment booking",
      "device": "laptop",
      "preview": "calendar"
    },
    {
      "title": "Saud Emporium",
      "description": "Shop fashion collections, choose product variants and place orders through an EasyPaisa payment flow.",
      "tags": [
        "React",
        "Node.js",
        "PostgreSQL",
        "Supabase",
        "JWT"
      ],
      "links": [
        [
          "Visit Website",
          "https://www.saudemporium.com"
        ],
        [
          "Watch Demo",
          "https://drive.google.com/file/d/1M0Fu91yVd0VGLrrwt1o4I27lxW-se_So/view?usp=drive_link"
        ]
      ],
      "label": "Fashion E-commerce Storefront",
      "detail": "Client delivery · Nexora Solvex",
      "device": "laptop",
      "preview": "shop"
    },
    {
      "title": "Pawsitive Pet Hospital",
      "description": "Explore clinic services, shop pet essentials and track orders from a customer account.",
      "tags": [
        "Next.js",
        "React",
        "Supabase",
        "Cloudinary"
      ],
      "links": [
        [
          "Visit Website",
          "https://pawsitive-pet-hospital.vercel.app/"
        ],
        [
          "View Showcase",
          "https://res.cloudinary.com/djaonuvzx/image/upload/v1792627670/Pawsitive_Pet_Hospital_Showcase_hiixfq.png"
        ]
      ],
      "label": "Veterinary Website & Pet Store",
      "detail": "Client delivery · Nexora Solvex",
      "device": "laptop",
      "preview": "shop"
    }
  ],
  "Chatbots": [
    {
      "title": "Lumina AI",
      "description": "Ask questions and read responses with Markdown formatting and code blocks.",
      "tags": [
        "HTML",
        "CSS",
        "JS",
        "Node.js",
        "Express.js",
        "Gemini 2.5 Flash",
        "Vercel"
      ],
      "links": [
        [
          "Open Chatbot",
          "https://lumina-eta-eight.vercel.app/"
        ]
      ],
      "label": "Gemini Chat Assistant",
      "detail": "Gemini 2.5 Flash",
      "device": "phone",
      "preview": "chat"
    },
    {
      "title": "Rehnuma",
      "description": "Explore internship opportunities and get answers about application requirements.",
      "tags": [
        "HTML",
        "CSS",
        "JS",
        "Node.js",
        "Express.js",
        "Vercel"
      ],
      "links": [
        [
          "Open Chatbot",
          "https://rehnuma-seven.vercel.app/"
        ]
      ],
      "label": "Internship Guidance Chatbot",
      "detail": "Student career guidance",
      "device": "phone",
      "preview": "chat"
    },
    {
      "title": "Nexora AI",
      "description": "Ask about Nexora Solvex’s services, pricing and project options directly on the website.",
      "tags": [
        "HTML",
        "CSS",
        "JS",
        "Node.js",
        "Groq",
        "Vercel"
      ],
      "links": [
        [
          "Host Website",
          "https://www.nexorasolvex.com/"
        ]
      ],
      "label": "Agency Website Assistant",
      "detail": "Embedded website assistant",
      "device": "phone",
      "preview": "chat"
    },
    {
      "title": "Hot N Tasty AI",
      "description": "Ask about the menu, deals and restaurant information in chat.",
      "tags": [
        "HTML",
        "CSS",
        "JS",
        "Node.js",
        "Groq",
        "Vercel"
      ],
      "links": [
        [
          "Host Website",
          "https://hot-n-tasty-roll.vercel.app/"
        ]
      ],
      "label": "Restaurant AI Assistant",
      "detail": "Menu and offer guidance",
      "device": "phone",
      "preview": "chat"
    }
  ],
  "CRMs & Dashboards": [
    {
      "title": "Aetheric Admin",
      "description": "Manage orders and track category revenue, top products and peak sales hours.",
      "tags": [
        "HTML",
        "CSS",
        "JS",
        "Express",
        "Supabase",
        "Chart.js"
      ],
      "links": [
        [
          "Open Dashboard",
          "https://aetheric-admin-panel.vercel.app"
        ],
        [
          "Watch Demo",
          "https://drive.google.com/file/d/1EDC8ykwhyq0hDnjIQZ-0wOx_e8wXHUcR/view?usp=drive_link"
        ]
      ],
      "label": "E-commerce Admin Dashboard",
      "detail": "Order management and sales analytics",
      "device": "laptop",
      "preview": "analytics"
    },
    {
      "title": "Saud Emporium CRM",
      "description": "Review sales trends, category revenue and product performance for Saud Emporium.",
      "tags": [
        "React",
        "Node.js",
        "Supabase",
        "Chart.js",
        "JWT"
      ],
      "links": [
        [
          "Watch Demo",
          "https://drive.google.com/file/d/1gw5waUc58PnmDXwljwJ9DrsvRX9WSPsm/view?usp=drive_link"
        ]
      ],
      "label": "Retail CRM Dashboard",
      "detail": "Client delivery · Nexora Solvex",
      "device": "laptop",
      "preview": "analytics"
    },
    {
      "title": "Pawsitive Admin Dashboard",
      "description": "Manage the catalogue, confirm stock availability and verify payments from a private dashboard.",
      "tags": [
        "Next.js",
        "Supabase",
        "Whapi Cloud",
        "Brevo",
        "pdf-lib"
      ],
      "links": [
        [
          "Watch Dashboard Demo",
          "https://drive.google.com/file/d/1v-4FoAwgweldtwpxsErTL2rMayfLlIMb/view?usp=sharing"
        ]
      ],
      "label": "Private Clinic Dashboard",
      "detail": "Dashboard access is private",
      "device": "laptop",
      "preview": "table"
    },
    {
      "title": "Vertix Dashboard",
      "label": "Dashboard Template",
      "description": "Dashboard interface demo for reviewing a reusable admin layout and its visual components.",
      "tags": [
        "HTML",
        "CSS",
        "JavaScript"
      ],
      "links": [
        [
          "Open Template",
          "https://vertix-dashboard.netlify.app/"
        ]
      ],
      "detail": "Dashboard UI demo",
      "device": "laptop",
      "preview": "analytics",
      "template": true,
      "previewHue": 0
    },
    {
      "title": "PawActive Yellow",
      "label": "Dashboard Template",
      "description": "Veterinary POS dashboard interface with yellow accents on a dark base.",
      "tags": [
        "HTML",
        "CSS",
        "JavaScript"
      ],
      "links": [
        [
          "Open Template",
          "https://pawactive-vet-pos-yellow-black.netlify.app/"
        ]
      ],
      "detail": "PawActive vet POS theme",
      "device": "laptop",
      "preview": "table",
      "template": true,
      "previewHue": 105
    },
    {
      "title": "PawActive Sunset",
      "label": "Dashboard Template",
      "description": "Veterinary POS dashboard interface with warm sunset accents on a dark base.",
      "tags": [
        "HTML",
        "CSS",
        "JavaScript"
      ],
      "links": [
        [
          "Open Template",
          "https://pawactive-vet-pos-sunset-black.netlify.app/"
        ]
      ],
      "detail": "PawActive vet POS theme",
      "device": "laptop",
      "preview": "table",
      "template": true,
      "previewHue": 115
    },
    {
      "title": "PawActive Red",
      "label": "Dashboard Template",
      "description": "Veterinary POS dashboard interface with red accents on a dark base.",
      "tags": [
        "HTML",
        "CSS",
        "JavaScript"
      ],
      "links": [
        [
          "Open Template",
          "https://pawactive-vet-pos-red-black.netlify.app/"
        ]
      ],
      "detail": "PawActive vet POS theme",
      "device": "laptop",
      "preview": "table",
      "template": true,
      "previewHue": 80
    },
    {
      "title": "PawActive Purple",
      "label": "Dashboard Template",
      "description": "Veterinary POS dashboard interface with purple accents on a dark base.",
      "tags": [
        "HTML",
        "CSS",
        "JavaScript"
      ],
      "links": [
        [
          "Open Template",
          "https://pawactive-vet-pos-purple-black.netlify.app/"
        ]
      ],
      "detail": "PawActive vet POS theme",
      "device": "laptop",
      "preview": "table",
      "template": true,
      "previewHue": 0
    },
    {
      "title": "PawActive Pink",
      "label": "Dashboard Template",
      "description": "Veterinary POS dashboard interface with pink accents on a dark base.",
      "tags": [
        "HTML",
        "CSS",
        "JavaScript"
      ],
      "links": [
        [
          "Open Template",
          "https://pawactive-vet-pos-pink-black.netlify.app/"
        ]
      ],
      "detail": "PawActive vet POS theme",
      "device": "laptop",
      "preview": "table",
      "template": true,
      "previewHue": 47
    },
    {
      "title": "PawActive Lagoon",
      "label": "Dashboard Template",
      "description": "Veterinary POS dashboard interface with lagoon teal accents on a dark base.",
      "tags": [
        "HTML",
        "CSS",
        "JavaScript"
      ],
      "links": [
        [
          "Open Template",
          "https://pawactive-vet-pos-lagoon-black.netlify.app/"
        ]
      ],
      "detail": "PawActive vet POS theme",
      "device": "laptop",
      "preview": "table",
      "template": true,
      "previewHue": -90
    },
    {
      "title": "PawActive Green",
      "label": "Dashboard Template",
      "description": "Veterinary POS dashboard interface with green accents on a dark base.",
      "tags": [
        "HTML",
        "CSS",
        "JavaScript"
      ],
      "links": [
        [
          "Open Template",
          "https://pawactive-vet-pos-green-black.netlify.app/"
        ]
      ],
      "detail": "PawActive vet POS theme",
      "device": "laptop",
      "preview": "table",
      "template": true,
      "previewHue": -140
    },
    {
      "title": "PawActive Aurora",
      "label": "Dashboard Template",
      "description": "Veterinary POS dashboard interface with aurora-inspired accents on a dark base.",
      "tags": [
        "HTML",
        "CSS",
        "JavaScript"
      ],
      "links": [
        [
          "Open Template",
          "https://pawactive-vet-pos-aurora-black.netlify.app/"
        ]
      ],
      "detail": "PawActive vet POS theme",
      "device": "laptop",
      "preview": "table",
      "template": true,
      "previewHue": -60
    },
    {
      "title": "Espresso Glassy Dashboard",
      "label": "Dashboard Template",
      "description": "Dashboard interface with glass-style panels and a warm espresso colour palette.",
      "tags": [
        "HTML",
        "CSS",
        "JavaScript"
      ],
      "links": [
        [
          "Open Template",
          "https://espresso-looking-glassy-dashboard.netlify.app/"
        ]
      ],
      "detail": "Glass-style dashboard UI",
      "device": "laptop",
      "preview": "analytics",
      "template": true,
      "previewHue": 115
    }
  ],
  "Desktop Applications": [
    {
      "title": "Pawsitive POS",
      "description": "Bill for products and services, manage stock and print 80 mm receipts without internet access.",
      "tags": [
        "Tauri",
        "React",
        "TypeScript",
        "Python",
        "SQLite"
      ],
      "links": [
        [
          "Watch POS Demo",
          "https://drive.google.com/file/d/1hTlkwsxzfTc5p4SC2ysNSwWOsfsD8epA/view?usp=sharing"
        ]
      ],
      "label": "Offline Clinic Billing & Inventory",
      "detail": "Client delivery · Windows desktop app",
      "device": "laptop",
      "preview": "table"
    }
  ]
};

const menu = document.querySelector('.menu-btn');
const navigation = document.querySelector('.nav-links');

function setMenu(open) {
    navigation.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
}

menu.addEventListener('click', () => setMenu(!navigation.classList.contains('open')));
navigation.addEventListener('click', event => {
    if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && navigation.classList.contains('open')) {
        setMenu(false);
        menu.focus();
    }
});

const sectionLinks = document.querySelectorAll('.nav-links a, .footer-links a');
const sectionObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        for (const link of sectionLinks) {
            const active = link.hash === '#' + entry.target.id;
            link.classList.toggle(link.closest('.nav-links') ? 'active' : 'is-active', active);
            if (active) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
        }
    }
}, { rootMargin: '-25% 0px -60% 0px' });
document.querySelectorAll('main > section[id]').forEach(section => sectionObserver.observe(section));

function element(tag, className, content) {
    const node = document.createElement(tag);
    node.className = className;
    node.textContent = content ?? '';
    return node;
}

  const ICONS = {
    external:
      '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>',
    video:
      '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="m8 5 12 7-12 7z"/></svg>',
    trend:
      '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 7 13.5 15.5 8.5 10.5 2 17"/><path d="M16 7h6v6"/></svg>'
  };

  /* ---------- Local mockup images (inline SVG → data URI) ---------- */
  const W = 852, H = 564;
  const FF = 'font-family="Arial, Helvetica, sans-serif"';

  const rect = (x, y, w, h, fill, rx = 3, extra = "") =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${extra}/>`;
  const txt = (x, y, s, size, fill, extra = "") =>
    `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" ${FF} ${extra}>${s}</text>`;

  /* Screen contents are drawn in a 504 × 314 box */
  const SCREENS = {
    kanban() {
      let s = rect(0, 0, 60, 314, "#150f22", 0);
      s += txt(78, 28, "Dashboard", 14, "#e2e2e8") + rect(78, 38, 64, 18, "#7c3aed", 4);
      for (let c = 0; c < 3; c++) {
        const x = 78 + c * 142;
        s += rect(x, 74, 64, 8, "#4a3a6e", 4);
        for (let j = 0; j < 3; j++) {
          const y = 92 + j * 60;
          s += rect(x, y, 130, 52, "#1d1630", 6, 'stroke="#2d2347"');
          s += rect(x + 9, y + 10, 70, 6, "#8b5cf6", 3) + rect(x + 9, y + 24, 100, 5, "#3a2f55", 2) + rect(x + 9, y + 35, 56, 5, "#2c2342", 2);
        }
      }
      s += rect(90, 282, 150, 8, "#7c3aed", 4) + rect(170, 296, 190, 8, "#5b3fb5", 4);
      return s;
    },
    analytics() {
      let s = rect(0, 0, 60, 314, "#150f22", 0) + txt(78, 28, "Social Media Analytics", 13, "#e2e2e8");
      s += '<path d="M80 200 L120 168 L160 190 L200 138 L240 166 L280 118 L320 150 L360 126 L360 232 L80 232 Z" fill="#4c2f91" opacity=".75"/>';
      s += '<path d="M80 200 L120 168 L160 190 L200 138 L240 166 L280 118 L320 150 L360 126" fill="none" stroke="#a78bfa" stroke-width="2.5"/>';
      const hs = [30, 46, 38, 60, 52, 74, 58, 82, 66, 90, 70, 98];
      hs.forEach((h, i) => (s += rect(80 + i * 26, 304 - h, 16, h, "#7c3aed", 2)));
      [["1.2M", 70], ["45K", 130], ["12K", 190]].forEach(([t, y]) => {
        s += `<circle cx="430" cy="${y}" r="13" fill="#6d28d9"/>` + txt(452, y + 5, t, 15, "#f0f0f5", 'font-weight="bold"');
      });
      return s;
    },
    components() {
      let s = rect(0, 0, 504, 314, "#100c1a", 0) + txt(30, 34, "Components", 14, "#e2e2e8");
      s += rect(30, 52, 80, 28, "#7c3aed", 14) + rect(122, 52, 80, 28, "none", 14, 'stroke="#6d4fd1" stroke-width="1.5"');
      s += rect(220, 56, 46, 20, "#7c3aed", 10) + '<circle cx="256" cy="66" r="7" fill="#fff"/>';
      s += rect(290, 52, 180, 28, "#1d1630", 6, 'stroke="#3a2f55"');
      s += rect(30, 104, 440, 6, "#2c2342", 3) + rect(30, 104, 260, 6, "#8b5cf6", 3) + '<circle cx="290" cy="107" r="9" fill="#c4b5fd"/>';
      for (let i = 0; i < 3; i++) {
        const x = 30 + i * 150;
        s += rect(x, 138, 140, 110, "#1d1630", 10, 'stroke="#2d2347"');
        s += `<circle cx="${x + 26}" cy="${164}" r="12" fill="#6d28d9"/>` + rect(x + 46, 156, 64, 6, "#8b5cf6", 3) + rect(x + 46, 168, 44, 5, "#3a2f55", 2);
        s += rect(x + 14, 192, 112, 5, "#3a2f55", 2) + rect(x + 14, 206, 80, 5, "#2c2342", 2) + rect(x + 14, 224, 50, 14, "#7c3aed", 7);
      }
      return s;
    },
    forms() {
      let s = rect(0, 0, 504, 314, "#100c1a", 0) + txt(110, 36, "Create account", 16, "#e8e8ee");
      for (let i = 0; i < 4; i++) {
        s += rect(110, 56 + i * 56, 90, 7, "#4a3a6e", 3);
        s += rect(110, 70 + i * 56, 284, 30, "#1d1630", 7, i === 1 ? 'stroke="#8b5cf6" stroke-width="1.8"' : 'stroke="#2d2347"');
      }
      s += rect(110, 280, 120, 28, "#7c3aed", 7);
      return s;
    },
    table() {
      let s = rect(0, 0, 504, 314, "#100c1a", 0) + rect(30, 24, 444, 26, "#241a3a", 6);
      for (let i = 0; i < 8; i++) {
        const y = 58 + i * 31;
        s += rect(30, y, 444, 26, i % 2 ? "#140f20" : "#181226", 5);
        s += rect(44, y + 10, 70 + (i % 3) * 14, 6, "#4a3a6e", 3) + rect(190, y + 10, 90, 6, "#3a2f55", 3) + rect(320, y + 10, 50, 6, "#2c2342", 3);
        s += rect(416, y + 8, 42, 11, i % 3 === 0 ? "#7c3aed" : "#3a2f55", 6);
      }
      return s;
    },
    shop() {
      let s = rect(0, 0, 504, 314, "#100c1a", 0) + rect(24, 16, 456, 22, "#1d1630", 11);
      for (let j = 0; j < 2; j++) for (let i = 0; i < 3; i++) {
        const x = 24 + i * 154, y = 56 + j * 128;
        s += rect(x, y, 144, 78, i % 2 ? "#33245a" : "#2a1f45", 8) + `<circle cx="${x + 72}" cy="${y + 39}" r="${16 + i * 2}" fill="#6d28d9" opacity=".75"/>`;
        s += rect(x, y + 86, 92, 6, "#8b5cf6", 3) + rect(x, y + 98, 52, 5, "#3a2f55", 2) + rect(x + 100, y + 92, 44, 16, "#7c3aed", 8);
      }
      return s;
    },
    calendar() {
      let s = rect(0, 0, 504, 314, "#100c1a", 0) + txt(30, 34, "October", 16, "#e8e8ee");
      s += rect(400, 18, 34, 22, "#1d1630", 6) + rect(440, 18, 34, 22, "#7c3aed", 6);
      for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) {
        const x = 30 + c * 63, y = 56 + r * 51, on = [9, 16, 17, 23].includes(r * 7 + c);
        s += rect(x, y, 57, 45, on ? "#3b2a6b" : "#181226", 7, on ? 'stroke="#8b5cf6"' : "");
        if (on) s += rect(x + 8, y + 28, 41, 7, "#a78bfa", 3);
      }
      return s;
    }
  };

  function laptopSVG(kind) {
    const keys = [];
    for (let r = 0; r < 4; r++) for (let c = 0; c < 14; c++)
      keys.push(rect(40 + c * 36, 352 + r * 16, 30, 11, "#14101e", 2));
    return `
    <g transform="translate(190 46) matrix(0.98 -0.1 0.11 1 0 0)">
      <polygon points="-34,338 548,338 606,452 -92,452" fill="#17171c" stroke="#2b2b33" stroke-width="2"/>
      <polygon points="-20,344 540,344 590,446 -70,446" fill="url(#kb)"/>
      <g transform="matrix(1 0 0.1 1 0)">${keys.join("")}</g>
      <rect x="0" y="0" width="520" height="338" rx="12" fill="#0b0b0e" stroke="#33333b" stroke-width="3"/>
      <rect x="8" y="10" width="504" height="314" rx="5" fill="#100c1a"/>
      <g transform="translate(8 10)" clip-path="url(#scr)">${SCREENS[kind]()}</g>
      <rect x="8" y="10" width="504" height="314" rx="5" fill="url(#glare)"/>
    </g>`;
  }

  function phoneSVG(kind) {
    let screen;
    if (kind === "weather") {
      screen =
        rect(12, 36, 158, 32, "#7c3aed", 10) + txt(91, 57, "Location", 12, "#fff", 'text-anchor="middle"') +
        '<g fill="#a78bfa"><ellipse cx="91" cy="128" rx="34" ry="20"/><circle cx="70" cy="118" r="18"/><circle cx="102" cy="110" r="22"/></g>' +
        '<g stroke="#c4b5fd" stroke-width="3" stroke-linecap="round"><path d="M72 160l-4 12M92 160l-4 12M112 160l-4 12"/></g>' +
        txt(91, 222, "72°", 46, "#ececf2", 'text-anchor="middle"') +
        '<path d="M0 300 L30 270 L60 284 L95 244 L130 268 L182 236 L182 330 L0 330Z" fill="#5b3fb5" opacity=".8"/>' +
        rect(12, 322, 158, 50, "#1d1630", 10, 'stroke="#33284f"') + rect(22, 334, 60, 6, "#8b5cf6", 3) + rect(22, 348, 100, 5, "#3a2f55", 2);
    } else {
      screen =
        rect(0, 30, 182, 34, "#150f22", 0) + txt(16, 52, "Team chat", 13, "#e8e8ee") +
        rect(14, 84, 110, 32, "#1d1630", 12) + rect(54, 134, 114, 32, "#7c3aed", 12) +
        rect(14, 184, 128, 44, "#1d1630", 12) + rect(70, 246, 98, 32, "#7c3aed", 12) +
        rect(14, 296, 90, 32, "#1d1630", 12) + rect(12, 344, 158, 28, "#17121f", 14, 'stroke="#33284f"');
    }
    return `
    <g transform="translate(436 292) rotate(-27) scale(1.12)">
      <rect x="-101" y="-197" width="202" height="394" rx="40" fill="#09090b" stroke="#4d4d58" stroke-width="4"/>
      <g transform="translate(-91 -191)" clip-path="url(#ph)">
        <rect width="182" height="382" fill="url(#phs)"/>${screen}
      </g>
      <rect x="-28" y="-182" width="56" height="15" rx="7.5" fill="#000"/>
    </g>`;
  }

  function mockup(device, kind) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#202025"/><stop offset=".55" stop-color="#0d0d10"/><stop offset="1" stop-color="#060607"/></linearGradient>
      <linearGradient id="kb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c1c22"/><stop offset="1" stop-color="#2a1a4d"/></linearGradient>
      <linearGradient id="glare" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".05"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/></linearGradient>
      <linearGradient id="phs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a1030"/><stop offset="1" stop-color="#0c0914"/></linearGradient>
      <clipPath id="scr"><rect x="0" y="0" width="504" height="314" rx="5"/></clipPath>
      <clipPath id="ph"><rect x="0" y="0" width="182" height="382" rx="32"/></clipPath>
      <filter id="blur"><feGaussianBlur stdDeviation="40"/></filter>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#bg)"/>
    <ellipse cx="430" cy="470" rx="320" ry="70" fill="#7c3aed" opacity=".22" filter="url(#blur)"/>
    ${device === "phone" ? phoneSVG(kind) : laptopSVG(kind)}
  </svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

function projectCard(project, category) {
    const card = element('article', 'card');
    const media = element('div', 'card-media');
    const image = element('img', '');
    image.src = mockup(project.device, project.preview);
    image.alt = '';
    image.loading = 'lazy';
    if (project.previewHue) image.style.filter = 'hue-rotate(' + project.previewHue + 'deg)';
    const actions = element('div', 'actions');
    for (const [label, url] of project.links) {
        const link = element('a', 'icon-btn');
        link.href = url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.title = label;
        link.setAttribute('aria-label', label + ': ' + project.title);
        link.innerHTML = label.includes('Demo') ? ICONS.video : ICONS.external;
        actions.append(link);
    }
    media.append(image, element('span', 'cat-badge', project.template ? 'Dashboard Template' : category), actions);
    const body = element('div', 'card-body');
    const tags = element('ul', 'tags');
    for (const tech of project.tags) tags.append(element('li', '', tech));
    const foot = element('div', 'card-foot');
    const metric = element('p', 'metric');
    metric.innerHTML = ICONS.trend;
    metric.append(element('span', '', project.detail));
    foot.append(element('div', 'divider'), metric);
    body.append(
        element('h3', 'card-title', project.template ? project.title : project.title + ' — ' + project.label),
        element('p', 'card-desc', project.description),
        tags,
        foot
    );
    card.append(media, body);
    return card;
}
const grid = document.querySelector('#project-grid');
const filters = document.querySelectorAll('.filter');

function showProjects(filter) {
    const groups = Object.entries(projectsByCategory);
    const cards = groups
        .filter(([category]) => filter === 'All' || filter === category)
        .flatMap(([category, projects]) => projects.map(project => projectCard(project, category)));
    grid.replaceChildren(...cards);
}

filters.forEach(button => button.addEventListener('click', () => {
    filters.forEach(filter => {
        filter.classList.toggle('is-active', filter === button);
        filter.setAttribute('aria-pressed', String(filter === button));
    });
    showProjects(button.dataset.filter);
}));
showProjects('All');

const form = document.querySelector('#contact-form');
const submit = form.querySelector('button[type="submit"]');
const status = document.querySelector('#form-status');

form.addEventListener('submit', async event => {
    if (location.protocol === 'file:') return;
    event.preventDefault();
    submit.disabled = true;
    status.textContent = 'Sending your inquiry…';
    try {
        const response = await fetch(form.action, {
            method: 'POST',
            body: new FormData(form),
            headers: { Accept: 'application/json' }
        });
        if (!response.ok) throw new Error('Inquiry submission failed');
        form.reset();
        status.textContent = 'Thanks for reaching out. We’ve received your inquiry and will follow up by email.';
    } catch {
        status.textContent = 'We couldn’t send your inquiry. Try again or contact us by email or WhatsApp.';
    } finally {
        submit.disabled = false;
    }
});

})();
