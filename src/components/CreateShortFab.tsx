import { useRef, useState, useEffect, useCallback } from 'react'
import { X } from 'lucide-react'
import { useI18n } from '../i18n/I18nContext'
import { useShortRecorder, type RecorderErrorCode, type RecorderPhase } from '../hooks/useShortRecorder'
import { Button } from './Button'
import { Modal } from './Modal'
import type { DiscoverChipId } from '../data/discoverConstants'
import { CHIP_SHORT_LABELS, type VibeShort } from '../data/shortsData'

interface CreateShortFabProps {
  activeChip: DiscoverChipId
  ownerName: string
  dogName: string
  onPublish: (short: Omit<VibeShort, 'id' | 'views'> & { videoUrl?: string }) => void
  externalOpen?: boolean
  onExternalOpenConsumed?: () => void
  hideFab?: boolean
}

function recorderErrorMessage(code: RecorderErrorCode, errors: ReturnType<typeof useI18n>['t']['fab']['errors']): string {
  if (code === 'cancelled') return ''
  const map = {
    browser_unsupported: errors.browserUnsupported,
    recording_unavailable: errors.recordingUnavailable,
    camera_permission: errors.cameraPermission,
    camera_not_ready: errors.cameraNotReady,
    recording_failed: errors.recordingFailed,
    recording_error: errors.recordingError,
    empty_recording: errors.emptyRecording,
  } as const
  return map[code]
}

