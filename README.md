# Pioneer VSX-528 Lovelace Card

Dark AVR-inspired Home Assistant dashboard card based on the existing working Pioneer VSX-528 card. The original NET RADIO, YTuner favorites, input selection, mute, volume, and three listening-mode group controls are retained.

## Install with HACS
1. In HACS, add the repository URL as a custom **Dashboard** repository and install it.
2. Confirm the JavaScript resource `/hacsfiles/lovelace-pioneer-vsx528/lovelace-pioneer-vsx528.js` is registered as a JavaScript module. If necessary, register it manually in Dashboard resources.
3. Add a manual card:

```yaml
type: custom:pioneer-vsx528-card
entity: media_player.pioneer_vsx_528
title: Pioneer VSX-528
