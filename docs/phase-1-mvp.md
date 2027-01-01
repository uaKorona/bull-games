# Bull Games — Phase 1. MVP Foundation

[Back to the roadmap](../ROADMAP.md)

## 1. Objective

Establish the application structure, game catalog, navigation, automated testing and deployment to GitHub Pages. The first iteration contains one placeholder game. Gameplay and educational mechanics will be designed separately.

| Area | Decision |
|---|---|
| Application name | Bull Games |
| Language | Ukrainian |
| Target audience | Children, without age-based restrictions |
| Primary devices | Desktop and laptop |
| Input | Mouse, keyboard and touch |
| Authentication | None |
| Data persistence | None |
| Hosting | GitHub Pages |
| CI/CD | GitHub Actions |

## 2. Technology stack

| Responsibility | Technology |
|---|---|
| Language | TypeScript, strict mode |
| UI framework | React |
| Build tool | Vite |
| Package manager | npm |
| Routing | React Router with HashRouter |
| Primary styling | Tailwind CSS |
| Custom game and component styles | CSS Modules |
| Design tokens and dynamic values | CSS custom properties |
| Conditional class names | clsx |
| Localization | i18next + react-i18next |
| Unit testing | Vitest + React Testing Library |
| End-to-end testing | Playwright |
| Linting | ESLint |
| Formatting and Tailwind class ordering | Prettier + prettier-plugin-tailwindcss |

Use current stable releases and commit the npm lockfile. Use the active Node.js LTS release for development and CI.

Hash-based routing supports direct game links and browser refreshes on GitHub Pages without additional server configuration.

### Styling conventions

- Use Tailwind utilities by default for layouts, responsive behavior, navigation, shared components and game interfaces.
- Define shared colors, typography, spacing and radii in the Tailwind theme in `src/shared/styles/global.css`. Use CSS custom properties for values that change at runtime.
- Add a colocated `*.module.css` file when custom animations, selectors or visual effects are easier to maintain in CSS. Reuse shared theme variables and avoid setting the same property through both utilities and module classes on one element.
- Use `clsx` for conditional classes and let Prettier sort Tailwind utilities automatically.

## 3. Application architecture

Organize the application around independent games and shared platform functionality.

```text
bull-games/
├── .github/
│   └── workflows/
│       ├── ci.yml
│       └── deploy.yml
├── public/
│   └── assets/
├── src/
│   ├── app/
│   │   ├── config.ts
│   │   ├── layouts/
│   │   └── routing/
│   ├── features/
│   │   └── game-catalog/
│   ├── games/
│   │   ├── first-game/
│   │   └── registry.ts
│   ├── shared/
│   │   ├── components/
│   │   └── styles/
│   │       └── global.css
│   ├── i18n/
│   │   └── locales/
│   │       └── uk.json
│   └── main.tsx
├── e2e/
├── ROADMAP.md
└── package.json
```

### Game registration

Register each game as an independent, lazily loaded React module.

```typescript
interface GameDefinition {
  readonly id: string;
  readonly isDefault?: boolean;
  readonly titleKey: string;
  readonly descriptionKey: string;
  readonly load: () => Promise<{
    default: React.ComponentType;
  }>;
}
```

The catalog and game routes share one registry. To add a game, create its module, register it and provide translations. Defer decisions about age metadata, scoring, difficulty and progress interfaces until gameplay requirements are established.

## 4. User interface

### Startup

- Set `appConfig.autoStartDefaultGame` in `src/app/config.ts` to enable or disable automatic launch. It is enabled by default.
- Mark one entry in `src/games/registry.ts` with `isDefault: true`. The initial default is `first-game`. Omitted flags count as false. The registry rejects multiple defaults.
- Opening the app without a hash or at `#/` replaces the current history entry with the default game's route. With automatic launch disabled or no default selected, the catalog opens instead.
- Direct game links and unknown URLs bypass automatic launch. The brand and **«Назад до ігор»** link to `#/games` so returning to the catalog never triggers automatic launch.

### Catalog — `#/games`

- Display Bull Games branding and the Ukrainian heading **«Ігри»**.
- Show a responsive grid with one game card titled **«Перша гра»**.
- Open the game when the player selects the card.

