# 🚀 Onepage Portfolio — React

![Version](https://img.shields.io/badge/version-1.1.0-22c55e?style=flat-square)
![React](https://img.shields.io/badge/React-19-61dafb?style=flat-square&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178c6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38bdf8?style=flat-square&logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646cff?style=flat-square&logo=vite&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-Tested-6e9f18?style=flat-square&logo=vitest&logoColor=white)
![Storybook](https://img.shields.io/badge/Storybook-10-ff4785?style=flat-square&logo=storybook&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-Ready-222222?style=flat-square&logo=githubpages&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Ready-2496ed?style=flat-square&logo=docker&logoColor=white)

## 👋 Welcome!

Welcome to **Onepage Portfolio — React**, created and open-sourced by **Luã Braga** ([lmourabraga.com](https://lmourabraga.com))!

I built and shared this project with the developer community so anyone can explore the architecture, customize it effortlessly, or use it as a launchpad for their own personal portfolio and technical blog. Structural settings, icons, toggles, and links live in modular JSON files, while **all translatable strings (`EN`, `PT`, `FR`) live in a single centralized file (`src/data/translations.ts`)** — meaning you can tailor or translate the entire portfolio without digging through components.

If you find this project helpful, leaving a ⭐ on GitHub or sharing your feedback is always appreciated!

---

## 🛠️ Tech Stack

- **⚡ Front-end Core:** React 19, Vite 8, TypeScript
- **🎨 Styling & Icons:** Tailwind CSS v4 & `react-icons` (centralized dynamic icon resolver for UI, tech, and social/brand icons)
- **🧱 Component Abstractions:** Reusable `OnepageSection` layout shell (`title` & `subtitle` boolean toggles) + unified `PostsSection` engine (`"load-more"` grid & `"carousel"` modes)
- **🌐 Centralized Internationalization (`translations.ts`):** Single source of truth for all text and localized URLs (`EN`, `PT`, `FR`), referenced via clean dot-path keys across all JSON configuration files
- **🔍 Dynamic SEO:** Runtime `<title>`, `<meta name="description">`, Open Graph (`og:title`, `og:description`), `<html lang>`, and canonical URL synchronization powered dynamically by `general.json` + `translations.ts`
- **🧪 Testing & Component Docs:** Unit & component test suites powered by **Vitest + React Testing Library**, alongside interactive UI documentation powered by **Storybook (`@storybook/react-vite`)**
- **🐳 Containerization:** Multi-stage Docker build & production-ready Nginx config
- **🌐 Static Deployment:** Zero-config GitHub Pages support via automated GitHub Actions CI/CD (`.github/workflows/deploy.yml`) and `gh-pages` CLI scripts

---

## 📂 Project Structure

Components, pages, data files, interfaces, and utilities are organized into isolated, domain-focused directories for effortless navigation:

```text
.github/
└── workflows/
    └── deploy.yml             # Automated GitHub Pages CI/CD build & deployment workflow
src/
├── __tests__/                 # Isolated 1-to-1 Vitest unit & component test suites
│   ├── common/                    # Breadcrumb, CosmicBackground, DynamicIcon, ErrorBoundary, Footer, Navbar
│   ├── posts/                     # CompactTagList, PostCard, PostsSidebar, PostThumbnail
│   ├── sections/                  # OnepageSection, AboutSection, ExperienceSection, SkillsSection, PostsSection, ContactSection
│   ├── data/                      # resolvers.test.ts (dot-path translations & post localization)
│   └── utils/                     # scroll.test.ts, seo.test.ts, tags.test.ts, text.test.ts
├── components/                # Isolated UI & domain component folders
│   ├── common/                # Global layout, navigation & shared primitives
│   │   ├── Breadcrumb.tsx         # Localized navigation breadcrumb trail
│   │   ├── CosmicBackground.tsx   # Interactive animated particle & nebula canvas
│   │   ├── DynamicIcon.tsx        # Centralized react-icons resolver mapped by JSON keys
│   │   ├── ErrorBoundary.tsx      # React error boundary with diagnostic recovery screen
│   │   ├── Footer.tsx             # Footer brand & GitHub clone link
│   │   ├── Navbar.tsx             # Sticky header brand, active section spy, language & socials
│   │   └── index.ts               # Common components barrel export
│   ├── posts/                 # Shared post UI components (used by Projects & Articles)
│   │   ├── CompactTagList.tsx     # Width-aware responsive #tag row with +N overflow counter
│   │   ├── PostCard.tsx           # Reusable post card supporting compact & featured variants
│   │   ├── PostsSidebar.tsx       # Sticky category-aware search, popular posts & tag cloud
│   │   ├── PostThumbnail.tsx      # Post cover image with graceful fallback icon
│   │   └── index.ts               # Post components barrel export
│   ├── sections/              # Homepage wrapper & individual section content components
│   │   ├── OnepageSection.tsx     # Reusable section shell (boolean title & subtitle + content)
│   │   ├── AboutSection.tsx       # Hero / About avatar, localized bio & configurable CTAs
│   │   ├── ExperienceSection.tsx  # Career timeline with localized roles, dates & locations
│   │   ├── SkillsSection.tsx      # Technical skills grouped by localized category cards
│   │   ├── PostsSection.tsx       # Unified posts listing ("load-more" grid | "carousel")
│   │   ├── ContactSection.tsx     # Contact info, social profiles & localized message form
│   │   └── index.ts               # Section components barrel export
│   └── index.ts               # Root components barrel export
├── data/                      # Modular JSON config files, resolvers & centralized translations
│   ├── general.json               # Active languages, sections, sectionOrder, socials & general keys
│   ├── header.json                # Header brand keys/icon/showBadge & navbar UI icons
│   ├── footer.json                # Footer brand & cloneLink keys/icons
│   ├── about.json                 # Avatar URL, summary key & styled CTA button configs
│   ├── experience.json            # Timeline icons & career/education/certification item keys
│   ├── skills.json                # Skill category keys, icons & technical items
│   ├── projects.json              # Projects grid config, icons & project post keys
│   ├── articles.json              # Articles config, icons & blog post keys
│   ├── contact.json               # Contact section icons & social profiles toggle
│   ├── translations.ts            # Single source of truth for ALL localized strings (EN, PT, FR)
│   └── index.ts                   # Typed exports, dot-path translation resolver & post helpers
├── interfaces/                # Strict TypeScript contracts
│   ├── ICommon.ts                 # Language, SectionId, PostCategory, PostListingType & SEO types
│   ├── IProfile.ts                # JSON configuration interfaces (General, Header, Footer, etc.)
│   ├── IPost.ts                   # Unified raw & localized post, comment & share interfaces
│   ├── IComponents.ts             # Component & page prop contracts
│   └── index.ts                   # Interfaces barrel export
├── pages/                     # Top-level route views
│   ├── HomePage.tsx               # Composes active sections via OnepageSection wrappers
│   ├── AllPostsPage.tsx           # Paginated archive view shared by Projects & Articles
│   ├── PostPage.tsx               # Single post view with comments, tags & social sharing
│   ├── SearchResultsPage.tsx      # Query & #tag search view shared by Projects & Articles
│   ├── ErrorPage.tsx              # Graceful fallback & diagnostic view
│   └── index.ts                   # Pages barrel export
├── stories/                   # Isolated 1-to-1 Storybook component documentation
│   ├── common/                    # Breadcrumb, CosmicBackground, DynamicIcon, ErrorBoundary, Footer, Navbar
│   ├── posts/                     # CompactTagList, PostCard, PostsSidebar, PostThumbnail
│   └── sections/                  # OnepageSection, AboutSection, ExperienceSection, SkillsSection, PostsSection, ContactSection
├── test/                      # Vitest jsdom environment & Testing Library setup (setup.ts)
├── utils/                     # Pure helper utilities
│   ├── scroll.ts                  # Sticky-header-aware smooth section scrolling
│   ├── seo.ts                     # Dynamic document title, Open Graph & canonical updater
│   ├── tags.ts                    # Tag truncation & overflow helpers
│   └── text.ts                    # HTML entity decoder for clean plain-text post rendering
├── App.tsx                    # Root hash router, language state & layout shell
├── index.css                  # Global Tailwind CSS styles & custom animations
└── main.tsx                   # Application entry point
```

---

## 🧩 Component Abstractions (`OnepageSection` & `PostsSection`)

To keep the codebase DRY, readable, and easy to extend, all homepage sections follow two core abstractions:

### 1. `OnepageSection` Wrapper (`src/components/sections/OnepageSection.tsx`)

Every section on `HomePage` follows the same structural pattern (**Title + Subtitle + Content**), except **About**, which goes straight into its hero content without a section heading. `OnepageSection` encapsulates section spacing, container alignment, and optional localized headings via boolean `title` and `subtitle` props:

```tsx
{/* About hides title & subtitle */}
<OnepageSection id="about" lang={lang} title={false} subtitle={false}>
  <AboutSection lang={lang} />
</OnepageSection>

{/* Experience, Skills, Projects, Articles & Contact enable title & subtitle */}
<OnepageSection id="experience" lang={lang} title subtitle>
  <ExperienceSection lang={lang} />
</OnepageSection>
```

### 2. Unified `PostsSection` (`src/components/sections/PostsSection.tsx`)

While the UI presents **Projects** and **Articles** as two distinct content sections, under the hood both are **Posts** sharing `PostsSection`, `PostCard`, `PostsSidebar`, `PostThumbnail`, `AllPostsPage`, `PostPage`, and `SearchResultsPage`. You select how a post collection renders on the homepage via the `listingType` prop:

| `listingType` | Behavior | Default Usage |
| :--- | :--- | :--- |
| `"load-more"` | Multi-column responsive grid (`initialRows`, `cardsPerRow`, `rowsPerLoad`) with smooth height-animated **Load More** expansion. | `category="projects"` |
| `"carousel"` | Horizontal multi-slide carousel with desktop/mobile navigation arrows, slide dots, and a **View All** archive button. | `category="articles"` |

```tsx
<PostsSection lang={lang} category="projects" listingType="load-more" ... />
<PostsSection lang={lang} category="articles" listingType="carousel" ... />
```

---

## ⚙️ Managing Data & Centralized Translations

Configuration is cleanly separated between **structure/layout (`src/data/*.json`)** and **all localized strings (`src/data/translations.ts`)**:

- **`src/data/translations.ts`** holds every string in the application across `en`, `pt`, and `fr` — including brand names, localized links (`href` / `url`), city badges, bio summary, experience history, skill card titles, project case studies, technical articles, form placeholders, and UI labels.
- **`src/data/*.json`** files store structural configuration (booleans, icons, dates, images, tags, grid numbers) and reference strings from `translations.ts` using dot-path keys (for example, `"about.summary"` or `"footer.cloneLink.label"`), resolved automatically via `resolveLocalizedText()`.

| File | Purpose |
| :--- | :--- |
| `src/data/translations.ts` | **Single source of truth** for all localized text & URLs across `en`, `pt`, and `fr`. |
| `src/data/general.json` | Active `languages`, active `sections`, `sectionOrder`, `socialProfiles`, and author metadata keys (`general.*`). |
| `src/data/header.json` | Header brand keys (`header.brand.name`, `header.brand.href`, `header.brand.badgeText`), icons, and toggles. |
| `src/data/footer.json` | Footer brand keys (`footer.brand.*`) and `cloneLink` config (`footer.cloneLink.url`, `footer.cloneLink.label`, icons). |
| `src/data/about.json` | Avatar URL, `about.summary` key, and CTA `buttons` (`label`, `href`, `icon`, `alignIcon`, `highlightedIcon`, `buttonType`). |
| `src/data/experience.json` | Timeline icons and item keys (`experience.items.<id>.*`, `experience.education.<id>.*`, `experience.certifications.<id>.*`). |
| `src/data/skills.json` | Skill category title keys (`skills.categories.<id>`), category `icon`, `itemIcon`, and technical `items`. |
| `src/data/projects.json` | Grid layout config (`initialRows`, `cardsPerRow`, `rowsPerLoad`), icons, `sharePlatforms`, and project keys (`projects.posts.<slug>.*`). |
| `src/data/articles.json` | Carousel/list icons (`dateIcon`, `readIcon`, `viewAllIcon`), `sharePlatforms`, and article keys (`articles.posts.<slug>.*`). |
| `src/data/contact.json` | Contact card icons (`emailIcon`, `locationIcon`, `submitIcon`, `successIcon`) and `showSocialProfiles`. |

---

### 🌍 1. General Settings: Languages, Sections & Social Profiles (`src/data/general.json`)

#### Setting the Default Language & Toggling Languages

Choose which language loads first via `defaultLanguage`, and toggle any available language (`en`, `pt`, `fr`) using `true` or `false` in `src/data/general.json`:

```json
{
  "name": "general.name",
  "title": "general.title",
  "email": "general.email",
  "location": "general.location",
  "website": "general.website",
  "defaultLanguage": "en",
  "languages": {
    "en": true,
    "pt": true,
    "fr": true
  }
}
```

- **Default Language (`defaultLanguage`):** Set `"defaultLanguage"` to any enabled language code (for example, `"pt"` or `"fr"`) so visitors see that language first when opening the page. If the configured `defaultLanguage` is disabled, the app automatically falls back to the first enabled language in `"languages"`.
- **Enabling / Disabling Languages (`languages`):** Setting a language to `false` removes it from both desktop and mobile language selectors. If only **one** language is set to `true`, the language switcher in the header hides automatically.
- **Dynamic SEO:** Browser `<title>`, `<html lang>`, and Open Graph tags automatically resolve `general.name` and `general.title` for the active language from `translations.ts`.

#### Adding a New Language (e.g. Spanish `es`)

Because TypeScript types (`Language = keyof typeof translations`) and dropdown labels are inferred automatically, adding a brand-new language requires **zero component or interface changes** — only two quick steps:

1. **Add the translation dictionary in `src/data/translations.ts`:**  
   Duplicate an existing language block (such as `"en"`) as a new top-level key (e.g. `"es": { ... }`) inside `translations` and translate its values.
2. **Enable it in `src/data/general.json`:**  
   Add the new code to `"languages"` (and optionally set it as `"defaultLanguage"`):
   ```json
   {
     "defaultLanguage": "es",
     "languages": {
       "en": true,
       "pt": true,
       "fr": true,
       "es": true
     }
   }
   ```
   The `ES` option will appear automatically in the desktop and mobile language switchers!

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
      "name": "general.social.github",
      "url": "https://github.com/lmourabraga",
      "icon": "Github",
      "enabled": true,
      "showInHeader": true,
      "showInContact": true
    },
    {
      "id": "instagram",
      "name": "general.social.instagram",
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
    "name": "header.brand.name",
    "icon": "Code2",
    "href": "header.brand.href",
    "badgeText": "header.brand.badgeText",
    "showBadge": true
  },
  "languageIcon": "Globe",
  "menuOpenIcon": "Menu",
  "menuCloseIcon": "X",
  "showSocialProfiles": true
}
```

- Because `name`, `href`, and `badgeText` point to `translations.ts`, each language can define its own brand title, localized destination URL (e.g. `"https://mylink.com/en"`, `"https://mylink.com/pt"`, `"https://mylink.com/fr"`, or `"#"`), and localized city badge (e.g. `"Lisbon, PT"`, `"Lisboa, PT"`, `"Lisbonne, PT"`).

**`src/data/footer.json`:**

```json
{
  "brand": {
    "name": "footer.brand.name",
    "icon": "Code2",
    "href": "footer.brand.href"
  },
  "cloneLink": {
    "enabled": true,
    "url": "footer.cloneLink.url",
    "icon": "Github",
    "externalIcon": "ExternalLink",
    "label": "footer.cloneLink.label"
  }
}
```

- `footer.json` keeps only clean translation keys (`footer.brand.name`, `footer.brand.href`, `footer.cloneLink.url`, `footer.cloneLink.label`), while all localized strings live inside `src/data/translations.ts`.

---

### 👤 3. About Section & Button Styling (`src/data/about.json`)

```json
{
  "avatarUrl": "https://avatars.githubusercontent.com/u/6719938?v=4",
  "summary": "about.summary",
  "buttons": [
    {
      "id": "explore-career",
      "label": "about.buttons.exploreCareer.label",
      "href": "about.buttons.exploreCareer.href",
      "icon": "ArrowDown",
      "alignIcon": "left",
      "highlightedIcon": true,
      "buttonType": "transparent",
      "enabled": true
    },
    {
      "id": "get-in-touch",
      "label": "about.buttons.getInTouch.label",
      "href": "about.buttons.getInTouch.href",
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
| `summary` | `string` | Translation key in `translations.ts` (`"about.summary"`). |
| `label` | `string` | Translation key for the button label (e.g. `"about.buttons.exploreCareer.label"`). |
| `href` | `string` | Translation key in `translations.ts` resolving to a section hash (`"#experience"`) or localized external/PDF URL (`"https://..."`). |
| `icon` | `string` | Any supported icon key from `DynamicIcon` (e.g. `"ArrowDown"`, `"ArrowRight"`). |
| `alignIcon` | `"left"` \| `"right"` | Places the icon to the left or right of the button label. |
| `highlightedIcon` | `true` \| `false` | `true` renders a brand-green icon (`text-brand-400`); `false` renders a white icon (`text-white`). |
| `buttonType` | `"solid"` \| `"transparent"` \| `"secondary"` | `"solid"` uses the green filled style; `"transparent"` uses a bordered glass style; `"secondary"` uses a dark slate surface. |
| `enabled` | `boolean` | Set to `false` to hide an individual button. |
| `download` | `boolean` | Optional; triggers file download when linking to a CV/PDF. |

---

### 💼 4. Experience, Skills, Projects, Articles & Contact (`src/data/*.json`)

- **📈 Experience (`src/data/experience.json`):** Each item references `experience.items.<id>.role`, `company`, `period`, `location`, and `description` inside `translations.ts`.
- **🧩 Skills (`src/data/skills.json`):** Each card references `skills.categories.<id>` inside `translations.ts` for its localized card heading alongside its `icon`, `itemIcon`, and technical `items`.
- **🚀 Projects (`src/data/projects.json`) & 📝 Articles (`src/data/articles.json`):** Post items keep structural metadata (`id`, `slug`, `date`, `image`, `tags`, `popular`) in JSON while sourcing `title`, `excerpt`, `readTime`, `category`, `author`, and HTML `content` from `projects.posts.<slug>.*` and `articles.posts.<slug>.*` in `translations.ts`.
- **🏷️ Responsive Card Tags (`CompactTagList`):** Post cards measure available width in real time to display only the `#tag` pills that fit cleanly on a single row, followed by a `+N` overflow badge.
- **✉️ Contact (`src/data/contact.json` & `translations.ts`):** Configurable icons and social toggles in `contact.json`, with all labels, placeholders, and confirmation copy managed in `translations.ts`.

---

### 🎨 5. Supported Icon Keys (`react-icons`)

Icons are resolved case-insensitively in `src/components/common/DynamicIcon.tsx` via `react-icons`:

- **UI & Tech Icons:** `Code`, `Code2`, `Terminal`, `Layout`, `LayoutGrid`, `LayoutTemplate`, `LayoutDashboard`, `Server`, `Cloud`, `Database`, `Cpu`, `Download`, `ArrowRight`, `ArrowLeft`, `ArrowUp`, `ArrowDown`, `ArrowUpRight`, `ExternalLink`, `Link`, `Mail`, `Phone`, `MapPin`, `Globe`, `Menu`, `X`, `Check`, `CheckCircle2`, `Calendar`, `Clock`, `Send`, `Search`, `SearchX`, `TrendingUp`, `Tag`, `Rss`, `ChevronLeft`, `ChevronRight`, `ChevronUp`, `ChevronDown`, `BookOpen`, `User`, `Share2`, `Copy`, `MessageSquare`, `AlertTriangle`, `Home`, `RotateCcw`, `Briefcase`, `Sparkles`, `FileText`, `Folder`, `FolderGit2`.
- **Social & Brand Icons:** `Github`, `Gitlab`, `Linkedin`, `Facebook`, `Instagram`, `WhatsApp`, `XTwitter`, `Twitter`, `Youtube`, `Discord`, `Telegram`, `Medium`, `Dev`, `StackOverflow`, `Dribbble`, `Behance`, `Twitch`, `Tiktok`, `Threads`, `Bluesky`.

> 💡 **Tip — Adding more icons:** Import any icon from `react-icons/*` into `src/components/common/DynamicIcon.tsx` and register its lowercase key inside `RAW_ICON_MAP`.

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

4. **Run unit tests, lint, and build for production:**

   ```bash
   npm test
   npm run lint
   npm run build
   ```

5. Open `http://localhost:5173` in your browser.

---

## 🧪 Unit Testing & 📚 Storybook Documentation

### Running Unit & Component Tests (`Vitest`)

Tests are written with **Vitest** and **React Testing Library** inside `src/__tests__/`, covering translation dot-path resolvers, multi-language post localization, SEO metadata updates, tag overflow logic, common layout components, `OnepageSection` boolean toggles, and `PostsSection` (`"load-more"` & `"carousel"` modes):

```bash
# Run the full test suite once (CI / pre-commit)
npm test

# Run Vitest in interactive watch mode
npm run test:watch
```

### Exploring Components in `Storybook`

Every reusable component across `common/`, `posts/`, and `sections/` is documented with interactive controls (`lang`, `listingType`, `OnepageSection` boolean props, icon gallery, card variants, etc.) inside `src/stories/`:

```bash
# Start the interactive Storybook workshop on http://localhost:6006
npm run storybook

# Build a static Storybook documentation site (outputs to storybook-static/)
npm run build-storybook
```

---

## 🐳 Running with Docker

1. **Build and start the container with Docker Compose:**

   ```bash
   docker compose up --build
   ```

2. Access the containerized app at `http://localhost:8080`.

---

## 🌐 Deploying to GitHub Pages

This repository is pre-configured out of the box for **free GitHub Pages hosting** — whether you deploy under a repository subpath (`https://YOUR_USERNAME.github.io/onepage-portfolio/`), a root user site (`https://YOUR_USERNAME.github.io/`), or a custom domain (`vite.config.ts` uses `base: process.env.VITE_BASE_PATH || './'`).

### Option A: Automatic CI/CD with GitHub Actions (Recommended)

A ready-to-use workflow is included at `.github/workflows/deploy.yml`:

1. On GitHub, open **Settings → Pages** in your forked repository.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. Push your commits to `main` (or trigger **Deploy to GitHub Pages** manually from the **Actions** tab). GitHub will automatically build and publish your site!

### Option B: One-Command CLI Deploy (`gh-pages`)

`gh-pages` is already installed and wired up in `package.json`:

1. Run the deploy script from your terminal:

   ```bash
   npm run deploy
   ```

   *(This runs `predeploy` → `npm run build` and pushes `dist/` to the `gh-pages` branch.)*

2. On GitHub, open **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**, select **`gh-pages`** with **`/ (root)`**, and click **Save**.

---

## 🏷️ Version Control & Changelog

We track releases here so new features, improvements, and fixes are easy to follow over time:

### `v1.1` (`1.1.0`) — GitHub Pages & Open-Source Template Readiness 🌐

- Pre-configured Vite (`base: process.env.VITE_BASE_PATH || './'`) and subpath-safe fallback navigation so forks work out of the box on GitHub Pages subpaths (`/onepage-portfolio/`), root user sites (`username.github.io`), and custom domains.
- Added automated GitHub Actions Pages deployment workflow (`.github/workflows/deploy.yml`) and pre-installed `gh-pages` (`npm run deploy`) for one-command CLI publishing.
- Updated repository clone links and added step-by-step GitHub Pages deployment instructions to `README.md`.

### `v1.0` (`1.0.0`) — Initial Release 🎉

- Modular JSON-driven single-page portfolio & blog architecture (`src/data/*.json`) paired with centralized multi-language strings in `src/data/translations.ts` (`EN`, `PT`, `FR`).
- Isolated component architecture (`common/`, `posts/`, `sections/`) featuring `OnepageSection` (boolean `title` & `subtitle` toggles) and a unified `PostsSection` supporting both `"load-more"` grid and `"carousel"` modes.
- Dynamic SEO metadata (`<title>`, Open Graph, `<html lang>`, canonical URLs) driven automatically by `general.json` and `translations.ts`.
- Dedicated `AllPostsPage`, `PostPage`, and `SearchResultsPage` views shared across both **Projects** and **Articles**, with interactive local comments and social sharing.
- Automated unit & component test suites with **Vitest + React Testing Library** and interactive component documentation powered by **Storybook**.
- Interactive `CosmicBackground` canvas, responsive `CompactTagList` overflow calculation, and Docker + Nginx production setup.

---

## 🤝 Contributing & Contact

Contributions, ideas, bug reports, and pull requests are super welcome! Feel free to fork this repository, open an issue, or submit a PR with enhancements.

💬 **Want to suggest improvements or explore development partnerships?**  
Get in touch directly with **Luã Braga** at **[contato@lmourabraga.com](mailto:contato@lmourabraga.com)** — I'd love to hear from you!
