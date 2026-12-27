import { useEffect, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import { useStore } from '../store'
import { Modal } from '../components/Modal'
import { Icon } from '../components/Icon'
import { THRESHOLD_DEFS } from '@shared/thresholds'
import type { ExpectedFormat } from '@shared/types'

/**
 * Settings: the engine (status + repair), the project's expected format and
 * watch folder, and per-project gate threshold overrides.
 *
 * Everything is stored in project.json (`settings.expected`, `settings.watchFolder`,
 * `settings.gate.thresholds`); the thresholds are handed to every gate run as
 * `--thresholds <json>` and validated by the engine.
 */

const BUSY_STAGES = new Set(['creating-venv', 'installing', 'downloading-models'])

function num(v: string): number | undefined {
  const t = v.trim()
  if (t === '') return undefined
  const n = Number(t)
  return Number.isFinite(n) ? n : NaN
}

export function SettingsModal(): JSX.Element {
  const project = useStore((s) => s.project)
  const engine = useStore((s) => s.engineStatus)
  const setSettingsOpen = useStore((s) => s.setSettingsOpen)
  const setExpectedFormat = useStore((s) => s.setExpectedFormat)
  const setGateThresholds = useStore((s) => s.setGateThresholds)
  const setWatchFolder = useStore((s) => s.setWatchFolder)
  const runEngineSetup = useStore((s) => s.runEngineSetup)
  const notify = useStore((s) => s.notify)

  const [fps, setFps] = useState('')
  const [width, setWidth] = useState('')
  const [height, setHeight] = useState('')
  const [duration, setDuration] = useState('')
  const [watch, setWatch] = useState('')
  const [thr, setThr] = useState<Record<string, string>>({})
  const [pythonPath, setPythonPath] = useState('')
  const [saving, setSaving] = useState(false)

  // Floating bubble anchor (viewport coordinates of the pressed info button).
  const [bubble, setBubble] = useState<{ key: string; x: number; y: number } | null>(null)
  useEffect(() => {
    if (!bubble) return
    const onDown = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null
      if (t?.closest('.threshold-bubble') || t?.closest('.threshold-info-btn')) return
      setBubble(null)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setBubble(null)
    }
    document.addEventListener('mousedown', onDown)
    window.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      window.removeEventListener('keydown', onKey)
    }
  }, [bubble])

  const toggleBubble = (key: string, el: HTMLElement) => {
    if (bubble?.key === key) {
      setBubble(null)
      return
    }
    const r = el.getBoundingClientRect()
    const half = 150
    const x = Math.min(Math.max(r.left + r.width / 2, half + 8), window.innerWidth - half - 8)
    setBubble({ key, x, y: r.bottom + 8 })
  }

  const bubbleDef = bubble ? THRESHOLD_DEFS.find((d) => d.key === bubble.key) : null

  // Seed the form from the project whenever the dialog opens.
  useEffect(() => {
    const ex = project?.settings.expected
    setFps(ex?.fps != null ? String(ex.fps) : '')
    setWidth(ex?.width != null ? String(ex.width) : '')
    setHeight(ex?.height != null ? String(ex.height) : '')
    setDuration(ex?.durationSec != null ? String(ex.durationSec) : '')
    setWatch(project?.settings.watchFolder ?? '')
    const saved = project?.settings.gate?.thresholds ?? {}
    const next: Record<string, string> = {}
    for (const d of THRESHOLD_DEFS) {
      next[d.key] = saved[d.key] != null ? String(saved[d.key]) : ''
    }
    setThr(next)
  }, [project])

  const overrideCount = useMemo(
    () =>
      THRESHOLD_DEFS.filter((d) => {
        const v = num(thr[d.key] ?? '')
        return v !== undefined && !Number.isNaN(v) && v !== d.def
      }).length,
    [thr],
  )

  const busy = BUSY_STAGES.has(engine.stage)
  const statusClass = engine.stage === 'error' ? 'is-error' : engine.ready ? 'is-ready' : 'is-busy'
  const statusText =
    engine.stage === 'error'
      ? (engine.detail ?? 'Engine setup failed')
      : engine.ready
        ? 'Gate engine ready'
        : busy
          ? (engine.detail ?? `Engine: ${engine.stage}`)
          : (engine.detail ?? 'Python environment not set up yet.')

  const save = async () => {
    setSaving(true)
    try {
      const ex: ExpectedFormat = {}
      for (const [key, raw] of [
        ['fps', fps],
        ['width', width],
        ['height', height],
        ['durationSec', duration],
      ] as const) {
        const v = num(raw)
        if (v === undefined) continue
        if (Number.isNaN(v) || v <= 0) {
          notify(`Expected ${key} must be a positive number`)
          setSaving(false)
          return
        }
        ex[key] = v
      }
      await setExpectedFormat(Object.keys(ex).length ? ex : null)
      await setWatchFolder(watch.trim() || null)

      const thresholds: Record<string, number> = {}
      for (const d of THRESHOLD_DEFS) {
        const v = num(thr[d.key] ?? '')
        if (v === undefined) continue
        if (Number.isNaN(v)) {
          notify(`Threshold ${d.key} must be a number`)
          setSaving(false)
          return
        }
        if (v !== d.def) thresholds[d.key] = v
      }
      await setGateThresholds(thresholds)
      notify('Settings saved')
      setSettingsOpen(false)
    } catch (err) {
      notify(`Settings failed: ${(err as Error).message}`)
    } finally {
      setSaving(false)
    }
  }

  const chooseWatch = async () => {
    const bridge = window.circletake
    if (!bridge) return
    const dir = await bridge.chooseFolder()
    if (dir) setWatch(dir)
  }

  const resetThresholds = () => {
    const next: Record<string, string> = {}
    for (const d of THRESHOLD_DEFS) next[d.key] = ''
    setThr(next)
  }

  return (
    <Modal
      title="Settings"
      subtitle="Engine, project format and gate thresholds. Stored in project.json."
      width={680}
      onClose={() => setSettingsOpen(false)}
      footer={
        <>
          <span className="settings-foot-note">
            {overrideCount > 0 ? `${overrideCount} threshold override${overrideCount === 1 ? '' : 's'} active` : 'No threshold overrides'}
          </span>
          <span className="grow" />
          <button type="button" className="btn ghost" onClick={() => setSettingsOpen(false)}>
            Cancel
          </button>
          <button type="button" className="btn primary" onClick={() => void save()} disabled={saving}>
            <Icon name="check" size={14} />
            Save settings
          </button>
        </>
      }
    >
      <section className="settings-section">
        <h3 className="caps settings-heading">Gate engine</h3>
        <div className={`settings-engine ${statusClass}`}>
          <span className={`engine-dot ${statusClass}`}>
            <span className="engine-dot-core" />
          </span>
          <div className="settings-engine-text">
            <strong>{statusText}</strong>
            <span className="settings-engine-meta mono">
              {engine.engineVersion ? `engine ${engine.engineVersion}` : 'engine —'}
              {engine.anatomyAvailable != null
                ? ` · anatomy ${engine.anatomyAvailable ? 'yes' : 'no'}`
                : ''}
              {engine.modelsPresent != null
                ? ` · models ${engine.modelsPresent}/3 cached`
                : engine.modelsReady != null
                  ? ` · models ${engine.modelsReady ? 'cached' : 'not cached yet'}`
                  : ''}
            </span>
          </div>
        </div>

        {(engine.pythonPath || engine.venvDir || engine.modelsDir) && (
          <dl className="settings-paths">
            {engine.pythonPath && (
              <>
                <dt className="caps field-label">Python</dt>
                <dd className="mono">{engine.pythonPath}</dd>
              </>
            )}
            {engine.venvDir && (
              <>
                <dt className="caps field-label">Venv</dt>
                <dd className="mono">{engine.venvDir}</dd>
              </>
            )}
            {engine.modelsDir && (
              <>
                <dt className="caps field-label">Models</dt>
                <dd className="mono">{engine.modelsDir}</dd>
              </>
            )}
          </dl>
        )}

        <div className="settings-engine-actions">
          <label className="settings-python-field">
            <span className="caps field-label">Python interpreter</span>
            <input
              className="field mono"
              placeholder="e.g. C:/Python3.12/python.exe (optional)"
              value={pythonPath}
              onChange={(e) => setPythonPath(e.target.value)}
              disabled={busy}
            />
          </label>
          <button
            type="button"
            className="btn ghost"
            onClick={() => void runEngineSetup(pythonPath)}
            disabled={busy}
          >
            <Icon name="refresh" size={14} />
            {busy ? 'Setting up…' : 'Set up / repair engine'}
          </button>
        </div>
        <p className="field-hint">
          Builds the Python environment (venv + requirements) when no working one is found. On
          Windows pick a Python 3.10–3.12 interpreter — MediaPipe has no wheels for 3.14.
        </p>
      </section>

      <section className="settings-section">
        <h3 className="caps settings-heading">Project</h3>
        <div className="settings-grid">
          <label className="settings-cell">
            <span className="caps field-label">Expected fps</span>
            <input className="field mono" inputMode="decimal" placeholder="e.g. 24" value={fps} onChange={(e) => setFps(e.target.value)} />
          </label>
          <label className="settings-cell">
            <span className="caps field-label">Width</span>
            <input className="field mono" inputMode="numeric" placeholder="e.g. 1280" value={width} onChange={(e) => setWidth(e.target.value)} />
          </label>
          <label className="settings-cell">
            <span className="caps field-label">Height</span>
            <input className="field mono" inputMode="numeric" placeholder="e.g. 720" value={height} onChange={(e) => setHeight(e.target.value)} />
          </label>
          <label className="settings-cell">
            <span className="caps field-label">Duration (s)</span>
            <input className="field mono" inputMode="decimal" placeholder="e.g. 5" value={duration} onChange={(e) => setDuration(e.target.value)} />
          </label>
        </div>
        <p className="field-hint">
          Used by the Conformance check as the project-wide target. A shot&rsquo;s own expected format
          still overrides these.
        </p>

        <div className="settings-watch">
          <label className="settings-python-field">
            <span className="caps field-label">Watch folder</span>
            <input
              className="field mono"
              placeholder="Folder to auto-ingest from (optional)"
              value={watch}
              onChange={(e) => setWatch(e.target.value)}
            />
          </label>
          <button type="button" className="btn ghost" onClick={() => void chooseWatch()}>
            <Icon name="folder" size={14} />
            Choose…
          </button>
        </div>
      </section>

      <section className="settings-section">
        <div className="settings-heading-row">
          <h3 className="caps settings-heading">Gate thresholds</h3>
          <button type="button" className="link-btn" onClick={resetThresholds}>
            Clear all overrides
          </button>
        </div>
        <p className="field-hint">
          Blank = the engine default (shown as placeholder). Only values that differ are stored and
          passed to the next gate run as <span className="mono">--thresholds</span>.
        </p>
        <table className="rates-table settings-thresholds">
          <thead>
            <tr>
              <th className="caps">Threshold</th>
              <th className="caps">Constant</th>
              <th className="caps num">Default</th>
              <th className="caps num">Override</th>
            </tr>
          </thead>
          <tbody>
            {THRESHOLD_DEFS.map((d) => (
              <tr key={d.key}>
                <td>
                  <span className="threshold-label">
                    {d.label}
                    <button
                      type="button"
                      className="threshold-info-btn"
                      title={d.hint}
                      aria-label={`Explain ${d.label}`}
                      aria-expanded={bubble?.key === d.key}
                      onClick={(e) => toggleBubble(d.key, e.currentTarget)}
                    >
                      <Icon name="info" size={12} />
                    </button>
                  </span>
                </td>
                <td className="mono threshold-key">{d.key}</td>
                <td className="mono num">{d.def}</td>
                <td className="num">
                  <input
                    className="field mono threshold-input"
                    inputMode="decimal"
                    placeholder={String(d.def)}
                    value={thr[d.key] ?? ''}
                    onChange={(e) => setThr((prev) => ({ ...prev, [d.key]: e.target.value }))}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      {bubble &&
        bubbleDef &&
        createPortal(
          <div
            className="threshold-bubble"
            role="tooltip"
            style={{ left: bubble.x, top: bubble.y }}
          >
            <strong>{bubbleDef.label}</strong>
            <p>{bubbleDef.hint}</p>
            <span className="mono threshold-key">
              {bubbleDef.key} · default {bubbleDef.def}
            </span>
          </div>,
          document.body,
        )}
    </Modal>
  )
}
