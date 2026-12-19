'use client'
import React, { useState, useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { CopyMark, MagneticButton } from './Interaction'
import Link from 'next/link'
import {
  Github,
  ArrowUpRight,
  Globe,
  Gamepad2,
  Activity,
  Film,
  Youtube,
  Languages,
  Trophy,
  Mail,
} from 'lucide-react'
import { profile as p, interests, type Project, certificates, topics } from '@/data/portfolio'
export { default as Music } from './Music'
import { Preview } from './archive/Artwork'
import { CopyID } from './archive/Archive'

const ext = { target: '_blank', rel: 'noopener noreferrer' }

function gmailComposeUrl(to: string, subject: string, body: string) {
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    to
  )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

export function Showcase({ item }: { item: Project }) {
  const node = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: node, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, .6], [0, -64])
  const scale = useTransform(scrollYProgress, [0, 0.64], [1, 0.9])
  const opacity = useTransform(scrollYProgress, [0, 0.45], [1, 0])
  const reduce = useReducedMotion()

  return (
    <div ref={node} className="sequence">
      <motion.div className="splashTitle" aria-hidden style={reduce ? {} : { scale, opacity, y }}>
        <motion.span initial={false} viewport={{once:true,amount:.45}}
          whileInView={!reduce && item.slug==='e-yantra' ? {rotate:[0,-1.4,.75,-.3,0],x:[0,3,-2,1,0]} : undefined}
          transition={{duration:.42}}>
        {item.slug === 'hand-frame-ar-studio'
          ? 'Hand Frame AR'
          : item.slug === 'e-yantra'
          ? 'e-Yantra'
          : item.title}</motion.span>
      </motion.div>
      <article className="build spotPanel">
        <div className="buildBar">
          {item.url && (
            <MagneticButton><a href={item.url} aria-label={item.title + ' GitHub'} {...ext}>
              <Github />
            </a></MagneticButton>
          )}
          {item.live && (
            <MagneticButton><a href={item.live} aria-label={item.title + ' live demo'} {...ext}>
              <Globe />
            </a></MagneticButton>
          )}
          <small>{item.year}</small>
          <small>{item.field}</small>
          <Link href={'/projects/' + item.slug} aria-label={item.title + ' case study'}>
            <ArrowUpRight />
          </Link>
        </div>
        <div className="buildBody">
          <div>
            <h3>
              <Link href={'/projects/' + item.slug}>{item.title}</Link>
            </h3>
            <p>{item.summary}</p>
            <motion.div className="toolset" initial="hidden" whileInView="shown"
              viewport={{ once:true }} variants={{ shown:{ transition:{ staggerChildren:.03 } } }}>
              {item.tags.map(t => <motion.span key={t} variants={{
                hidden:{opacity:0,y:8}, shown:{opacity:1,y:0,transition:{duration:.32}}
              }}>{t}</motion.span>)}
            </motion.div>
            <Link className="caseStudy" href={'/projects/' + item.slug}>
              Read case study <ArrowUpRight />
            </Link>
          </div>
          <Preview id={item.slug} />
        </div>
      </article>
    </div>
  )
}

