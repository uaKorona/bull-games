# Нагодуй бичка

The owner approved the visual direction and selected click-to-move. The learning goal is to practice moving a cursor with a touchpad, aiming at a large target and clicking it.

![A smiling bull and three edible grass patches on a green field](first-game.svg)

## 1. Review the visual model (1.7)

Keep the instruction «Клацни на травичці!» and «Назад до ігор» above the play area. The three bright clumps are edible. Each rolls a size when it appears, from 25% to 100% of the original width and height. Uneaten clumps keep their size. Small lawn marks are decorative. The arrow illustrates the system cursor.

## 2. Build the silent game (1.8, after approval)

Replace the placeholder inside FirstGame and update its Ukrainian catalog copy. Keep the default registry ID `first-game` and route `#/games/first-game`. Use «Нагодуй бичка» and «Клацни на травичці, щоб бичок її з’їв.»

- Start with a stationary bull and three reachable patches. Click a patch or an empty spot to send the bull there. Hovering has no effect. There is no drag control. A new click replaces the current destination. Keep the bull inside the field.
- A tap sets the same destination. Tab focuses grass buttons and the catalog link. Enter activates the focused control.
- Clicking a clump and reaching its center completes one exercise. Remove only that patch and immediately replace it at a random free position. Keep the other two fixed. Choose from reachable positions clear of the bull, controls, existing patches and previous patch location.
- Clicking empty ground or redirecting the bull before arrival leaves all patches in place. The bull keeps its expression while walking. On reaching empty ground it frowns and gives a soft, descending moo. On eating grass it smiles and plays the 0.92-second Short Soft moo. Crossing a different patch en route does nothing. Let the child try again without a penalty.
- One bite yields one success event. The visible replacement confirms success even in silence. No score, timer, levels or final screen. «Назад до ігор» exits to `#/games` at any time. Reopening starts a fresh field.

Unit-test arrival, misses, single consumption and placement with controlled randomness. Browser-test repeated bites by clicking, keyboard and touch steering, exit and reopening.

## 3. Add movement and sound (1.8)

Cycle the legs only while walking. Sway each clump briefly at independent random intervals, keeping its target fixed. Play one short, gentle «Му-у-у-у!» per bite when audio is available. If the browser blocks sound, continue silently. Respect reduced motion. Verify idle legs, independent sway, one moo per bite, silent fallback and cleanup of timers and audio on exit.
