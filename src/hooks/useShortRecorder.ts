import { useRef, useCallback } from 'react'

export type RecorderPhase = 'off' | 'starting' | 'live' | 'recording' | 'preview'

export type RecorderErrorCode =
  | 'browser_unsupported'
  | 'recording_unavailable'
  | 'camera_permission'
  | 'camera_not_ready'
  | 'recording_failed'
  | 'recording_error'
  | 'empty_recording'
  | 'cancelled'

const MAX_SECONDS = 60

function getRecorderMime(): string {
  const types = ['video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm', 'video/mp4']
  return types.find(t => typeof MediaRecorder !== 'undefined' && MediaRecorder.isTypeSupported(t)) ?? ''
}

export function useShortRecorder() {
  const streamRef = useRef<MediaStream | null>(null)
  const recorderRef = useRef<MediaRecorder | null>(null)
  const chunksRef = useRef<BlobPart[]>([])
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const mimeRef = useRef('')
  const previewBlobRef = useRef<Blob | null>(null)
  const previewUrlRef = useRef<string | null>(null)
  const generationRef = useRef(0)
  const suppressStopRef = useRef(false)

  const stopTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current)
      timerRef.current = null
    }
  }, [])

  const stopTracks = useCallback(() => {
    const stream = streamRef.current
    if (stream) {
      stream.getTracks().forEach(track => {
        track.onended = null
        track.stop()
      })
    }
    streamRef.current = null
  }, [])

  const stopRecorder = useCallback(() => {
    const recorder = recorderRef.current
    if (!recorder) return
    suppressStopRef.current = true
    recorder.onstop = null
    recorder.onerror = null
    recorder.ondataavailable = null
    if (recorder.state === 'recording' || recorder.state === 'paused') {
      try { recorder.requestData() } catch { /* ignore */ }
      try { recorder.stop() } catch { /* ignore */ }
    }
    recorderRef.current = null
  }, [])

  const revokePreview = useCallback(() => {
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current)
      previewUrlRef.current = null
    }
    previewBlobRef.current = null
  }, [])

  const shutdown = useCallback(() => {
    generationRef.current += 1
    stopTimer()
    stopRecorder()
    stopTracks()
    chunksRef.current = []
    suppressStopRef.current = false
  }, [stopTimer, stopRecorder, stopTracks])

  const attachToVideo = useCallback((video: HTMLVideoElement | null) => {
    if (!video) return
    const stream = streamRef.current
    if (!stream) {
      video.srcObject = null
      return
    }
    video.srcObject = stream
    video.muted = true
    video.playsInline = true
    void video.play().catch(() => {})
  }, [])

  const detachVideo = useCallback((video: HTMLVideoElement | null) => {
    if (!video) return
    video.pause()
    video.srcObject = null
  }, [])

  const startCamera = useCallback(async (generation: number): Promise<{ ok: true } | { ok: false; error: RecorderErrorCode }> => {
    if (!navigator.mediaDevices?.getUserMedia) {
      return { ok: false, error: 'browser_unsupported' }
    }

    mimeRef.current = getRecorderMime()
    if (!mimeRef.current) {
      return { ok: false, error: 'recording_unavailable' }
    }

    stopTracks()

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 720 }, height: { ideal: 1280 } },
        audio: true,
      })

      if (generation !== generationRef.current) {
        stream.getTracks().forEach(t => t.stop())
        return { ok: false, error: 'cancelled' as const }
      }

      streamRef.current = stream
      stream.getVideoTracks().forEach(track => {
        track.onended = () => {
          if (generation === generationRef.current) stopTracks()
        }
      })

      return { ok: true }
    } catch {
      return { ok: false, error: 'camera_permission' }
    }
  }, [stopTracks])

  const beginRecording = useCallback((
    generation: number,
    onTick: (seconds: number) => void,
    onPreview: (url: string, blob: Blob) => void,
    onError: (code: RecorderErrorCode) => void,
    onBackToLive: () => void,
  ) => {
    const stream = streamRef.current
    if (!stream || generation !== generationRef.current) {
      onError('camera_not_ready')
      return
    }

    suppressStopRef.current = false
    chunksRef.current = []

    let recorder: MediaRecorder
    try {
      recorder = new MediaRecorder(stream, { mimeType: mimeRef.current })
    } catch {
      onError('recording_failed')
      return
    }

    recorderRef.current = recorder

    recorder.ondataavailable = (e) => {
      if (e.data.size > 0) chunksRef.current.push(e.data)
    }

    recorder.onerror = () => {
      if (generation !== generationRef.current) return
      stopTimer()
      onError('recording_error')
      onBackToLive()
    }

    recorder.onstop = () => {
      if (suppressStopRef.current || generation !== generationRef.current) return

      const blob = new Blob(chunksRef.current, { type: mimeRef.current || 'video/webm' })
      chunksRef.current = []
      recorderRef.current = null
      stopTimer()
      stopTracks()

      if (blob.size < 1) {
        onError('empty_recording')
        onBackToLive()
        return
      }

      revokePreview()
      previewBlobRef.current = blob
      const url = URL.createObjectURL(blob)
      previewUrlRef.current = url
      onPreview(url, blob)
    }

    try {
      recorder.start(250)
    } catch {
      recorderRef.current = null
      onError('recording_failed')
      return
    }

    let elapsed = 0
    onTick(0)
    stopTimer()
    timerRef.current = setInterval(() => {
      elapsed += 1
      onTick(elapsed)
      if (elapsed >= MAX_SECONDS && recorderRef.current?.state === 'recording') {
        stopTimer()
        try { recorderRef.current.requestData() } catch { /* ignore */ }
        recorderRef.current.stop()
      }
    }, 1000)
  }, [revokePreview, stopTimer, stopTracks])

  const endRecording = useCallback(() => {
    stopTimer()
    const recorder = recorderRef.current
    if (recorder?.state === 'recording') {
      try { recorder.requestData() } catch { /* ignore */ }
      recorder.stop()
    }
  }, [stopTimer])

  const createPublishUrl = useCallback(() => {
    const blob = previewBlobRef.current
    if (!blob) return null
    return URL.createObjectURL(blob)
  }, [])

  return {
    generationRef,
    previewUrlRef,
    previewBlobRef,
    shutdown,
    revokePreview,
    attachToVideo,
    detachVideo,
    startCamera,
    beginRecording,
    endRecording,
    createPublishUrl,
  }
}