export function Vault() {
  const [filter, set] = useState('All')
  const shown = certificates.filter((c) => filter === 'All' || c.topic === filter)
  return (
    <>
      <div className="filters">
        {['All', ...topics].map((t) => (
          <button key={t} aria-pressed={filter === t} onClick={() => set(t)}>
            {t}
          </button>
        ))}
        <small aria-live="polite">{shown.length} certificates</small>
      </div>
      <div className="vault">
        {shown.map((c) => (
          <article key={c.title} className="spotPanel credential">
            <div className="issuer">
              <b>{c.summary}</b>
              <small>{c.year}</small>
            </div>
            <h3>{c.title}</h3>
            <div className="toolset">
              {c.tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            {c.credential && <CopyID id={c.credential} />}
            {c.url && (
              <a className="action" href={c.url} {...ext}>
                Verify credential <ArrowUpRight />
              </a>
            )}
          </article>
        ))}
      </div>
    </>
  )
}

const icons = { Trophy, Activity, Gamepad2, Film, Youtube, Languages }

export function Beyond() {
  return (
    <>
      <a className="channelBanner" href={p.youtube} {...ext}>
        <img
          src="/deep-archive.jpg"
          loading="lazy"
          width="1707"
          height="282"
          alt="The Deep Archive — watch Deep’s YouTube channel"
        />
      </a>
      <div className="interests">
        {interests.map(([title, tag, icon, body]) => (
          <article className="spotPanel" key={title}>
            {React.createElement(icons[icon])}
            <h3>{title}</h3>
            <small>{tag}</small>
            <p>{body}</p>
            {title === 'YouTube' && (
              <a id="youtube" href={p.youtube} {...ext}>
                Watch ↗
              </a>
            )}
          </article>
        ))}
      </div>
    </>
  )
}

export function Contact() {
  const [topic, set] = useState('Project')
  const [status, notify] = useState('')
  const [sending, setSending] = useState(false)
  const [sentMsg, setSentMsg] = useState('')
  const formRef = useRef<HTMLFormElement>(null)

  const directGmail = gmailComposeUrl(p.email, 'Hey Deep — reaching out from your portfolio', '')
  const links: [string, string, string][] = [
    ['Gmail me', p.email, directGmail],
    ['GitHub', p.github, p.github],
    ['LinkedIn', p.linkedin, p.linkedin],
  ]

  async function copy(label: string, value: string) {
    try {
      await navigator.clipboard.writeText(value)
      notify(label + ' copied')
    } catch {
      notify(value)
    }
    setTimeout(() => notify(''), 2400)
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const name = String(data.get('name') || '')
    const email = String(data.get('email') || '')
    const message = String(data.get('message') || '')

    setSending(true)
    setSentMsg('')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, topic, message }),
      })
      const json = await res.json()

      if (json.ok) {
        setSentMsg("Message sent directly to Deep's inbox!")
        formRef.current?.reset()
      } else {
        const subject = `${topic} inquiry from ${name}`
        const body = `${message}\n\n— ${name} (${email})`
        window.open(gmailComposeUrl(p.email, subject, body), '_blank', 'noopener,noreferrer')
        setSentMsg('Opened Gmail with your message pre-filled!')
      }
    } catch {
      const subject = `${topic} inquiry from ${name}`
      const body = `${message}\n\n— ${name} (${email})`
      window.open(gmailComposeUrl(p.email, subject, body), '_blank', 'noopener,noreferrer')
      setSentMsg('Opened Gmail with your message pre-filled!')
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="inquiry">
      <div>
        {links.map(([label, value, href]) => (
          <div className="contactRow spotPanel" key={label}>
            <a href={href} {...ext}>
              {label} ↗<small>{value.replace('https://', '')}</small>
            </a>
            <button aria-label={'Copy ' + label} onClick={() => copy(label, value)}>
              <CopyMark done={status === label + ' copied'} />
            </button>
          </div>
        ))}
        <p role="status">{status}</p>
      </div>

      <form ref={formRef} onSubmit={handleSubmit}>
        <small>What’s on your mind?</small>
        <div className="filters">
          {['Project', 'Research', 'Hackathon', 'Other'].map((t) => (
            <button className="topicPill" type="button" aria-pressed={topic === t} key={t} onClick={() => set(t)}>
              {topic===t && <motion.span aria-hidden className="topicInk" layoutId="contact-topic"
                transition={{type:'spring',stiffness:380,damping:32}}/>}
              {t}
            </button>
          ))}
        </div>
        <label>
          Name
          <input name="name" required autoComplete="name" maxLength={90} />
        </label>
        <label>
          Email
          <input name="email" required autoComplete="email" type="email" maxLength={180} />
        </label>
        <label>
          Message
          <textarea name="message" required rows={4} maxLength={1200} />
        </label>
        <div className="flex flex-wrap items-center gap-3">
          <MagneticButton><button className="btn white" disabled={sending}>
            {sending ? 'SENDING...' : 'SEND MESSAGE →'}
          </button></MagneticButton>
          <a
            href={directGmail}
            {...ext}
            className="inline-flex items-center gap-2 rounded-full border border-[#0FA4AF]/35 bg-[#024950]/70 px-4 py-2.5 font-mono text-xs tracking-wider text-[#AFDDE5] transition-transform hover:border-[#0FA4AF] hover:text-white"
          >
            <Mail size={14} />
            <span>OPEN IN GMAIL ↗</span>
          </a>
        </div>
        <p role="status">{sentMsg || 'Sends directly or opens pre-filled in Gmail.'}</p>
      </form>
    </div>
  )
}
