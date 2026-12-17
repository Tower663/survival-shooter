# Changelog

## 1.0.1

- **iPhone screen fit:** opened from the Home Screen, the game now fills the screen to the bottom edge. Before, an empty strip was left at the bottom (on an iPhone 13 Pro Max, for example). The game runs under the home indicator, and the buttons and bars near the bottom (boss health, Block button, LAB, the AI bar, menus) sit just above it.
- When iOS reports the page shorter than the screen (it can just after launch), the game measures the actual screen height instead, and measures again a moment after launch and whenever you come back to the app.
- The background behind the status bar now matches the game's colour.

## 1.0.0

First versioned release, packaged as an offline web app for the iPhone and iPad Home Screen.

### Changes

- **Music room:** removed the "Test variations" option. The music room now plays the same themes as the game.
- **Storm theme:** now only the string section shivering in tremolo. The tam-tam crash and the gong tones that came in with it are gone.
- **Overload gear:**
  - Every hit adds a stack (1 per hit; upgrades raise it by 0.5, up to 2.5). Weapons with a higher fire rate build stacks faster.
  - Each stack's damage bonus scales on your weapon's Damage (the Staff uses its Power): +0.02% per stack for every point of Damage. At base that's +0.1% per stack for the Gun, +1% for the Railgun and +0.4% for the Sword. The upgrade adds +50% per stack, up to 0.06%.
- **Block gear:** creative lab only. Real runs never offer it in gear pulls, including Watch AI runs and the Test bench. You can still give it in the lab, and the lab's own gear pulls can offer it.

### Fixes

- The ice-shatter sound (Icicle, Frost Nova, a Barrier breaking) was called but never defined, so those moments were silent. It now plays.
- A line of code that makes thrown enemies spin had been commented out by accident. It runs again.
- Some effects were timed by frame instead of by real time, so on 120 Hz iPhones and iPads they ran twice as fast. Affected: the Titan's shield flash, the Frost Nova rim, the Mirror Plate flash, the Medkit heal flash and the Storm's lightning flicker.
- You (the shadow boss) with a Staff could cast Spellblade, but its fallback list for the spell held over its head left Spellblade out.
- Wiki: Aim Assist is now listed for the Hose too, and From Afar now lists every weapon it can't be used with.
- Music room: the bar counter now starts at "Bar 1 / 8" (it showed "1 / 4" until the first beat). Leaving the music room now stops its themes at once.

### iPhone / web app

- Add to Home Screen support: app manifest, icons and a full-screen standalone mode.
- Works offline: a service worker stores the game on the device.
- Nothing is sent online: a Content Security Policy blocks all outgoing connections, and the service worker refuses requests to other sites.
- The layout stays clear of the notch, the Dynamic Island and the home indicator.
- The version number appears on the title screen and in Settings.
