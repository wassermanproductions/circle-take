/**
 * Curated list of gate-engine thresholds the Settings dialog exposes.
 *
 * PURE data. Names MUST match the UPPER_CASE numeric constants in
 * python/circletake_gate/thresholds.py — the engine validates every override
 * against its own module and rejects unknown names, so a drift here surfaces
 * as a clear gate error instead of a silent no-op.
 */

export interface ThresholdDef {
  /** Constant name in thresholds.py (passed verbatim as --thresholds key). */
  key: string
  label: string
  /** Built-in default from thresholds.py; the dialog shows it as placeholder. */
  def: number
  /** Short explanation for the tooltip / hint row. */
  hint: string
}

export const THRESHOLD_DEFS: ThresholdDef[] = [
  {
    key: 'OVERALL_FAIL_CAP',
    label: 'Overall fail cap',
    def: 40,
    hint: 'A single failing check caps the overall score at this value.',
  },
  {
    key: 'RATIO_MORPH_MIN',
    label: 'Morph ratio (flag)',
    def: 0.6,
    hint: 'Warp ratio at which change is no longer explained by motion — morph / churn candidate.',
  },
  {
    key: 'CHURN_SUSTAIN_SEC',
    label: 'Churn sustain (s)',
    def: 0.5,
    hint: 'Continuous churn longer than this escalates from flag to fail.',
  },
  {
    key: 'WARP_GREEN_MAX',
    label: 'Warp green max',
    def: 3.0,
    hint: 'Masked mean-abs warp error below which a frame pair is clean.',
  },
  {
    key: 'WARP_AMBER_MAX',
    label: 'Warp amber max',
    def: 6.0,
    hint: 'Warp error above which a frame pair is in the red band.',
  },
  {
    key: 'FLICKER_PAR_MIN',
    label: 'Flicker periodicity',
    def: 10.0,
    hint: 'FFT periodicity score a luma-flicker event needs to count.',
  },
  {
    key: 'TEMPORAL_CHURN_PENALTY_PER_SEC',
    label: 'Penalty: churn / s',
    def: 45.0,
    hint: 'Points removed per second of sustained churn.',
  },
  {
    key: 'TEMPORAL_MORPH_PENALTY',
    label: 'Penalty: morph',
    def: 35.0,
    hint: 'Points removed per confirmed morph event.',
  },
  {
    key: 'TEMPORAL_JUMP_PENALTY',
    label: 'Penalty: jump',
    def: 25.0,
    hint: 'Points removed per geometric jump / pop.',
  },
  {
    key: 'TEMPORAL_STATIC_PENALTY',
    label: 'Penalty: static flicker',
    def: 20.0,
    hint: 'Points removed when static content flickers.',
  },
  {
    key: 'TEMPORAL_FLICKER_PENALTY',
    label: 'Penalty: flicker',
    def: 12.0,
    hint: 'Points removed per luma-flicker event.',
  },
  {
    key: 'IDENTITY_PASS',
    label: 'Identity pass',
    def: 0.75,
    hint: 'Face-similarity gate (cosine) at or above which identity passes.',
  },
  {
    key: 'IDENTITY_WARN',
    label: 'Identity warn',
    def: 0.55,
    hint: 'Similarity between warn and pass = flag; below = fail.',
  },
  {
    key: 'HANDEDNESS_SCORE_WARN',
    label: 'Handedness warn',
    def: 0.85,
    hint: 'Anatomy: handedness score below this flags the take.',
  },
  {
    key: 'HANDEDNESS_SCORE_FAIL',
    label: 'Handedness fail',
    def: 0.7,
    hint: 'Anatomy: handedness score below this fails the take.',
  },
  {
    key: 'CONTINUITY_Z_K',
    label: 'Continuity z-score',
    def: 3.0,
    hint: 'Colour-drift z-score against neighbouring circled takes that flags.',
  },
]

/** Map of key → default, for "is this an override?" checks. */
export const THRESHOLD_DEFAULTS: Record<string, number> = Object.fromEntries(
  THRESHOLD_DEFS.map((d) => [d.key, d.def]),
)
