// Keep measured/derived astronomy separate from deliberately hypothetical settings.
export const PLANET = {
  name: 'Kepler-186f',
  orbitalPeriodDays: 129.9, // observed orbital period
  radiusEarth: 1.17,        // approximate published radius
  massEarth: 1.71,          // approximate mass estimate; uncertainty is substantial
  gravityEarthDerived: 1.71 / (1.17 * 1.17),
  // Surface geography, atmosphere, rotation period and surface gravity are not directly measured.
  assumedRotationHours: 24,
  assumedGravity: 9.81 * (1.71 / (1.17 * 1.17)),
  earthlikeSurface: true,
};

export const EARTH = { name: 'Earth', gravity: 9.80665, yearDays: 365.256, rotationHours: 23.934 };
export const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
