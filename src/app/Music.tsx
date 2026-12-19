'use client'
import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Pause, Play, SkipBack, SkipForward, X } from 'lucide-react'
import { music, profile } from '@/data/portfolio'

type Player = {
  addListener: (event: 'ready', callback: () => void) => void
  play: () => void
  destroy: () => void
}

type SpotifyAPI = {
  createController: (
    element: HTMLElement,
    options: { uri: string; width: string; height: number },
    callback: (player: Player) => void
  ) => void
}

let api: Promise<SpotifyAPI> | undefined

function spotify() {
  if (!api) {
    api = new Promise<SpotifyAPI>((resolve, reject) => {
      const host = window as Window & { onSpotifyIframeApiReady?: (value: SpotifyAPI) => void }
      const script = document.createElement('script')
      script.src = 'https://open.spotify.com/embed/iframe-api/v1'
      const timer = setTimeout(() => reject(new Error('Spotify timeout')), 8000)
      host.onSpotifyIframeApiReady = (value) => {
        clearTimeout(timer)
        resolve(value)
      }
      script.onerror = () => {
        clearTimeout(timer)
        reject(new Error('Embed API unavailable'))
      }
      document.head.append(script)
    })
  }
  return api
}

function Stream({ id, title }: { id: string; title: string }) {
  const mount = useRef<HTMLDivElement>(null)
  const [fallback, setFallback] = useState(false)

  useEffect(() => {
    if (fallback) return
    const root = mount.current!
    let disposed = false
    let controller: Player | undefined
    const timeout = setTimeout(() => {
      if (!disposed) setFallback(true)
    }, 13000)

    spotify()
      .then((service) => {
        if (disposed) return
        const slot = document.createElement('div')
        root.replaceChildren(slot)
        service.createController(
          slot,
          { uri: 'spotify:track:' + id, width: '100%', height: 80 },
          (player) => {
            if (disposed) {
              player.destroy()
              return
            }
            controller = player
            player.addListener('ready', () => {
              clearTimeout(timeout)
              if (!disposed) player.play()
            })
          }
        )
      })
      .catch(() => {
        if (!disposed) setFallback(true)
      })

    return () => {
      disposed = true
      clearTimeout(timeout)
      controller?.destroy()
      root.replaceChildren()
    }
  }, [id, fallback])

  if (fallback) {
    return (
      <iframe
        title={'Spotify • ' + title}
        width="100%"
        height="80"
        src={'https://open.spotify.com/embed/track/' + id}
        allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
      />
    )
  }

  return <div ref={mount} className="streamSlot" aria-label={'Spotify • ' + title} />
}

export default function Music() {
  const reduced = useReducedMotion()
  const [index, select] = useState<number | null>(null)
  const [hovered, setHovered] = useState<number | null>(null)
  const [paused, freeze] = useState(false)
  const hoverTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const track = index === null ? null : music[index]
  const hoveredTrack = hovered === null ? null : music[hovered]
  const captionTrack = hoveredTrack ?? track

  useEffect(() => {
    return () => {
      if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current)
    }
  }, [])

  const handleHoverStart = (i: number) => {
    setHovered(i)
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current)
    hoverTimerRef.current = setTimeout(() => {
      select(i)
    }, 150)
  }

  const handleHoverEnd = () => {
    setHovered(null)
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current)
      hoverTimerRef.current = null
    }
  }

  const change = (delta: number) =>
    select((i) => ((i ?? 0) + delta + music.length) % music.length)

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
          className="flex w-max gap-6 sm:gap-8 animate-song-marquee"
          style={{
            animationDuration: '90s',
            animationPlayState: paused ? 'paused' : undefined,
          }}
        >
          {[0, 1].map((n) => (
            <div className="flex shrink-0 gap-6 sm:gap-8" aria-hidden={n === 1} key={n}>
              {music.map(({ title, artist, art, id }, i) => {
                const isActive = i === index
                const isHovered = i === hovered
                const showDisc = isActive || isHovered

                return (
                  <motion.button
                    key={`${n}-${id}`}
                    type="button"
                    aria-pressed={isActive}
                    aria-label={'Play ' + title + ' by ' + artist}
                    tabIndex={n ? -1 : 0}
                    onClick={() => select(i)}
                    onMouseEnter={() => handleHoverStart(i)}
                    onMouseLeave={handleHoverEnd}
                    whileHover={{ y: -4 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 26 }}
                    className="group relative shrink-0 w-[220px] sm:w-[270px] aspect-[16/10] rounded-2xl focus:outline-none cursor-pointer"
                  >
                    {/* Floating Top-Edge Vinyl Indicator */}
                    <AnimatePresence>
                      {showDisc && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.5, y: 8 }}
                          animate={{
                            opacity: 1,
                            scale: 1,
                            y: 0,
                            rotate: isActive && !reduced ? 360 : 0,
                          }}
                          exit={{ opacity: 0, scale: 0.5, y: 8 }}
                          transition={
                            isActive && !reduced
                              ? {
                                  rotate: { repeat: Infinity, duration: 4, ease: 'linear' },
                                  opacity: { duration: 0.18 },
                                  scale: { type: 'spring', stiffness: 420, damping: 24 },
                                }
                              : { type: 'spring', stiffness: 420, damping: 24 }
                          }
                          className={`pointer-events-none absolute -top-4 left-1/2 -translate-x-1/2 z-20 flex h-8 w-8 items-center justify-center rounded-full shadow-lg ring-2 ring-[#003135] ${
                            isActive ? 'bg-[#964734]' : 'bg-[#AFDDE5]'
                          }`}
                        >
                          <span className="h-2 w-2 rounded-full bg-[#003135]" />
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Full-Bleed HD Artwork Card */}
                    <div
                      className={`relative h-full w-full overflow-hidden rounded-2xl bg-[#024950] transition-transform duration-300 ${
                        isActive
                          ? 'ring-2 ring-[#964734] shadow-[0_12px_32px_rgba(150,71,52,0.35)]'
                          : 'ring-1 ring-[#0FA4AF]/15 group-hover:ring-[#0FA4AF]/55 group-hover:shadow-[0_12px_30px_rgba(0,0,0,0.45)]'
                      }`}
                    >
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
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </div>
                  </motion.button>
                )
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Centered Monospace Caption */}
      <small className="mt-4 block text-center tracking-[0.2em]">
        {captionTrack
          ? `${captionTrack.title} — ${captionTrack.artist}`
          : 'CURATED FOCUS & LATE-NIGHT CODING TRACKS'}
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
            onChange={(e) => select(Number(e.target.value))}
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

      {/* Existing Spotify Jukebox */}
      {track && (
        <aside className="jukebox" aria-label="Spotify player">
          <div>
            <button aria-label="Previous song" onClick={() => change(-1)}>
              <SkipBack />
            </button>
            <button aria-label="Next song" onClick={() => change(1)}>
              <SkipForward />
            </button>
            <a
              href={'https://open.spotify.com/track/' + track.id}
              target="_blank"
              rel="noopener noreferrer"
              aria-live="polite"
            >
              {track.title} ↗
            </a>
            <button aria-label="Close player" onClick={() => select(null)}>
              <X />
            </button>
          </div>
          <Stream key={track.id} title={track.title} id={track.id} />
        </aside>
      )}
    </div>
  )
}
