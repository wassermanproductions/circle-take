/**
 * Video-generation list prices, generated from https://aivideocosts.fyi/prices.json
 * (version r42, 'models' table: cost per second by model, official API list
 * prices, USD, regular prices only). Rows are reduced to the three tiers the app
 * offers (720p / 1080p / 4K) and to the base price without audio when both exist.
 * Do not edit by hand — regenerate from prices.json.
 */

export const VIDEO_RESOLUTIONS = ['720p', '1080p', '4K'] as const
export type VideoResolution = (typeof VIDEO_RESOLUTIONS)[number]

export interface VideoModelPrice {
  name: string
  seller: string
  /** USD per generated second, by resolution tier (absent = not priced at that tier). */
  perSecond: Partial<Record<VideoResolution, number>>
}

export const VIDEO_PRICES_META = {
  source: 'https://aivideocosts.fyi/',
  version: 'r42',
  table: 'Cost per second by model (official API list prices)',
} as const

export const VIDEO_MODELS: VideoModelPrice[] = [
  {
    name: "Atmee V2",
    seller: "Atmee API",
    perSecond: {  },
  },
  {
    name: "FLUX 3 Video",
    seller: "Black Forest Labs API",
    perSecond: { "1080p": 0.24, "4K": 0.41 },
  },
  {
    name: "FLUX 3.1 Video Fast",
    seller: "Black Forest Labs API",
    perSecond: { "1080p": 0.2, "4K": 0.39 },
  },
  {
    name: "FLUX 3.1 Video Quality",
    seller: "Black Forest Labs API",
    perSecond: { "1080p": 0.22, "4K": 0.41 },
  },
  {
    name: "FLUX Video Edit [fast]",
    seller: "Black Forest Labs API",
    perSecond: {  },
  },
  {
    name: "Gemini Omni Flash (gemini-omni-1.2-flash)",
    seller: "Google Gemini API",
    perSecond: { "720p": 0.069504, "1080p": 0.104256, "4K": 0.208512 },
  },
  {
    name: "Grok Imagine Video",
    seller: "xAI API",
    perSecond: { "720p": 0.07 },
  },
  {
    name: "Grok Imagine Video 1.5",
    seller: "xAI API",
    perSecond: { "720p": 0.14, "1080p": 0.25 },
  },
  {
    name: "Grok Imagine Video 1.5 Lite",
    seller: "xAI API",
    perSecond: { "720p": 0.03, "1080p": 0.14 },
  },
  {
    name: "Hailuo 2.3",
    seller: "MiniMax API",
    perSecond: {  },
  },
  {
    name: "Hailuo 2.3 Fast",
    seller: "MiniMax API",
    perSecond: {  },
  },
  {
    name: "HappyHorse 1.0",
    seller: "Alibaba Cloud Model Studio",
    perSecond: { "720p": 0.12377, "1080p": 0.22003 },
  },
  {
    name: "HappyHorse 1.1",
    seller: "Alibaba Cloud Model Studio",
    perSecond: { "720p": 0.14, "1080p": 0.18 },
  },
  {
    name: "HappyWan",
    seller: "Alibaba Cloud Model Studio",
    perSecond: { "720p": 0.1, "1080p": 0.2 },
  },
  {
    name: "HappyWan Prime",
    seller: "Alibaba Cloud Model Studio",
    perSecond: { "720p": 0.14, "1080p": 0.28 },
  },
  {
    name: "HeyGen Video 1, Avatar 6, Avatar 6 Turbo (HeyGen, direct)",
    seller: "HeyGen",
    perSecond: {  },
  },
  {
    name: "Kling 2.6",
    seller: "Kling official API",
    perSecond: { "720p": 0.07, "1080p": 0.112 },
  },
  {
    name: "Kling 2.6 / 2.5 Turbo",
    seller: "Kling official API",
    perSecond: { "720p": 0.042, "1080p": 0.07 },
  },
  {
    name: "Kling 3.0",
    seller: "Kling official API",
    perSecond: { "720p": 0.084, "1080p": 0.112, "4K": 0.42 },
  },
  {
    name: "Kling 3.0 Omni",
    seller: "Kling official API",
    perSecond: { "720p": 0.084, "1080p": 0.112, "4K": 0.42 },
  },
  {
    name: "Kling 3.0 Turbo",
    seller: "Kling official API",
    perSecond: { "720p": 0.112, "1080p": 0.14 },
  },
  {
    name: "Kling 4.0",
    seller: "Kling official API",
    perSecond: { "720p": 0.157, "1080p": 0.235, "4K": 0.549 },
  },
  {
    name: "Kling 4.0 Flash",
    seller: "Kling official API",
    perSecond: { "720p": 0.094 },
  },
  {
    name: "Kling 4.5 Preview",
    seller: "Kling official API",
    perSecond: { "1080p": 0.246 },
  },
  {
    name: "Kling Avatar",
    seller: "Kling official API",
    perSecond: { "720p": 0.056, "1080p": 0.112 },
  },
  {
    name: "Kling O1",
    seller: "Kling official API",
    perSecond: { "720p": 0.084, "1080p": 0.112 },
  },
  {
    name: "LTX 2.3 Fast",
    seller: "LTX official API",
    perSecond: { "720p": 0.03, "1080p": 0.06, "4K": 0.24 },
  },
  {
    name: "LTX 2.3 Pro",
    seller: "LTX official API",
    perSecond: { "720p": 0.04, "1080p": 0.08, "4K": 0.32 },
  },
  {
    name: "LTX 2.5 Fast",
    seller: "LTX official API",
    perSecond: { "720p": 0.09, "1080p": 0.13, "4K": 0.3 },
  },
  {
    name: "LTX 2.5 Pro",
    seller: "LTX official API",
    perSecond: { "720p": 0.12, "1080p": 0.17, "4K": 0.39 },
  },
  {
    name: "MAGI-2",
    seller: "Sand.ai API",
    perSecond: { "1080p": 0.08 },
  },
  {
    name: "MiniMax H3 (Hailuo)",
    seller: "MiniMax API",
    perSecond: {  },
  },
  {
    name: "MiniMax H3-Highspeed",
    seller: "MiniMax API",
    perSecond: {  },
  },
  {
    name: "MiniMax H3-Lite",
    seller: "MiniMax API",
    perSecond: {  },
  },
  {
    name: "MiniMax H3-MG",
    seller: "MiniMax API",
    perSecond: {  },
  },
  {
    name: "MiniMax H3-Max",
    seller: "MiniMax API",
    perSecond: { "1080p": 0.16 },
  },
  {
    name: "MiniMax H3-Max-Turbo",
    seller: "MiniMax API",
    perSecond: { "1080p": 0.08 },
  },
  {
    name: "MiniMax H3-NC",
    seller: "MiniMax API",
    perSecond: {  },
  },
  {
    name: "MiniMax H3-RH",
    seller: "MiniMax API",
    perSecond: {  },
  },
  {
    name: "MiniMax H3-Regeneration",
    seller: "MiniMax API",
    perSecond: {  },
  },
  {
    name: "Muse Video 2 (muse-video-2.0)",
    seller: "Meta Model API",
    perSecond: { "720p": 0.08 },
  },
  {
    name: "Runway Act-Two",
    seller: "Runway API (official)",
    perSecond: {  },
  },
  {
    name: "Runway Aleph 2",
    seller: "Runway API (official)",
    perSecond: {  },
  },
  {
    name: "Runway Gen-4 Turbo",
    seller: "Runway API (official)",
    perSecond: { "720p": 0.05 },
  },
  {
    name: "Runway Gen-4.5",
    seller: "Runway API (official)",
    perSecond: { "720p": 0.12 },
  },
  {
    name: "Seedance 2.0",
    seller: "BytePlus",
    perSecond: { "720p": 0.15, "1080p": 0.37, "4K": 0.78 },
  },
  {
    name: "Seedance 2.0 Fast",
    seller: "BytePlus",
    perSecond: { "720p": 0.12 },
  },
  {
    name: "Seedance 2.0 Mini",
    seller: "BytePlus",
    perSecond: { "720p": 0.08 },
  },
  {
    name: "Seedance 2.5",
    seller: "BytePlus",
    perSecond: { "720p": 0.231, "1080p": 0.569, "4K": 0.914 },
  },
  {
    name: "Seedance 2.5 Flash",
    seller: "BytePlus",
    perSecond: { "720p": 0.15 },
  },
  {
    name: "Seedance 2.6",
    seller: "BytePlus",
    perSecond: { "720p": 0.253, "1080p": 0.622, "4K": 1.011 },
  },
  {
    name: "Seedance 2.6 Flash",
    seller: "BytePlus",
    perSecond: { "720p": 0.102, "1080p": 0.204 },
  },
  {
    name: "Wan 3.0",
    seller: "Alibaba Cloud Model Studio",
    perSecond: { "720p": 0.1, "1080p": 0.2 },
  },
  {
    name: "Wan 3.0 Prime",
    seller: "Alibaba Cloud Model Studio",
    perSecond: { "720p": 0.14, "1080p": 0.28 },
  },
]

/** Look a model up by its display name (case-insensitive). */
export function findVideoModel(name: string | undefined | null): VideoModelPrice | undefined {
  if (!name) return undefined
  const want = name.trim().toLowerCase()
  return VIDEO_MODELS.find((m) => m.name.toLowerCase() === want)
}

/** USD per generated second for a model at a resolution tier, or null. */
export function videoPricePerSecond(
  modelName: string | undefined | null,
  resolution: VideoResolution | string | undefined | null,
): number | null {
  const m = findVideoModel(modelName)
  if (!m) return null
  const res = (VIDEO_RESOLUTIONS as readonly string[]).includes(String(resolution))
    ? (resolution as VideoResolution)
    : '720p'
  return m.perSecond[res] ?? null
}
