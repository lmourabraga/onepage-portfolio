# 🚀 Onepage Portfolio — React

![Version](https://img.shields.io/badge/version-1.0.0-22c55e?style=flat-square)
![React](https://img.shields.io/badge/React-19-61dafb?style=flat-square&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178c6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38bdf8?style=flat-square&logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646cff?style=flat-square&logo=vite&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Ready-2496ed?style=flat-square&logo=docker&logoColor=white)

## 👋 Welcome!

Welcome to **Onepage Portfolio — React**, created and open-sourced by **Luã Braga** ([lmourabraga.com](https://lmourabraga.com))!

I built and shared this project with the developer community so anyone can explore the architecture, customize it effortlessly, or use it as a launchpad for their own personal portfolio and technical blog. Every personal detail, navigation section, icon, social link, and multi-language translation (`EN`, `PT`, `FR`) lives in clean, modular JSON configuration files — meaning you can make the entire page your own without digging through component internals.

If you find this project helpful, leaving a ⭐ on GitHub or sharing your feedback is always appreciated!

---

## 🛠️ Tech Stack

- **⚡ Front-end Core:** React 19, Vite 8, TypeScript
- **🎨 Styling & Icons:** Tailwind CSS v4 & `react-icons` (centralized dynamic icon resolver for UI, tech, and social/brand icons)
- **🌐 Internationalization (i18n):** Built-in multi-language engine (`EN`, `PT`, `FR`) supporting localized UI copy, category badges, form placeholders, and full JSON post/section translations
- **🔍 Dynamic SEO:** Runtime `<title>`, `<meta name="description">`, Open Graph (`og:title`, `og:description`), `<html lang>`, and canonical URL synchronization powered directly by `src/data/general.json`
- **🐳 Containerization:** Multi-stage Docker build & production-ready Nginx config

---

## 📂 Project Structure

```text
src/
├── components/                # Reusable UI & section components
│   ├── ArticlesSection.tsx    # Home page articles carousel with localized category badges
│   ├── ArticlesSidebar.tsx    # Sticky category-aware search, popular posts & tag cloud sidebar
│   ├── ArticleThumbnail.tsx   # Post/project cover image with graceful fallback icon
│   ├── Breadcrumb.tsx         # Localized navigation breadcrumb trail
│   ├── CompactTagList.tsx     # Width-aware responsive #tag row with +N overflow counter
│   ├── ContactSection.tsx     # Contact info, social profiles & localized message form
│   ├── CosmicBackground.tsx   # Interactive animated particle & nebula canvas background
│   ├── DynamicIcon.tsx        # Centralized react-icons resolver mapped by JSON string keys
│   ├── ErrorBoundary.tsx      # React error boundary with diagnostic recovery screen
│   ├── ExperienceTimeline.tsx # Career timeline with localized roles, dates & locations
│   ├── Footer.tsx             # Footer brand & localized GitHub clone link
│   ├── Hero.tsx               # About section with localized bio & configurable CTA buttons
│   ├── Navbar.tsx             # Sticky header brand, active section spy, language switcher & socials
│   ├── ProjectsGrid.tsx       # Configurable multi-row projects grid with smooth Load More expansion
│   └── SkillsMatrix.tsx       # Technical skills grouped by localized category cards & icons
├── data/                      # Modular JSON data files, typed selectors & UI translations
│   ├── general.json           # Author metadata, languages (true/false), sections (true/false) & socials
│   ├── header.json            # Header brand icon/name/badge & navbar UI icons
│   ├── footer.json            # Footer brand icon/name & GitHub clone link/icons
│   ├── about.json             # About (Hero) avatar, localized summary & styled CTA buttons
│   ├── experience.json        # Career timeline icons, localized work history, education & certifications
│   ├── skills.json            # Localized skill category titles, icons & technical items
│   ├── projects.json          # Projects grid config & multi-language project case studies
│   ├── articles.json          # Articles section config & multi-language technical blog posts
│   ├── contact.json           # Contact section icons & social profiles toggle
│   ├── translations.ts        # Multi-language UI labels, badges & placeholders (EN, PT, FR)
│   └── index.ts               # Typed exports, localization resolvers & helper selectors
├── interfaces/                # Strict TypeScript contracts (ICommon, IProfile, IArticle, IComponents)
├── pages/                     # Route views (HomePage, AllArticlesPage, PostPage, SearchResultsPage, ErrorPage)
├── utils/                     # Helper utilities (seo.ts, scroll.ts, tags.ts)
├── App.tsx                    # Root hash router, language state & layout shell
├── index.css                  # Tailwind CSS v4 theme tokens & custom animations
└── main.tsx                   # Application entry point
```

---

## ⚙️ Managing Front-End Data & Configuration

Data is organized by responsibility inside **`src/data/`**, so you only need to edit the specific file for the section you want to customize:

| File | Purpose |
| :--- | :--- |
| `src/data/general.json` | Author `name`, localized `title` & `location`, `email`, `website`, active `languages`, active `sections`, `sectionOrder`, and global `socialProfiles`. Also drives dynamic SEO titles! |
| `src/data/header.json` | Header brand (`name`, `icon`, `href`, `badgeText`, `showBadge`), navbar icons, and `showSocialProfiles`. |
| `src/data/footer.json` | Footer brand (`name`, `icon`, `href`) and `"You can clone this page..."` link & icons (`cloneLink`). |
| `src/data/about.json` | Avatar URL, localized bio `summary`, and `buttons` (`href`, `icon`, `alignIcon`, `highlightedIcon`, `buttonType`, `enabled`). |
| `src/data/experience.json` | Timeline `periodIcon` & `locationIcon`, localized work `items` (`role`, `company`, `period`, `location`, `description`), `education`, and `certifications`. |
| `src/data/skills.json` | Localized skill `categories` (`Front-end`, `Back-end & Architecture`, `Infra`), category `icon`, `itemIcon`, and skill `items`. |
| `src/data/projects.json` | Grid layout config (`initialRows`, `cardsPerRow`, `rowsPerLoad`), icons, `sharePlatforms`, and multi-language project `items`. |
| `src/data/articles.json` | Carousel/list icons (`dateIcon`, `readIcon`, `viewAllIcon`), `sharePlatforms`, and multi-language blog post `items`. |
| `src/data/contact.json` | Contact card icons (`emailIcon`, `locationIcon`, `submitIcon`, `successIcon`) and `showSocialProfiles`. |
| `src/data/translations.ts` | Localized UI headings, buttons, badges, breadcrumbs, form placeholders, and footer copy for `en`, `pt`, and `fr`. |

---

### 🌍 1. General Settings: Languages, Sections & Social Profiles (`src/data/general.json`)

#### Activating / Deactivating Languages
Toggle any supported language (`en`, `pt`, `fr`) using `true` or `false`:

```json
{
  "name": "Luã Braga",
  "title": {
    "en": "Software Engineer",
    "pt": "Engenheiro de Software",
    "fr": "Ingénieur Logiciel"
  },
  "defaultLanguage": "en",
  "languages": {
    "en": true,
    "pt": true,
    "fr": true
  }
}
```

- Setting a language to `false` removes it from both desktop and mobile language selectors.
- If `defaultLanguage` is disabled, the app automatically falls back to the first enabled language.
- If only **one** language is enabled, the language switcher in the header hides automatically.
- Browser `<title>` and Open Graph tags automatically pull `name` and localized `title` from `general.json` — zero hardcoded strings in `seo.ts`!

#### Activating / Deactivating Menu Items & Page Sections
Control which sections render in **both** the `Navbar` and `HomePage` via `sections`, and reorder them anytime via `sectionOrder`:

```json
{
  "sections": {
    "about": true,
    "experience": true,
    "skills": true,
    "projects": true,
    "articles": true,
    "contact": true
  },
  "sectionOrder": [
    "about",
    "experience",
    "skills",
    "projects",
    "articles",
    "contact"
  ]
}
```

- **`true`**: Renders the section on the page and displays its link in the desktop and mobile menus.
- **`false`**: Hides both the section and its menu item (if `"articles"` or `"projects"` is `false`, its sub-routes are disabled; if `"experience"` or `"contact"` is `false`, any About CTA button pointing to `#experience` or `#contact` hides automatically).

#### Social Profiles
Configure all social links and icons in one place inside `src/data/general.json`:

```json
{
  "socialProfiles": [
    {
      "id": "github",
      "name": "GitHub",
      "url": "https://github.com/lmourabraga",
      "icon": "Github",
      "enabled": true,
      "showInHeader": true,
      "showInContact": true
    },
    {
      "id": "instagram",
      "name": "Instagram",
      "url": "https://instagram.com/yourhandle",
      "icon": "Instagram",
      "enabled": false,
      "showInHeader": false,
      "showInContact": true
    }
  ]
}
```

---

### 🧭 2. Header & Footer Configuration (`src/data/header.json` & `src/data/footer.json`)

**`src/data/header.json`:**
```json
{
  "brand": {
    "name": "Luã Braga",
    "icon": "Code2",
    "href": "#",
    "badgeText": "Porto, PT",
    "showBadge": true
  },
  "languageIcon": "Globe",
  "menuOpenIcon": "Menu",
  "menuCloseIcon": "X",
  "showSocialProfiles": true
}
```

**`src/data/footer.json`:**
```json
{
  "brand": {
    "name": "Luã Braga",
    "icon": "Code2",
    "href": "#"
  },
  "cloneLink": {
    "enabled": true,
    "url": "https://github.com/lmourabraga/onepage-portfolio",
    "icon": "Github",
    "externalIcon": "ExternalLink"
  }
}
```

- `cloneLink` renders the localized `"You can clone this page on my GitHub"` callout in the footer (`translations[lang].footer.cloneMsg`), or accepts a custom `label` (`string` or `{ "en": "...", "pt": "...", "fr": "..." }`).

---

### 👤 3. About Section & Button Styling (`src/data/about.json`)

```json
{
  "avatarUrl": "https://avatars.githubusercontent.com/u/6719938?v=4",
  "summary": {
    "en": "Versatile Software Engineer...",
    "pt": "Engenheiro de Software versátil...",
    "fr": "Ingénieur Logiciel polyvalent..."
  },
  "buttons": [
    {
      "id": "explore-career",
      "labelKey": "exploreCareer",
      "href": "#experience",
      "icon": "Download",
      "alignIcon": "left",
      "highlightedIcon": true,
      "buttonType": "transparent",
      "enabled": true
    },
    {
      "id": "get-in-touch",
      "labelKey": "getInTouch",
      "href": "#contact",
      "icon": "ArrowRight",
      "alignIcon": "right",
      "highlightedIcon": false,
      "buttonType": "solid",
      "enabled": true
    }
  ]
}
```

| Key | Values | Description |
| :--- | :--- | :--- |
| `href` | `string` | Section hash (e.g. `"#experience"`) or external URL (`https://...`). |
| `icon` | `string` | Any supported icon key from `DynamicIcon` (e.g. `"Download"`, `"ArrowRight"`). |
| `alignIcon` | `"left"` \| `"right"` | Places the icon to the left or right of the button label. |
| `highlightedIcon` | `true` \| `false` | `true` renders a brand-green icon (`text-brand-400`); `false` renders a white icon (`text-white`). |
| `buttonType` | `"solid"` \| `"transparent"` \| `"secondary"` | `"solid"` uses the green filled style; `"transparent"` uses a bordered glass style; `"secondary"` uses a dark slate surface. |
| `labelKey` / `label` | `string` \| `object` | Use `labelKey` (`"exploreCareer"` or `"getInTouch"`) for built-in translations, or `label` (`"Custom"` or `{ "en": "...", "pt": "...", "fr": "..." }`). |
| `enabled` | `boolean` | Set to `false` to hide an individual button. |
| `download` | `boolean` | Optional; triggers file download when linking to a CV/PDF. |

---

### 💼 4. Experience, Skills, Projects, Articles & Contact (`src/data/*.json`)

- **🌐 Flexible Multi-Language Fields (`ILocalizedText`):** Across `about.json`, `experience.json`, `skills.json`, `projects.json`, and `articles.json`, text fields accept **either** a plain `string` (used for all languages, e.g. `"company": "Americanas S.A."`) **or** a language map `{ "en": "...", "pt": "...", "fr": "..." }`.
- **📈 Experience (`src/data/experience.json`):** Supports localized `role` (job position), optional localized `company`, `period` (including `"Present"` / `"Atual"` / `"Présent"`), `location` (e.g. `"Lisbon - Portugal"` / `"Lisboa - Portugal"` / `"Lisbonne - Portugal"`), and `description`.
- **🧩 Skills (`src/data/skills.json`):** Each card in `categories` defines a localized `category` title (`{ "en": "Infra", "pt": "Infraestrutura", "fr": "Infrastructure" }`), header `icon`, badge `itemIcon`, and `items` array.
- **🚀 Projects (`src/data/projects.json`):** Configurable grid (`initialRows`, `cardsPerRow`, `rowsPerLoad`) with smooth height-animated **Load More** reveal, localized category badges (`Projects` / `Projetos` / `Projets`), and full multi-language case study posts (`#/project/<slug>`, `#all-projects`, `#/search?category=projects&...`).
- **📝 Articles (`src/data/articles.json`):** Responsive homepage carousel with localized category badges (`Articles` / `Artigos` / `Articles`), full multi-language technical posts, comments, social sharing, and archive/search routes (`#/post/<slug>`, `#all-articles`, `#/search`).
- **🏷️ Responsive Card Tags (`CompactTagList`):** Both **Projects** and **Articles** cards measure available width in real time to display only the `#tag` pills that fit cleanly on a single row, followed by a `+N` overflow badge.
- **✉️ Contact (`src/data/contact.json` & `translations.ts`):** Configurable icons, social profile links, and fully localized form labels, placeholders, and confirmation messages dynamically personalized with `general.json`'s `name`.

---

### 🎨 5. Supported Icon Keys (`react-icons`)

Icons are resolved case-insensitively in `src/components/DynamicIcon.tsx` via `react-icons`:

- **UI & Tech Icons:** `Code`, `Code2`, `Terminal`, `Layout`, `LayoutGrid`, `LayoutTemplate`, `LayoutDashboard`, `Server`, `Cloud`, `Database`, `Cpu`, `Download`, `ArrowRight`, `ArrowLeft`, `ArrowUp`, `ArrowDown`, `ArrowUpRight`, `ExternalLink`, `Link`, `Mail`, `Phone`, `MapPin`, `Globe`, `Menu`, `X`, `Check`, `CheckCircle2`, `Calendar`, `Clock`, `Send`, `Search`, `SearchX`, `TrendingUp`, `Tag`, `Rss`, `ChevronLeft`, `ChevronRight`, `ChevronUp`, `ChevronDown`, `BookOpen`, `User`, `Share2`, `Copy`, `MessageSquare`, `AlertTriangle`, `Home`, `RotateCcw`, `Briefcase`, `Sparkles`, `FileText`, `Folder`, `FolderGit2`.
- **Social & Brand Icons:** `Github`, `Gitlab`, `Linkedin`, `Facebook`, `Instagram`, `WhatsApp`, `XTwitter`, `Twitter`, `Youtube`, `Discord`, `Telegram`, `Medium`, `Dev`, `StackOverflow`, `Dribbble`, `Behance`, `Twitch`, `Tiktok`, `Threads`, `Bluesky`.

> 💡 **Tip — Adding more icons:** Import any icon from `react-icons/*` into `src/components/DynamicIcon.tsx` and register its lowercase key inside `RAW_ICON_MAP`.

---

## ⚡ Getting Started

### Local Development

1. **Clone the repository:**
   ```bash
   git clone https://github.com/lmourabraga/onepage-portfolio.git
   cd onepage-portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Lint and build for production:**
   ```bash
   npm run lint
   npm run build
   ```

5. Open `http://localhost:5173` in your browser.

---

## 🐳 Running with Docker

1. **Build and start the container with Docker Compose:**
   ```bash
   docker compose up --build
   ```

2. Access the containerized app at `http://localhost:8080`.

---

## 🏷️ Version Control & Changelog

We track releases here so new features, improvements, and fixes are easy to follow over time:

### `v1.0` (`1.0.0`) — Initial Release 🎉
- Modular JSON-driven single-page portfolio & blog architecture (`src/data/*.json`).
- Full **English (`EN`)**, **Portuguese (`PT`)**, and **French (`FR`)** localization across UI copy, About summary, Experience timeline, Skill category cards, Project case studies, Technical articles, category badges, Contact form placeholders, and Footer clone banner.
- Dynamic SEO metadata (`<title>`, Open Graph, `<html lang>`, canonical URLs) driven automatically by `general.json`.
- Configurable section visibility, custom section ordering, and animated multi-row Projects grid with smooth **Load More** expansion.
- Dedicated single-post, archive, tag filter, and search views shared across both **Projects** and **Articles**, with interactive local comments and social sharing.
- Interactive `CosmicBackground` canvas, responsive `CompactTagList` overflow calculation, and Docker + Nginx production setup.

*(Future versions, new features, and fixes will be listed above as the project evolves.)*

---

## 🤝 Contributing & Contact

Contributions, ideas, bug reports, and pull requests are super welcome! Feel free to fork this repository, open an issue, or submit a PR with enhancements.

💬 **Want to suggest improvements or explore development partnerships?**  
Get in touch directly with **Luã Braga** at **[contato@lmourabraga.com](mailto:contato@lmourabraga.com)** — I'd love to hear from you!
