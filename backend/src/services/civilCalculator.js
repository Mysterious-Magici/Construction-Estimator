/**
 * Civil Engineering Estimation Engine
 * ------------------------------------
 * Deterministic material-quantity math for a rectangular room:
 *  - Brickwork for the perimeter walls
 *  - RCC (reinforced cement concrete) for the roof slab
 *
 * All internal math is done in metres/cubic metres (SI units are what the
 * standard construction formulas below are defined in), then converted to
 * the units contractors actually order in (bags, pieces, kg, cft).
 *
 * Formulas used (industry rule-of-thumb figures, meant for early-stage
 * budgeting — always have a site engineer verify before ordering):
 *   Brick volume with mortar joint  ≈ 0.002 m³ / brick
 *   Wastage allowance               = 5%
 *   Opening deduction (doors/windows) = 10% of gross wall volume (default)
 *   M20 concrete cement requirement ≈ 7 bags / m³ (mix ratio 1:1.5:3)
 *   Steel reinforcement             = 1%–1.5% of concrete volume, density 7850 kg/m³
 *   Dry volume factor (bulking/voids) = 1.54 × wet volume
 *   1 m³ = 35.3147 cft
 */

const FT_TO_M = 0.3048;
const M3_TO_CFT = 35.3147;
const BRICK_VOLUME_M3 = 0.002; // standard modular brick incl. mortar
const WASTAGE_FACTOR = 1.05; // 5% wastage
const CEMENT_BAG_WEIGHT_KG = 50;
const CEMENT_DENSITY_KG_PER_M3 = 1440;
const STEEL_DENSITY_KG_PER_M3 = 7850;
const DRY_VOLUME_FACTOR = 1.54;

// M20 mix ratio (cement : sand : aggregate)
const MIX_RATIO = { cement: 1, sand: 1.5, aggregate: 3 };
const MIX_TOTAL_PARTS = MIX_RATIO.cement + MIX_RATIO.sand + MIX_RATIO.aggregate;

function toMetres(value, unit) {
  if (!value || value <= 0) return 0;
  return unit === 'ft' ? value * FT_TO_M : value;
}

/**
 * @param {Object} input
 * @param {number} input.length
 * @param {number} input.width
 * @param {number} input.height
 * @param {'ft'|'m'} input.unit
 * @param {number} [input.wallThickness]  metres, default 0.23 (9-inch wall)
 * @param {number} [input.slabThickness]  metres, default 0.15 (6-inch slab)
 * @param {number} [input.openingPercent] fraction of wall area to deduct for doors/windows, default 0.1
 * @param {number} [input.steelPercent]   fraction of concrete volume for reinforcement, default 0.012
 */
function estimateRoom(input) {
  const {
    length,
    width,
    height,
    unit = 'ft',
    wallThickness = unit === 'ft' ? 0.75 : 0.23, // ~9 inch wall
    slabThickness = unit === 'ft' ? 0.5 : 0.15, // ~6 inch slab
    openingPercent = 0.1,
    steelPercent = 0.012,
  } = input;

  if (!length || !width || !height || length <= 0 || width <= 0 || height <= 0) {
    throw new Error('length, width, and height must be positive numbers.');
  }

  const L = toMetres(length, unit);
  const W = toMetres(width, unit);
  const H = toMetres(height, unit);
  const wallT = toMetres(wallThickness, unit);
  const slabT = toMetres(slabThickness, unit);

  // ---- Brickwork (perimeter walls) ----
  const perimeter = 2 * (L + W);
  const grossWallVolume = perimeter * H * wallT;
  const netWallVolume = grossWallVolume * (1 - openingPercent);
  const bricksCount = Math.ceil((netWallVolume / BRICK_VOLUME_M3) * WASTAGE_FACTOR);

  // Mortar for brickwork ≈ 30% of net wall volume, mix 1:6 (cement:sand)
  const mortarVolume = netWallVolume * 0.3;
  const mortarDryVolume = mortarVolume * DRY_VOLUME_FACTOR;
  const mortarCementM3 = mortarDryVolume * (1 / 7);
  const mortarSandM3 = mortarDryVolume * (6 / 7);

  // ---- RCC roof slab ----
  const slabVolume = L * W * slabT;
  const cementBagsSlab = slabVolume * 7; // rule-of-thumb for M20 mix
  const steelKg = slabVolume * steelPercent * STEEL_DENSITY_KG_PER_M3;

  const slabDryVolume = slabVolume * DRY_VOLUME_FACTOR;
  const slabCementM3 = slabDryVolume * (MIX_RATIO.cement / MIX_TOTAL_PARTS);
  const slabSandM3 = slabDryVolume * (MIX_RATIO.sand / MIX_TOTAL_PARTS);
  const slabAggregateM3 = slabDryVolume * (MIX_RATIO.aggregate / MIX_TOTAL_PARTS);

  // ---- Totals ----
  const totalCementM3 = mortarCementM3 + slabCementM3;
  const totalCementKg = totalCementM3 * CEMENT_DENSITY_KG_PER_M3;
  const cementBags = Math.ceil(Math.max(cementBagsSlab, totalCementKg / CEMENT_BAG_WEIGHT_KG));

  const totalSandM3 = mortarSandM3 + slabSandM3;
  const sandCft = Math.ceil(totalSandM3 * M3_TO_CFT);
  const aggregateCft = Math.ceil(slabAggregateM3 * M3_TO_CFT);

  return {
    inputEcho: { length, width, height, unit, wallThickness, slabThickness },
    intermediate: {
      wallVolumeM3: Number(netWallVolume.toFixed(3)),
      slabVolumeM3: Number(slabVolume.toFixed(3)),
    },
    quantities: {
      cementBags,
      bricksCount,
      steelKg: Math.round(steelKg),
      sandCft,
      aggregateCft,
    },
  };
}

module.exports = { estimateRoom };
