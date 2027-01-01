'use client'
import { useEffect, useRef, useState } from 'react'
import './music.css'
import { createPortal } from 'react-dom'
import { ArrowUpRight, X } from 'lucide-react'
import { music, profile } from '@/data/portfolio'

type Update = { data: { position: number; duration: number; isPaused: boolean; isBuffering: boolean; playingURI?: string } }
type Player = {
  addListener: (event: string, callback: (e: Update) => void) => void
  loadUri: (uri: string) => void
  play: () => void
  pause: () => void
  resume: () => void
  seek: (seconds: number) => void
  destroy: () => void
}
type SpotifyAPI = {
  createController: (element: HTMLElement, options: { uri: string; width: string; height: number }, callback: (player: Player) => void) => void
}
type Status = 'loading' | 'playing' | 'paused' | 'error'

let api: Promise<SpotifyAPI> | undefined

function spotify() {
  api ??= new Promise<SpotifyAPI>((resolve, reject) => {
    const host = window as Window & { onSpotifyIframeApiReady?: (value: SpotifyAPI) => void }
    const script = document.createElement('script')
    const fail = () => { clearTimeout(timer); script.remove(); api = undefined; reject(new Error('Spotify unavailable')) }
    const timer = setTimeout(fail, 8000)
    host.onSpotifyIframeApiReady = (value) => { clearTimeout(timer); resolve(value) }
    script.src = 'https://open.spotify.com/embed/iframe-api/v1'
    script.onerror = fail
    document.head.append(script)
  })
  return api
}

/* One controller for the life of the player: tracks are swapped, never stacked */
function useSpotify(uri: string | null) {
  const slot = useRef<HTMLDivElement>(null)
  const player = useRef<Player | null>(null)
  const want = useRef('')
  const autoplay = useRef(false)
  const silenced = useRef(false)
  const creating = useRef(false)
  const alive = useRef(true)
  const watchdog = useRef<ReturnType<typeof setTimeout>>(undefined)
  const [status, setStatus] = useState<Status>('loading')
  const [time, setTime] = useState({ position: 0, duration: 0 })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    alive.current = true
    return () => {
      alive.current = false
      clearTimeout(watchdog.current)
      player.current?.destroy()
      player.current = null
      creating.current = false
    }
  }, [])

  useEffect(() => {
    clearTimeout(watchdog.current)
    if (!uri) return
    want.current = uri
    autoplay.current = true
    silenced.current = false
    setStatus('loading')
    setTime({ position: 0, duration: 0 })
    const fail = () => { if (alive.current) setStatus('error') }
    watchdog.current = setTimeout(fail, 10000)
    if (player.current) {
      player.current.loadUri(uri)
      player.current.play()
      return
    }
    if (creating.current) return
    creating.current = true
    spotify().then((service) => {
      if (!alive.current || !slot.current) return
      const element = document.createElement('div')
      slot.current.replaceChildren(element)
      const initial = want.current
      service.createController(element, { uri: initial, width: '100%', height: 80 }, (c) => {
        if (!alive.current) return c.destroy()
        player.current = c
        creating.current = false
        c.addListener('ready', () => { if (autoplay.current) c.play() })
        c.addListener('playback_update', ({ data }) => {
          if (data.playingURI && data.playingURI !== want.current) return
          clearTimeout(watchdog.current)
          if (!data.isPaused) { autoplay.current = false; if (silenced.current) c.pause() }
          setStatus(data.isBuffering ? 'loading' : data.isPaused ? 'paused' : 'playing')
          setTime({ position: data.position / 1000, duration: data.duration / 1000 })
        })
        if (want.current !== initial) c.loadUri(want.current)
      })
    }).catch(() => { creating.current = false; fail() })
  }, [uri, attempt])

  return {
    slot, status, ...time,
    toggle() {
      const c = player.current
      if (!c) return
      autoplay.current = false
      if (status === 'playing') c.pause()
      else c.resume()
    },
    stop() { autoplay.current = false; silenced.current = true; player.current?.pause() },
    resume() { silenced.current = false; player.current?.resume() },
    seek(seconds: number) {
      player.current?.seek(Math.floor(seconds))
      setTime((t) => ({ ...t, position: seconds }))
    },
    retry() {
      player.current?.destroy()
      player.current = null
      creating.current = false
      slot.current?.replaceChildren()
      setAttempt((n) => n + 1)
    },
  }
}

