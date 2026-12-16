# Pioneer VSX-528 Lovelace Card

Dark AVR-inspired Home Assistant dashboard card based on the existing working Pioneer VSX-528 card. The original NET RADIO, YTuner favorites, input selection, mute, volume, and three listening-mode group controls are retained.

## Install with HACS
1. Create a public GitHub repository called `lovelace-pioneer-vsx528` and upload the **contents** of this folder.
2. In HACS, add the repository URL as a custom **Dashboard** repository and install it.
3. Confirm the JavaScript resource `/hacsfiles/lovelace-pioneer-vsx528/lovelace-pioneer-vsx528.js` is registered as a JavaScript module. If necessary, register it manually in Dashboard resources.
4. Add a manual card:

```yaml
type: custom:pioneer-vsx528-card
entity: media_player.pioneer_vsx_528
title: Pioneer VSX-528
```

## Existing installations
The custom element name stays `pioneer-vsx528-card`. **Remove the old `/local/pioneer-vsx528-card.js` resource before adding the HACS resource**, or the browser may report that the custom element is already registered. Clear the browser cache afterwards. The card can be used with the existing functioning integration; you do not need to install the unfinished config-flow beta.

## Notes
- Visual design uses CSS only and does not require external images or fonts.
- The receiver-specific input list excludes Video, Pandora and Favorites.
- The form for YTuner genres is preserved while editing to avoid losing focus.
- This package was syntax checked but not tested in a running Home Assistant dashboard.
