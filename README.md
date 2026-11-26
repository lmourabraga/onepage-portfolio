# Luã Braga — Portfolio (`lmourabraga.com`)

Professional portfolio and technical blog of **Luã Braga**, Software Engineer with 15 years of end-to-end development experience.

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
│   ├── ProjectsGrid.tsx       # Featured projects & case studies
│   ├── ArticlesSection.tsx    # Home page articles carousel
│   ├── ContactSection.tsx     # Contact info, social profiles & message form
│   └── Footer.tsx             # Footer brand & GitHub clone link
├── data/            # Centralized JSON data, helpers & UI translations
│   ├── profile.json           # Single source of truth for profile, links, icons, languages & sections
│   ├── profile.ts             # Typed selectors & helpers over profile.json
│   ├── mockArticles.json      # Local blog articles & comments
│   └── translations.ts        # Multi-language UI copy (EN, PT, FR)
├── interfaces/      # TypeScript interfaces (ICommon, IProfile, IArticle, IComponents)
├── pages/           # Route views (HomePage, AllArticlesPage, PostPage, SearchResultsPage, ErrorPage)
├── utils/           # SEO metadata & tag utilities
├── App.tsx          # Root router & layout shell
└── main.tsx         # Application entry point
```

---

## Managing Front-End Data & Configuration

All profile details, links, icons, button styles, active languages, and visible page sections are managed in **`src/data/profile.json`** — no hardcoded links or icon imports need to be edited inside React components.

### 1. Activating / Deactivating Languages

In `src/data/profile.json`, toggle any supported language (`en`, `pt`, `fr`) using `true` or `false`:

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

---

### 2. Activating / Deactivating Menu Items & Page Sections

Control which sections appear in **both** the navigation menu (`Navbar`) and the `HomePage` using `sections`, and customize their display order via `sectionOrder`:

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

---

### 3. Header & Footer Brand Icon

Configure the brand name, link, location badge, and icon next to `"Luã Braga"` in the header and footer:

```json
{
  "brand": {
    "name": "Luã Braga",
    "icon": "Code2",
    "href": "#",
    "badgeText": "Porto, PT",
    "showBadge": true
  },
  "footer": {
    "brandIcon": "Code2",
    "cloneLink": {
      "enabled": true,
      "url": "https://github.com/lmourabraga/portfolio",
      "icon": "Github",
      "externalIcon": "ExternalLink"
    }
  }
}
```

- `footer.cloneLink` controls the `"You can clone this page on my GitHub"` block in the footer (`enabled`, `url`, leading `icon`, trailing `externalIcon`, and an optional `label` string or `{ "en": "...", "pt": "...", "fr": "..." }` override).

---

### 4. About Section (`Hero`) Buttons

Manage the buttons in the About section under `aboutButtons` in `src/data/profile.json`:

```json
{
  "aboutButtons": [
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

### 5. Skills Section Icons

Each skill block in `skills` defines its own category `icon` and skill badge `itemIcon`:

```json
{
  "skills": [
    {
      "id": "frontend",
      "category": "Front-end",
      "icon": "Layout",
      "itemIcon": "CheckCircle2",
      "items": ["React.js", "TypeScript", "Tailwind CSS"]
    },
    {
      "id": "backend",
      "category": "Back-end & Architecture",
      "icon": "Server",
      "itemIcon": "CheckCircle2",
      "items": ["Node.js", "Python", "PHP"]
    },
    {
      "id": "infra",
      "category": "Infra",
      "icon": "Cloud",
      "itemIcon": "CheckCircle2",
      "items": ["AWS: EC2", "Docker", "Nginx"]
    }
  ]
}
```

---

### 6. Social Profiles & Article Share Links

Social links in both the **Navbar** (desktop & mobile menu) and **Contact Information** section are managed in `socialProfiles`:

```json
{
  "socialProfiles": [
    {
      "id": "github",
      "name": "GitHub",
      "url": "https://github.com/lmourabraga",
      "icon": "Github",
      "enabled": true,
      "showInNavbar": true,
      "showInContact": true
    },
    {
      "id": "instagram",
      "name": "Instagram",
      "url": "https://instagram.com/yourhandle",
      "icon": "Instagram",
      "enabled": false,
      "showInNavbar": false,
      "showInContact": true
    }
  ]
}
```

- Set `"enabled": true` and toggle `"showInNavbar"` / `"showInContact"` independently to control where each social profile appears.
- Blog post sharing buttons (`PostPage`) are similarly configured under `sharePlatforms` using `{url}` and `{title}` URL placeholders.

---

### 7. Supported Icon Keys (`react-icons`)

Icons are resolved case-insensitively in `src/components/DynamicIcon.tsx` using `react-icons/lu` (UI icons) and `react-icons/fa6` (brand & social icons):

- **UI & Tech Icons:** `Code`, `Code2`, `Terminal`, `Layout`, `LayoutGrid`, `LayoutTemplate`, `LayoutDashboard`, `Server`, `Cloud`, `Database`, `Cpu`, `Download`, `ArrowRight`, `ArrowLeft`, `ArrowUp`, `ArrowDown`, `ArrowUpRight`, `ExternalLink`, `Link`, `Mail`, `Phone`, `MapPin`, `Globe`, `Menu`, `X`, `Check`, `CheckCircle2`, `Calendar`, `Clock`, `Send`, `Search`, `SearchX`, `TrendingUp`, `Tag`, `Rss`, `ChevronLeft`, `ChevronRight`, `ChevronUp`, `ChevronDown`, `BookOpen`, `User`, `Share2`, `Copy`, `MessageSquare`, `AlertTriangle`, `Home`, `RotateCcw`, `Briefcase`, `Sparkles`, `FileText`, `Folder`, `FolderGit2`.
- **Social & Brand Icons:** `Github`, `Gitlab`, `Linkedin`, `Facebook`, `Instagram`, `WhatsApp`, `XTwitter`, `Twitter`, `Youtube`, `Discord`, `Telegram`, `Medium`, `Dev`, `StackOverflow`, `Dribbble`, `Behance`, `Twitch`, `Tiktok`, `Threads`, `Bluesky`.

> **Adding more icons:** Import any icon from `react-icons/*` (e.g. `react-icons/lu`, `react-icons/fa6`, `react-icons/si`) into `src/components/DynamicIcon.tsx` and register its lowercase key in `RAW_ICON_MAP`.

---

### 8. Blog Articles & Translations

- **Local Articles (`src/data/mockArticles.json`):** Manage blog posts, tags, categories, thumbnails, HTML content, and seed comments.
- **UI Translations (`src/data/translations.ts`):** Manage localized labels and section headings for `en`, `pt`, and `fr`.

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
