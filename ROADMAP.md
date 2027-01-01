# Bull Games roadmap

Bull Games is a collection of educational games for children. Children can start playing without an account. The first three phases keep gameplay and progress on the device. Phase 4 introduces optional synchronization for families.

| Phase | Features | Infrastructure |
| --- | --- | --- |
| 1. MVP | Game catalog and 3–5 games | GitHub Pages and GitHub Actions |
| 2. Personalization | Profiles, progress and achievements | IndexedDB |
| 3. Offline experience | Installable app and downloadable games | Progressive web app (PWA) |
| 4. Synchronization | Parent accounts and multiple devices | Backend API and PostgreSQL |
| 5. Learning platform | Parent dashboard and adaptive learning | Extended backend |

## 1. MVP

[Detailed MVP implementation plan](docs/phase-1-mvp.md)

- [ ] Choose the first age range, language, target devices and learning goals.
- [ ] Build a catalog and one complete game. A counting game is a suggested starting point.
- [ ] Give each game a stable ID and a common way to report results. Keep scoring and exercise generation separate from rendering.
- [ ] Expand to 3–5 games. Possible additions include matching pairs, identifying shapes and recognizing letters.
- [ ] Use GitHub Actions to test changes and deploy the static build to GitHub Pages.

**Ready when** a child can choose, complete and replay each game, then return to the catalog without help or sign-in. Verify touch and keyboard controls, clear feedback and asset loading at the published URL.

## 2. Personalization

- [ ] Let families create and delete local profiles using avatars and optional nicknames.
- [ ] Store progress and achievements per profile and game in IndexedDB through a shared storage interface.
- [ ] Explain that clearing browser data can erase local progress.

**Ready when** two children can share a device, switch profiles and resume independently after reopening the browser. Deleting one profile leaves the other intact.

## 3. Offline experience

- [ ] Add an app manifest, icons and a service worker to cache the catalog and shared interface.
- [ ] Let families download or remove individual games, including their images, sounds and exercises.
- [ ] Show offline availability and handle interrupted downloads and updates.

**Ready when** a family can install the app on a supported device, reopen it in airplane mode, play a downloaded game and retain progress after reconnecting or removing the download.

## 4. Synchronization

- [ ] Define what data leaves the device and review children's privacy, consent, retention and deletion requirements for the launch markets.
- [ ] Add parent authentication and a separately hosted API backed by PostgreSQL. Enforce family access boundaries on the server.
- [ ] Let parents opt in to sync existing profiles. Define how to merge offline results and prevent duplicate attempts.

**Ready when** a family can play offline on two devices and reconnect in either order without losing or duplicating results. Verify that another family cannot access those profiles and that local play still works without an account.

## 5. Learning platform

- [ ] Map exercises to skills and define what counts as progress for each skill.
- [ ] Build a parent dashboard showing skills practiced, progress over time and suggested next activities.
- [ ] Pilot adaptive difficulty in one game using understandable rules and a manual difficulty option.

**Ready when** parents can see why an activity was suggested and tests show that difficulty responds appropriately to both repeated success and difficulty with a skill.

## First development milestone

Start with one playable game deployed through GitHub Actions. Use it to validate the frontend stack, catalog navigation, game result format and controls on the target devices before building the remaining MVP games.