export function CreateShortFab({ activeChip, ownerName, dogName, onPublish, externalOpen, onExternalOpenConsumed, hideFab }: CreateShortFabProps) {
  const { t } = useI18n()
  const [open, setOpen] = useState(false)
  const [phase, setPhase] = useState<RecorderPhase>('off')
  const [seconds, setSeconds] = useState(0)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [error, setError] = useState('')

  const liveVideoRef = useRef<HTMLVideoElement>(null)
  const previewVideoRef = useRef<HTMLVideoElement>(null)
  const recorder = useShortRecorder()
  const recorderApiRef = useRef(recorder)
  useEffect(() => { recorderApiRef.current = recorder })
  const chipLabel = CHIP_SHORT_LABELS[activeChip]

  const resolveError = useCallback((code: RecorderErrorCode) => recorderErrorMessage(code, t.fab.errors), [t.fab.errors])

  const stopPreviewPlayback = useCallback(() => {
    const pv = previewVideoRef.current
    if (pv) {
      pv.pause()
      pv.removeAttribute('src')
      pv.load()
    }
  }, [])

  const fullStop = useCallback(() => {
    const api = recorderApiRef.current
    api.detachVideo(liveVideoRef.current)
    stopPreviewPlayback()
    api.shutdown()
    api.revokePreview()
    setPreviewUrl(null)
    setSeconds(0)
    setPhase('off')
    setError('')
  }, [stopPreviewPlayback])

  const close = useCallback(() => {
    fullStop()
    setOpen(false)
  }, [fullStop])

  const bootCamera = useCallback(async () => {
    const api = recorderApiRef.current
    const gen = api.generationRef.current
    setPhase('starting')
    setError('')

    const result = await api.startCamera(gen)
    if (result.ok === false) {
      if (result.error === 'cancelled') return
      setError(resolveError(result.error))
      setPhase('off')
      return
    }

    if (gen !== api.generationRef.current) return
    setPhase('live')
    api.attachToVideo(liveVideoRef.current)
  }, [resolveError])

  useEffect(() => {
    if (!open) return
    void bootCamera()
    return () => { recorderApiRef.current.shutdown() }
  }, [open, bootCamera])

  useEffect(() => {
    if (!externalOpen) return
    setOpen(true)
    setPhase('starting')
    onExternalOpenConsumed?.()
  }, [externalOpen, onExternalOpenConsumed])

  useEffect(() => {
    if (phase === 'live' || phase === 'recording') {
      recorderApiRef.current.attachToVideo(liveVideoRef.current)
    }
  }, [phase])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, close])

  useEffect(() => () => {
    const api = recorderApiRef.current
    api.detachVideo(liveVideoRef.current)
    stopPreviewPlayback()
    api.shutdown()
    api.revokePreview()
  }, [stopPreviewPlayback])

  const handleRecordStart = () => {
    if (phase !== 'live' || error) return
    const api = recorderApiRef.current
    const gen = api.generationRef.current
    setPhase('recording')
    api.beginRecording(
      gen,
      setSeconds,
      (url) => {
        setPreviewUrl(url)
        setPhase('preview')
      },
      (code) => setError(resolveError(code)),
      () => {
        setPhase('live')
        void bootCamera()
      },
    )
  }

  const handleRecordStop = () => {
    if (phase !== 'recording') return
    recorderApiRef.current.endRecording()
  }

  const retry = () => {
    const api = recorderApiRef.current
    stopPreviewPlayback()
    api.revokePreview()
    setPreviewUrl(null)
    setSeconds(0)
    setError('')
    void bootCamera()
  }

  const publish = () => {
    const url = recorderApiRef.current.createPublishUrl()
    if (!url) return

    onPublish({
      chip: activeChip,
      title: `${chipLabel.icon} ${t.fab.publishTitle}`,
      username: ownerName || t.fab.you,
      userId: 'me',
      gradient: 'linear-gradient(160deg, #D4A017, #C41E3A)',
      videoUrl: url,
      dogLabel: dogName,
    })

    fullStop()
    setOpen(false)
  }

  const formatTime = (s: number) => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, '0')}`
  const canRecord = phase === 'live' && !error

  return (
    <>
      {!hideFab && (
        <button
          type="button"
          onClick={() => { setOpen(true); setPhase('starting') }}
          className="absolute bottom-20 lg:bottom-14 right-5 lg:right-8 z-20 flex items-center gap-2.5 px-4 lg:px-6 py-3.5 lg:py-4 salchi-gradient text-white font-bold text-xs lg:text-sm rounded-2xl animate-fab-glow hover:brightness-[1.06] active:scale-[0.97] transition-all max-w-[calc(100%-2.5rem)] shadow-[0_8px_32px_rgba(155,107,61,0.35)]"
          aria-label={t.actions.recordShort}
        >
          <span className="text-lg leading-none">🎬</span>
          <span className="hidden sm:inline">{t.actions.recordShort}</span>
          <span className="sm:hidden">{t.fab.record}</span>
        </button>
      )}

      {open && (
        <Modal onClose={close} className="max-w-[360px] p-0 overflow-hidden">
          <div className="relative bg-ink">
            <button
              type="button"
              onClick={close}
              className="absolute top-3 right-3 z-20 p-1.5 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
              aria-label={t.actions.close}
            >
              <X size={18} />
            </button>

            <div className="relative aspect-[9/16] max-h-[70vh] mx-auto bg-black overflow-hidden">
              {/* Siempre montado para poder apagar la cámara correctamente */}
              <video
                ref={liveVideoRef}
                className={`absolute inset-0 w-full h-full object-cover [transform:scaleX(-1)] ${
                  phase === 'preview' ? 'invisible pointer-events-none' : ''
                }`}
                muted
                playsInline
                autoPlay
              />

              {phase === 'preview' && previewUrl && (
                <video
                  ref={previewVideoRef}
                  src={previewUrl}
                  className="absolute inset-0 w-full h-full object-cover z-[1]"
                  controls
                  playsInline
                  autoPlay
                />
              )}

              {phase === 'starting' && !error && (
                <div className="absolute inset-0 z-[2] flex items-center justify-center bg-black/60 pointer-events-none">
                  <p className="text-xs text-white/80">{t.fab.startingCamera}</p>
                </div>
              )}

              {phase === 'recording' && (
                <div className="absolute top-4 left-4 z-[2] flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent text-white text-xs font-bold pointer-events-none">
                  <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
                  {formatTime(seconds)}
                </div>
              )}

              {error && (
                <div className="absolute inset-0 z-[3] flex flex-col items-center justify-center gap-3 p-6 bg-black/85 text-center">
                  <p className="text-sm text-white">{error}</p>
                  <Button size="sm" variant="secondary" onClick={retry} className="!bg-white/10 !text-white !border-white/20">
                    {t.fab.retry}
                  </Button>
                </div>
              )}
            </div>

            <div className="p-4 flex flex-col items-center gap-3 bg-ink">
              {phase === 'preview' ? (
                <div className="flex gap-2 w-full">
                  <Button variant="secondary" fullWidth onClick={retry} className="!bg-white/10 !text-white !border-white/20">
                    {t.fab.retry}
                  </Button>
                  <Button variant="accent" fullWidth onClick={publish}>
                    {t.fab.publish}
                  </Button>
                </div>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={phase === 'recording' ? handleRecordStop : handleRecordStart}
                    disabled={!canRecord && phase !== 'recording'}
                    className={`w-16 h-16 rounded-full flex items-center justify-center transition-all disabled:opacity-40 ${
                      phase === 'recording' ? 'bg-white scale-110' : 'salchi-gradient hover:scale-105'
                    }`}
                    aria-label={phase === 'recording' ? t.fab.tapStop : t.fab.tapRecord}
                  >
                    {phase === 'recording' ? (
                      <span className="w-5 h-5 bg-accent rounded-sm" />
                    ) : (
                      <span className="w-7 h-7 bg-white rounded-full" />
                    )}
                  </button>
                  <p className="text-xs text-white/70">
                    {phase === 'recording' ? t.fab.tapStop : t.fab.tapRecord}
                  </p>
                </>
              )}
            </div>
          </div>
        </Modal>
      )}
    </>
  )
}