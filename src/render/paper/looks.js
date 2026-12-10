// Paper Vale v2: the scenery's three looks (docs/paper-vale.md; the game's Time-of-day setting picks one). Only
// uniforms and material colours change between them: no rebuild. 'dawn' renders the Dusk look.
//
//   glow     emissive intensity of printed lit parts by group: windows (cottages, church, barn, windmill, castle),
//            lanterns (lamp posts, street bunting), burners (balloons)
//   decals   level of the warm light pools on the ground and halo level round lanterns (0 hides the draw)
//   fireflies / birds   level (0 hides) / shown
//   cloud / hill   card clouds and the far hill rings: colour x k multiplies the print, emissive x glow is its own
//            haze light (the print as emissive map)
//   tint     balloons and the far castle: colour multiplier
//   leak     the papercraft shadow-leak colour; trans: light through thin card
export const LOOKS = Object.freeze({
  day: Object.freeze({
    glow: { window: 0.35, lantern: 0, burner: 0.25 },
    decals: 0, halo: 0, fireflies: 0, birds: true,
    cloud: { color: '#ffffff', k: 0.6, emissive: '#ffffff', glow: 0.62 },
    hill: { color: '#ffffff', k: 0.78, emissive: '#ffffff', glow: 0.3 },
    tint: '#ffffff',
    leak: '#8a6a3a', trans: '#ffc890',
  }),
  sunset: Object.freeze({
    glow: { window: 1.0, lantern: 1.5, burner: 0.9 },
    decals: 0.55, halo: 0.7, fireflies: 0, birds: true,
    cloud: { color: '#ffd2c2', k: 0.62, emissive: '#ffb48e', glow: 0.58 },
    hill: { color: '#ffd8cc', k: 0.72, emissive: '#ffbf9c', glow: 0.24 },
    tint: '#ffd9c4',
    leak: '#8e4f46', trans: '#ffa878',
  }),
  night: Object.freeze({
    glow: { window: 1.7, lantern: 2.6, burner: 1.8 },
    decals: 1, halo: 1, fireflies: 1, birds: false,
    cloud: { color: '#8a9ad0', k: 0.45, emissive: '#6f82b8', glow: 0.26 },
    hill: { color: '#8a98c8', k: 0.55, emissive: '#4c5c90', glow: 0.12 },
    tint: '#7d8ab4',
    leak: '#27335e', trans: '#8a9ad0',
  }),
});

/** The look for a time-of-day name ('dawn' and anything unknown fall back sensibly). */
export function lookFor(name) {
  if (name === 'night') return 'night';
  if (name === 'sunset' || name === 'dawn' || name === 'dusk') return 'sunset';
  return 'day';
}
