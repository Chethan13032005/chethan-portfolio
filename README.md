# Chethan A — Portfolio

A clean, minimal, and responsive personal portfolio website built with pure HTML, CSS, and JavaScript — no frameworks, no build tools, no dependencies.

---

## Overview

This portfolio presents my work, skills, and background as a final-year Computer Science Engineering student and software developer. It is designed to be fast, accessible, and easy to maintain. Every section is structured to give recruiters and collaborators a clear picture of who I am and what I build.

---

## Features

- **Minimal Dark Design** — Professional dark theme inspired by Linear and Vercel
- **Responsive Layout** — Works on all screen sizes from mobile to widescreen
- **Smooth Animations** — Subtle scroll reveals, typing effect, and particle canvas
- **Working Contact Form** — EmailJS integration, no backend required
- **Accessible** — Semantic HTML5, ARIA labels, keyboard navigation, focus management
- **SEO Ready** — Meta tags, Open Graph, and proper heading hierarchy
- **Zero Dependencies** — Pure HTML, CSS, and Vanilla JavaScript

---

## Sections

| Section       | Description                                      |
|---------------|--------------------------------------------------|
| Hero          | Name, role, CTA buttons, social links, photo     |
| About         | Background, education, soft skills               |
| Skills        | Languages, backend, frontend, cloud, tools       |
| Experience    | Internship timeline (Infosys Springboard, IIT Ropar) |
| Projects      | SmartShelfX, EduTutor Agent, Vi-Notes            |
| Achievements  | Awards, recognition, stats                       |
| Certifications| OCI, AWS, MongoDB, IIRS-ISRO, Hashgraph          |
| Resume        | Download and view PDF resume                     |
| Contact       | Contact info + form with EmailJS                 |

---

## Technologies Used

- **HTML5** — Semantic markup
- **CSS3** — Custom properties, Flexbox, Grid, animations
- **JavaScript (ES6+)** — Modular functions, IntersectionObserver, Canvas API
- **EmailJS** — Contact form email delivery
- **Font Awesome 6** — Icons
- **Google Fonts** — Poppins (headings) + Outfit (body)

---

## Folder Structure

```
portfolio/
├── index.html              # All sections and markup
├── style.css               # Complete stylesheet
├── script.js               # All interactivity and animations
├── assets/
│   ├── images/
│   │   └── chethu.jpg      # Profile photo
│   ├── projects/
│   │   ├── smartshelfx.jpg
│   │   ├── edututor.jpg
│   │   └── vinotes.jpg
│   └── resume.pdf          # Resume PDF
└── README.md
```

---

## Getting Started

### Prerequisites

No installation or build step required. Just a browser.

### Run Locally

```bash
# Clone the repository
git clone https://github.com/Chethan13032005/chethan-portfolio.git
cd chethan-portfolio

# Open directly in browser
open index.html

# Or use VS Code Live Server extension for hot reload
```

---

## Setting Up the Contact Form (EmailJS)

The contact form uses [EmailJS](https://www.emailjs.com/) to send emails without a backend.
Credentials are kept in a **gitignored file** so they are never pushed to GitHub.

### Steps

1. Sign up at [emailjs.com](https://www.emailjs.com/)
2. Create an **Email Service** (e.g. Gmail) — copy the **Service ID**
3. Create an **Email Template** — copy the **Template ID**
4. Copy your **Public Key** from Account → API Keys
5. In your project folder, copy the example file:

```bash
cp config.example.js config.js
```

6. Open `config.js` and fill in your real credentials:

```js
const EMAILJS_CONFIG = {
  publicKey:  'YOUR_PUBLIC_KEY',
  serviceId:  'YOUR_SERVICE_ID',
  templateId: 'YOUR_TEMPLATE_ID',
};
```

> `config.js` is listed in `.gitignore` — it will **never** be committed to GitHub.
> `config.example.js` is the safe template that IS committed, showing the required structure.

### Recommended Template Variables

```
From: {{from_name}} <{{from_email}}>
Subject: {{subject}}

{{message}}
```

### Extra Security (Recommended)

In your [EmailJS Dashboard](https://dashboard.emailjs.com) → **Account → API Keys**,
set **Allowed Origins** to your deployed domain only (e.g. `https://yourname.github.io`).
This prevents your key from being used on any other website.

---

## Deployment

This is a pure static site. It deploys anywhere with zero configuration.

### GitHub Pages

```bash
# Push your code to GitHub, then:
# Settings → Pages → Source: main branch → / (root)
# Live at: https://Chethan13032005.github.io/portfolio
```

### Netlify

1. Go to [app.netlify.com/drop](https://app.netlify.com/drop)
2. Drag and drop the `portfolio/` folder
3. Your site is live instantly

### Vercel

1. Import your GitHub repo at [vercel.com](https://vercel.com)
2. Framework: **Other** — no build configuration needed
3. Deploy

---

## Customization

All personal details are in `index.html`. Search and update:

- Name, role, and description text
- GitHub, LinkedIn, email, and WhatsApp links
- Project titles, descriptions, and GitHub URLs
- Experience timeline entries
- Achievement and certification content

All design tokens (colors, spacing, fonts) are defined as CSS custom properties at the top of `style.css`:

```css
:root {
  --bg-primary:    #0F172A;
  --color-primary: #2563EB;
  --color-accent:  #60A5FA;
  --color-text:    #F8FAFC;
  --color-muted:   #94A3B8;
}
```

---

## Planned Improvements

- Blog / writing section
- Dark/light theme toggle
- Project filter by technology
- Scroll-based counter animations tied to viewport
- PWA support (offline access, install prompt)

---

## License

© 2026 Chethan A. All rights reserved.

You may use this project as a reference or starting point for your own portfolio, but please do not republish it as-is or claim it as your own work.

---

## Author

**Chethan A**  
Final-Year CSE Student · Full Stack Developer · Java · Cloud

- GitHub: [@Chethan13032005](https://github.com/Chethan13032005)
- LinkedIn: [linkedin.com/in/achethan](https://www.linkedin.com/in/achethan/)
- Email: achethan777@gmail.com
