# Luã Braga — Portfolio (`lmourabraga.com`)

Welcome! This is the open-source front-end of my personal portfolio and technical blog ([lmourabraga.com](https://lmourabraga.com)).

I built and shared this project with the developer community so anyone can explore the code, customize it, or use it as a starting point for their own portfolio. Feel free to clone, fork, adapt, and make it your own — all personal details, links, icons, languages, and page sections are organized into dedicated JSON files so you can tailor everything without digging through components. If you find it helpful, a star on GitHub or sharing feedback is always appreciated!

---

## Tech Stack

- **Front-end:** React 19, Vite, TypeScript
- **Styling & Icons:** Tailwind CSS v4, `react-icons` (Lucide UI icons + Font Awesome 6 social/brand icons)
- **Containerization:** Docker & Nginx

---

## Project Structure

```text
src/
├── assets/          # Static assets & images
├── components/      # Reusable UI & section components
│   ├── DynamicIcon.tsx        # Centralized react-icons resolver mapped by JSON string keys
│   ├── Navbar.tsx             # Header brand, menu links, language selector & social icons
│   ├── Hero.tsx               # About section with configurable CTA buttons
│   ├── ExperienceTimeline.tsx # Career timeline
│   ├── SkillsMatrix.tsx       # Technical skills grouped by category & icon
│   ├── ProjectsGrid.tsx       # Configurable multi-row projects grid with smooth Load More expansion
│   ├── ArticlesSection.tsx    # Home page articles carousel
│   ├── ArticleThumbnail.tsx   # Post/project cover image with graceful fallback icon
│   ├── CompactTagList.tsx     # Width-aware responsive #tag row with +N overflow counter
│   ├── ArticlesSidebar.tsx    # Sticky category-aware search, popular posts & tag cloud sidebar
│   ├── Breadcrumb.tsx         # Navigation breadcrumb trail
│   ├── ContactSection.tsx     # Contact info, social profiles & message form
│   └── Footer.tsx             # Footer brand & GitHub clone link
├── data/            # Modular JSON data files, typed selectors & UI translations
│   ├── general.json           # Site metadata, languages (true/false), sections (true/false) & social profiles
│   ├── header.json            # Header brand icon/name/badge & navbar UI icons
│   ├── footer.json            # Footer brand icon/name & GitHub clone link/icons
│   ├── about.json             # About (Hero) avatar, summary & styled CTA buttons
│   ├── experience.json        # Career timeline icons, work history, education & certifications
│   ├── skills.json            # Technical skill categories, category icons & items
│   ├── projects.json          # Projects grid config (initialRows, cardsPerRow, rowsPerLoad) & case studies
│   ├── articles.json          # Articles section icons, share platforms & blog posts
│   ├── contact.json           # Contact section icons & social profiles toggle
│   ├── translations.ts        # Multi-language UI copy (EN, PT, FR)
│   └── index.ts               # Typed exports & helper selectors
├── interfaces/      # TypeScript interfaces (ICommon, IProfile, IArticle, IComponents)
├── pages/           # Route views (HomePage, AllArticlesPage, PostPage, SearchResultsPage, ErrorPage)
├── utils/           # SEO metadata & tag utilities
├── App.tsx          # Root router & layout shell
└── main.tsx         # Application entry point
```

---

## Managing Front-End Data & Configuration

Data is split cleanly by responsibility inside **`src/data/`**, so you only open the specific JSON file for the part of the page you want to customize:

| File | Purpose |
| :--- | :--- |
| `src/data/general.json` | Author name, title, email, location, website, active languages, active sections, section order, and global social profiles. |
| `src/data/header.json` | Header brand (`name`, `icon`, `href`, location `badgeText`, `showBadge`), language/menu icons, and `showSocialProfiles`. |
| `src/data/footer.json` | Footer brand (`name`, `icon`, `href`) and `"You can clone this page..."` link & icons (`cloneLink`). |
| `src/data/about.json` | Avatar URL, bio `summary`, and `buttons` (`href`, `icon`, `alignIcon`, `highlightedIcon`, `buttonType`, `enabled`). |
| `src/data/experience.json` | Timeline `periodIcon` & `locationIcon`, work `items`, `education`, and `certifications`. |
| `src/data/skills.json` | Skill `categories` (`Front-end`, `Back-end & Architecture`, `Infra`), category `icon`, `itemIcon`, and skill `items`. |
| `src/data/projects.json` | Projects grid layout config (`initialRows`, `cardsPerRow`, `rowsPerLoad`), icons (`dateIcon`, `readIcon`, `loadMoreIcon`), `sharePlatforms`, and project post `items`. |
| `src/data/articles.json` | Articles section icons (`dateIcon`, `readIcon`, `viewAllIcon`), `sharePlatforms`, and blog post `items`. |
| `src/data/contact.json` | Contact card icons (`emailIcon`, `locationIcon`, `submitIcon`, `successIcon`) and `showSocialProfiles`. |
| `src/data/translations.ts` | Localized UI labels and headings for `en`, `pt`, and `fr`. |

---

### 1. General Settings: Languages, Sections & Social Profiles (`src/data/general.json`)

#### Activating / Deactivating Languages
Toggle any supported language (`en`, `pt`, `fr`) using `true` or `false`:

```json
{
  "defaultLanguage": "en",
  "languages": {
    "en": true,
    "pt": true,
    "fr": true
  }
}
```

- Setting a language to `false` removes it from the desktop and mobile language dropdowns.
- If `defaultLanguage` is disabled, the app automatically falls back to the first enabled language.
- If only **one** language is set to `true`, the language switcher in the header hides automatically.

#### Activating / Deactivating Menu Items & Page Sections
Control which sections appear in **both** the navigation menu (`Navbar`) and the `HomePage` via `sections`, and customize their order via `sectionOrder`:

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

- **`true`**: Renders the section on the page and displays its corresponding link in the desktop and mobile menus.
- **`false`**: Hides both the section and its menu item (if `"articles": false`, article sub-routes and CTA links are also disabled; if `"experience"` or `"contact"` is `false`, any About button pointing to `#experience` or `#contact` hides automatically).

#### Social Profiles
Manage your social URLs and icons in one place in `src/data/general.json`:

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

- Toggle `enabled`, `showInHeader`, and `showInContact` independently (or override `socialProfiles` directly inside `header.json` or `contact.json` if needed).

---

### 2. Header & Footer Configuration (`src/data/header.json` & `src/data/footer.json`)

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
    "url": "https://github.com/lmourabraga/portfolio",
    "icon": "Github",
    "externalIcon": "ExternalLink"
  }
}
```

- `cloneLink` manages the `"You can clone this page on my GitHub"` block (`enabled`, `url`, leading `icon`, trailing `externalIcon`, and an optional `label` string or `{ "en": "...", "pt": "...", "fr": "..." }` override).

---

### 3. About Section & Button Styling (`src/data/about.json`)

```json
{
  "avatarUrl": "https://avatars.githubusercontent.com/u/6719938?v=4",
  "summary": "Versatile Software Engineer...",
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
| `highlightedIcon` | `true` \| `false` | `true` renders a green icon (`text-brand-400`); `false` renders a white icon (`text-white`). |
| `buttonType` | `"solid"` \| `"transparent"` \| `"secondary"` | `"solid"` uses the green filled background; `"transparent"` uses a transparent bordered style; `"secondary"` uses a dark slate background. |
| `labelKey` / `label` | `string` \| `object` | Use `labelKey` (`"exploreCareer"` or `"getInTouch"`) for built-in translations, or `label` (`"Custom"` or `{ "en": "...", "pt": "...", "fr": "..." }`) for custom text. |
| `enabled` | `boolean` | Set to `false` to hide an individual button. |
| `download` | `boolean` | Optional; triggers browser file download when linking to a CV/PDF. |

---

### 4. Skills, Experience, Projects, Articles & Contact (`src/data/*.json`)

- **Skills (`src/data/skills.json`):** Each block in `categories` defines its `category` title, header `icon` (e.g. `"Layout"`, `"Server"`, `"Cloud"`), badge `itemIcon` (`"CheckCircle2"`), and `items` array.
- **Experience (`src/data/experience.json`):** Defines timeline `periodIcon` (`"Calendar"`), `locationIcon` (`"MapPin"`), career `items`, `education`, and `certifications`.
- **Projects (`src/data/projects.json`):** Configured like a post category sharing the single-post (`#/project/<slug>`), breadcrumb archive (`#all-projects`), and tag/search (`#/search?category=projects&...`) templates with Articles:
  - `initialRows`: Number of rows rendered initially on the homepage (e.g. `1` or `2`).
  - `cardsPerRow`: Number of project cards per line on desktop (`1`–`6`, default `4`).
  - `rowsPerLoad`: Number of rows smoothly revealed each time **Load More** is clicked (default `1`).
  - `dateIcon`, `readIcon`, `loadMoreIcon`, `sharePlatforms`, and illustrated project post `items` (`slug`, `title`, `excerpt`, `date`, `image`, `category`, `tags`, `readTime`, `author`, `content`).
- **Articles (`src/data/articles.json`):** Defines `dateIcon`, `readIcon`, `viewAllIcon`, `sharePlatforms` (using `{url}` and `{title}` placeholders), and blog post `items` rendered in a homepage carousel with `#/post/<slug>`, `#all-articles`, and `#/search` views.
- **Responsive Card Tags (`CompactTagList`):** Both **Projects** and **Articles** cards display clickable `#tag` pills on the bottom-left row alongside **See project** / **Read Article**, dynamically measuring card width so only the exact tags that fit are shown followed by a `+N` counter.
- **Contact (`src/data/contact.json`):** Defines `emailIcon`, `locationIcon`, `submitIcon`, `successIcon`, and `showSocialProfiles`.

---

### 5. Supported Icon Keys (`react-icons`)

Icons are resolved case-insensitively in `src/components/DynamicIcon.tsx` using `react-icons/lu` (UI icons) and `react-icons/fa6` (brand & social icons):

- **UI & Tech Icons:** `Code`, `Code2`, `Terminal`, `Layout`, `LayoutGrid`, `LayoutTemplate`, `LayoutDashboard`, `Server`, `Cloud`, `Database`, `Cpu`, `Download`, `ArrowRight`, `ArrowLeft`, `ArrowUp`, `ArrowDown`, `ArrowUpRight`, `ExternalLink`, `Link`, `Mail`, `Phone`, `MapPin`, `Globe`, `Menu`, `X`, `Check`, `CheckCircle2`, `Calendar`, `Clock`, `Send`, `Search`, `SearchX`, `TrendingUp`, `Tag`, `Rss`, `ChevronLeft`, `ChevronRight`, `ChevronUp`, `ChevronDown`, `BookOpen`, `User`, `Share2`, `Copy`, `MessageSquare`, `AlertTriangle`, `Home`, `RotateCcw`, `Briefcase`, `Sparkles`, `FileText`, `Folder`, `FolderGit2`.
- **Social & Brand Icons:** `Github`, `Gitlab`, `Linkedin`, `Facebook`, `Instagram`, `WhatsApp`, `XTwitter`, `Twitter`, `Youtube`, `Discord`, `Telegram`, `Medium`, `Dev`, `StackOverflow`, `Dribbble`, `Behance`, `Twitch`, `Tiktok`, `Threads`, `Bluesky`.

> **Adding more icons:** Import any icon from `react-icons/*` (e.g. `react-icons/lu`, `react-icons/fa6`, `react-icons/si`) into `src/components/DynamicIcon.tsx` and register its lowercase key in `RAW_ICON_MAP`.

---

## Getting Started

### Local Development

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run development server:
   ```bash
   npm run dev
   ```

3. Lint and build for production:
   ```bash
   npm run lint
   npm run build
   ```

4. Open `http://localhost:5173` in your browser.

---

## Running with Docker

1. Build and run using Docker Compose:
   ```bash
   docker-compose up --build
   ```

2. Access the containerized application at `http://localhost:8080`.
