'use client'
import { useEffect, useRef, useState } from 'react'
import './music.css'
import { createPortal } from 'react-dom'
import { ArrowUpRight, Pause, Play, SkipBack, SkipForward, X } from 'lucide-react'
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
          if (!data.isPaused) autoplay.current = false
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
    stop() { autoplay.current = false; player.current?.pause() },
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

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

export default function Music() {
  const [index, select] = useState<number | null>(null)
  const [paused, freeze] = useState(false)
  const [mounted, mount] = useState(false)
  useEffect(() => mount(true), [])
  const [drag, setDrag] = useState<number | null>(null)
  const track = index === null ? null : music[index]
  const audio = useSpotify(track ? 'spotify:track:' + track.id : null)
  const playing = !!track && audio.status === 'playing'
  const commit = () => { if (drag !== null) { audio.seek(drag); setDrag(null) } }
  const pick = (i: number) => { setDrag(null); if (i === index && audio.status !== 'error') audio.toggle(); else select(i) }

  const change = (delta: number) =>
    { setDrag(null); select((i) => ((i ?? 0) + delta + music.length) % music.length) }

  return (
    <div className="musicBand" id="music">
      {/* Level, Full-Bleed HD Album Strip */}
      <div
        className="relative w-full overflow-x-clip py-6"
        style={{
          maskImage:
            'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)',
        }}
      >
        <div
          className="songStrip flex w-max gap-6 sm:gap-8 animate-song-marquee"
          style={{
            animationDuration: '90s',
            animationPlayState: paused ? 'paused' : undefined,
          }}
        >
          {[0, 1].map((n) => (
            <div className="flex shrink-0 gap-6 sm:gap-8" aria-hidden={n === 1} key={n}>
              {music.map(({ title, artist, art, id }, i) => {
                const isActive = i === index

                return (
                  <button
                    key={`${n}-${id}`}
                    type="button"
                    aria-pressed={isActive}
                    aria-label={(isActive && playing ? 'Pause ' : 'Play ') + title + ' by ' + artist}
                    tabIndex={n ? -1 : 0}
                    onClick={() => pick(i)}
                    className="group relative shrink-0 w-[220px] sm:w-[270px] aspect-[16/10] rounded-2xl cursor-pointer transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-[#8CC0EC]"
                  >
                    {isActive && <span aria-hidden className="disc" data-spin={playing} />}

                    {/* Full-Bleed HD Artwork Card */}
                    <div
                      className={`relative h-full w-full overflow-hidden rounded-2xl bg-[#0C1628] transition-all duration-300 ${
                        isActive
                          ? 'ring-2 ring-[#3A6D9C] shadow-[0_12px_32px_rgba(150,71,52,0.35)]'
                          : 'ring-1 ring-[#3A6D9C]/15 group-hover:ring-[#3A6D9C]/55 group-hover:shadow-[0_12px_30px_rgba(0,0,0,0.45)]'
                      }`}
                    >
                      <span aria-hidden className="artName">{title}</span>
                      <img
                        src={'https://i.scdn.co/image/ab67616d0000b273' + art}
                        loading="lazy"
                        alt={`${title} — ${artist}`}
                        onError={(e) => {
                          const img = e.currentTarget
                          if (!img.dataset.fallback) {
                            img.dataset.fallback = '1'
                            img.src = 'https://i.scdn.co/image/ab67616d00004851' + art
                          } else {
                            img.hidden = true
                          }
                        }}
                        className="relative h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </div>
                  </button>
                )
              })}
            </div>
          ))}
        </div>
      </div>

      <small className="mt-4 block text-center tracking-[0.2em]">
        {track ? `${track.title} — ${track.artist}` : 'CURATED FOCUS & LATE-NIGHT CODING TRACKS'}
      </small>

      {/* Existing Controls */}
      <div className="listen">
        <button
          aria-label={paused ? 'Resume music strip' : 'Pause music strip'}
          onClick={() => freeze(!paused)}
        >
          {paused ? <Play /> : <Pause />}
        </button>
        <label>
          Play a song
          <select
            aria-label="Choose a song"
            value={index ?? ''}
            onChange={(e) => { setDrag(null); select(Number(e.target.value)) }}
          >
            <option value="" disabled>
              Choose a song
            </option>
            {music.map(({ title, id }, i) => (
              <option key={id} value={i}>
                {title}
              </option>
            ))}
          </select>
        </label>
        <a href={profile.spotify} target="_blank" rel="noopener noreferrer">
          {profile.spotifyHandle} on Spotify <ArrowUpRight />
        </a>
      </div>

      {mounted && createPortal(<aside className="jukebox" aria-label="Spotify player" hidden={!track}>
        <div>
          <button aria-label="Previous song" onClick={() => change(-1)}><SkipBack /></button>
          <button aria-label={playing ? 'Pause' : 'Play'} disabled={audio.status === 'loading' || audio.status === 'error'} onClick={audio.toggle}>
            {playing ? <Pause /> : <Play />}
          </button>
          <button aria-label="Next song" onClick={() => change(1)}><SkipForward /></button>
          {track && <a key={track.id} className="trackName" href={'https://open.spotify.com/track/' + track.id} target="_blank" rel="noopener noreferrer" aria-live="polite">{track.title} ↗</a>}
          <button aria-label="Close player" onClick={() => { audio.stop(); select(null) }}><X /></button>
        </div>
        <div className="seek">
          <span>{clock(drag ?? audio.position)}</span>
          <input type="range" aria-label="Seek" min={0} max={audio.duration || 1} step={1} value={drag ?? audio.position} disabled={!audio.duration}
            onChange={(e) => setDrag(Number(e.target.value))} onPointerUp={commit} onPointerCancel={commit} onKeyUp={commit} onBlur={commit} />
          <span>{clock(audio.duration)}</span>
        </div>
        {audio.status === 'loading' && <p role="status">Loading track…</p>}
        {audio.status === 'error' && <p role="alert">Spotify isn’t responding. <button onClick={audio.retry}>Try again</button></p>}
        <div ref={audio.slot} className="streamSlot" />
      </aside>, document.body)}
    </div>
  )
}