### First game — `#/games/first-game`

- Display the game title and placeholder message **«Це перша гра!»**.
- Provide a **«Назад до ігор»** button to return to the catalog.

### General requirements

- Use a friendly, colorful design with readable typography and generous spacing.
- Design for desktop first and adapt the layout to smaller screens.
- Provide visible keyboard focus and accessible interactive elements.
- Store Ukrainian translations separately from components.
- For unknown game URLs, show a Ukrainian error message and a link back to the catalog.
- Offer a retry action if a game module fails to load.

## 5. Development milestones

| Milestone | Deliverable |
|---|---|
| [1.1 Project initialization](milestones/1.1-project-initialization.md) | React, TypeScript, Vite, Tailwind CSS, clsx, linting and formatting with Tailwind class ordering |
| [1.2 Application foundation](milestones/1.2-application-foundation.md) | Layout, routing, global styles and localization |
| [1.3 Game catalog](milestones/1.3-game-catalog.md) | Game registry and reusable game card |
| [1.4 First game](milestones/1.4-first-game.md) | Lazy-loaded placeholder and return navigation |
| [1.5 Testing](milestones/1.5-testing.md) | Unit, component and browser tests |
| [1.6 CI/CD](milestones/1.6-ci-cd.md) | Automated validation and GitHub Pages deployment |
| [1.7 Gameplay](milestones/1.7-gameplay.md) | Separate planning session for the first real game |
| [1.8 MVP expansion](milestones/1.8-mvp-expansion.md) | Expand the catalog to 3–5 playable games |

The current implementation scope covers **1.1–1.6**. Milestone 1.7 is a planning session. Milestone 1.8 implements the playable MVP.

### Task workflow

Assign one linked file to an agent. The **Status** line in that file is the single source of truth.

- **To do** — unstarted. Check prerequisites before claiming the task.
- **In progress** — work has started. Record any blocker and remaining checks before handing off.
- **Done** — all acceptance criteria are checked and verification evidence is recorded.

To list all statuses from the repository root, run `grep -H '^\*\*Status' docs/milestones/*.md`. Section 7 is the release checklist for milestones 1.1–1.6.

## 6. CI/CD

```mermaid
flowchart TD
    A[Pull request or push to main] --> B[Install dependencies]
    B --> C[Lint and formatting checks]
    C --> D[Type checking]
    D --> E[Unit tests]
    E --> F[Production build]
    F --> G[Playwright tests]
    G --> H{Push to main?}
    H -->|Yes| I[Deploy to GitHub Pages]
    H -->|No| J[Report validation results]
```

- Run validation on pull requests and pushes to `main`.
- Deploy only successful builds from `main`.
- Configure Vite's production base path as `/bull-games/`.
- Deploy the tested `dist` artifact using GitHub Pages Actions.
- Configure GitHub Pages to use GitHub Actions as its deployment source.

## 7. Acceptance criteria

- [ ] The application starts locally using `npm run dev`.
- [ ] The production build succeeds.
- [ ] Opening the site without a hash or at `#/` launches the configured default game.
- [ ] The catalog at `#/games` displays one game.
- [ ] The game opens and displays «Це перша гра!».
- [ ] The user can return to the catalog.
- [ ] Browser back, forward and refresh work correctly.
- [ ] Keyboard and mouse navigation work.
- [ ] All user-facing text is available in Ukrainian.
- [ ] Unknown game routes are handled gracefully.
- [ ] Automated tests pass.
- [ ] GitHub Actions successfully deploys the application.
- [ ] The published website loads without missing assets or console errors.

## 8. Deferred functionality

The following features remain outside this iteration.

- Actual gameplay and educational content.
- Game engines and physics libraries.
- Scoring, achievements and difficulty levels.
- Player profiles and IndexedDB.
- PWA installation and offline support.
- Backend, authentication and cloud synchronization.
- Analytics and advertising.

**Definition of done for milestones 1.1–1.6** — A publicly accessible Ukrainian-language application with a game catalog, one placeholder game and an automated deployment pipeline, ready for development of the first playable game.
