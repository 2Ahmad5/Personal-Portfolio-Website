import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import './journalism.css'

type Story = {
  id: string
  label: string
  videoId: string
  portrait?: boolean
}

const stories: Story[] = [
  { id: 'vo', label: 'VO', videoId: 'FQUhykLUZcU' },
  { id: 'vosot', label: 'VOSOT', videoId: 'u-JTSrbZpmM' },
  { id: 'social', label: 'Social Media Story', videoId: 'ADRfu2MX_eo', portrait: true },
  { id: 'package', label: 'Package', videoId: '9wgAQOzS4-s' },
  { id: 'interview', label: 'Interview', videoId: 'pcSDXEUeYis' },
]

function VideoPlayer({ story }: { story: Story }) {
  const [ready, setReady] = useState(false)

  return (
    <iframe
      className={ready ? 'is-ready' : undefined}
      src={`https://www.youtube-nocookie.com/embed/${story.videoId}`}
      title={story.label}
      onLoad={() => setReady(true)}
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      referrerPolicy="strict-origin-when-cross-origin"
      allowFullScreen
    />
  )
}

function Journalism() {
  const [selected, setSelected] = useState(0)
  const [mountedPlayers, setMountedPlayers] = useState([0])

  useEffect(() => {
    // Keep the outgoing player intact until its slide has finished moving.
    const timer = window.setTimeout(() => setMountedPlayers([selected]), 650)
    return () => window.clearTimeout(timer)
  }, [selected])

  const selectStory = (index: number) => {
    setMountedPlayers((players) => players.includes(index) ? players : [...players, index])
    setSelected(index)
  }

  return (
    <div className="journalism-page">
      <header className="journalism-header">
        <a className="journalism-name" href="/">Ahmad Choudhary<span>.</span></a>
      </header>
      <main className="journalism-layout" aria-labelledby="journalism-heading">
        <h1 id="journalism-heading">Journalism<span>.</span></h1>
        <div className="journalism-cinema">
          <div className="journalism-reel" aria-label="Video filmstrip">
            {stories.map((story, index) => {
              // Fixed positions avoid slides jumping across the reel at its ends.
              const distance = index - selected
              const active = index === selected
              return (
                <section
                  key={story.id}
                  className={`journalism-frame ${active ? 'is-active' : ''}`}
                  style={{ transform: `translateX(${distance * 96}%) scale(${active ? 1 : 0.9})` }}
                  aria-label={story.label}
                  aria-hidden={!active}
                  inert={!active}
                >
                  <div className="journalism-screen" data-portrait={story.portrait || undefined}>
                    <img
                      className="journalism-poster"
                      src={`https://i.ytimg.com/vi/${story.videoId}/mqdefault.jpg`}
                      alt=""
                    />
                    {mountedPlayers.includes(index) && <VideoPlayer story={story} />}
                  </div>
                </section>
              )
            })}
          </div>
          <nav className="journalism-formats" aria-label="Select a video">
            {stories.map((story, index) => (
              <button
                key={story.id}
                type="button"
                aria-pressed={selected === index}
                onClick={() => selectStory(index)}
              >
                {story.label}
              </button>
            ))}
          </nav>
        </div>
      </main>
    </div>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Journalism />
  </StrictMode>,
)