export default function Music() {
  const [index, select] = useState<number | null>(null)
  const [wanted, want] = useState(false)
  const [blocked, setBlocked] = useState(false)
  const [mounted, mount] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const track = index === null ? null : music[index]
  const audio = useSpotify(track ? 'spotify:track:' + track.id : null)
  const playing = audio.status === 'playing'

  const play = (i: number) => { want(true); if (i === index && audio.status !== 'error') audio.resume(); else select(i) }
  const stop = () => { clearTimeout(timer.current); want(false); audio.stop() }

  useEffect(() => { mount(true); return () => clearTimeout(timer.current) }, [])
  /* Browsers can refuse sound started by hover: only then is Spotify's own player shown */
  useEffect(() => {
    setBlocked(false)
    if (!wanted || playing) return
    const t = setTimeout(() => setBlocked(true), 3000)
    return () => clearTimeout(t)
  }, [wanted, playing, index])

  return (
    <div className="musicBand" id="music" onKeyDown={(e) => { if (e.key === 'Escape') stop() }}>
      <div className="strip relative w-full overflow-x-clip py-6" onPointerLeave={(e) => { if (e.pointerType === 'mouse') stop() }}>
        <div className="songStrip flex w-max gap-6 sm:gap-8 animate-song-marquee" style={{ animationDuration: '90s' }}>
          {[0, 1].map((n) => (
            <div className="flex shrink-0 gap-6 sm:gap-8" aria-hidden={n === 1} key={n}>
              {music.map(({ title, artist, art, id }, i) => (
                <button key={id} type="button" tabIndex={n ? -1 : 0} data-on={i === index && wanted}
                  aria-pressed={i === index && wanted} aria-label={'Play ' + title + ' by ' + artist}
                  className="card relative shrink-0 w-[220px] sm:w-[270px] aspect-[16/10] rounded-2xl cursor-pointer"
                  onPointerEnter={(e) => { if (e.pointerType !== 'mouse') return; clearTimeout(timer.current); timer.current = setTimeout(() => play(i), 350) }}
                  onPointerLeave={() => clearTimeout(timer.current)}
                  onClick={() => { clearTimeout(timer.current); if (i === index && wanted && playing) stop(); else play(i) }}>
                  <span aria-hidden className="artName">{title}</span>
                  <img src={'https://i.scdn.co/image/ab67616d0000b273' + art} loading="lazy" alt=""
                    onError={(e) => { e.currentTarget.hidden = true }} className="relative h-full w-full object-cover rounded-2xl" />
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>
      <small className="mt-4 block text-center tracking-[0.2em]" aria-live="polite">
        {track && wanted ? `${playing ? '♪ Now playing' : 'Loading'} · ${track.title} — ${track.artist}` : 'HOVER OR TAP A COVER TO PLAY'}
      </small>
      <div className="listen">
        <a href={profile.spotify} target="_blank" rel="noopener noreferrer">{profile.spotifyHandle} on Spotify <ArrowUpRight /></a>
      </div>
      {mounted && createPortal(
        <aside className="jukebox" aria-label="Spotify player" hidden={!track} data-ghost={!blocked} inert={!blocked}>
          <div>
            <small>{audio.status === 'error' ? 'Spotify isn’t responding' : 'Press play once to allow sound'}</small>
            <button aria-label="Close player" onClick={() => { stop(); select(null) }}><X /></button>
          </div>
          {audio.status === 'error' && <button onClick={audio.retry}>Try again</button>}
          <div ref={audio.slot} className="streamSlot" />
        </aside>, document.body)}
    </div>
  )
}
