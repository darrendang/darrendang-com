import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { MusicCompanion } from "@/components/MusicCompanion";
import { PhiTamFamilyPhoto } from "@/components/PhiTamFamilyPhoto";
import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { carryItForwardLyrics } from "@/lib/songLyrics";
import { culturalSongs, musicMovements } from "@/lib/theWayMusicJourney";
import "./music-journey.css";

export const metadata: Metadata = pageMetadata("/the-way/music/", {
  title: "The Way in Music | Celebrating Culture and Connection",
  description:
    "Darren Dang shares his love of music through original songs across eleven cultural and linguistic traditions, alongside personal songs for family and people who shaped his life.",
});

const languageBySong: Record<string, string> = {
  vietnam: "vi",
  japan: "ja",
  italy: "it",
  brazil: "pt-BR",
  france: "fr",
  korea: "ko",
  taiwan: "zh-Hant-TW",
  spain: "es-ES",
  germany: "de",
  "united-states": "en-US",
  "mainland-china": "zh-Hans-CN",
};

const songNumber = new Map(culturalSongs.map((song, index) => [song.id, index + 1]));

export default function TheWayMusicPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="music-journey-page">
        <section className="music-journey-hero">
          <div className="container music-journey-hero-grid">
            <div>
              <Breadcrumbs path="/the-way/music/" title="The Way in Music" />
              <div className="eyebrow">The Way · In music</div>
              <h1 className="type-editorial">Different voices. Something shared.</h1>
              <p className="music-journey-lead">
                I love music because it can express things that words alone sometimes cannot.
                I love hearing how a language, a rhythm or an instrument can carry the memories of
                a place and its people. And I find something beautiful in recognizing a familiar
                feeling in music that sounds nothing like what I grew up with.
              </p>
              <p className="music-journey-personal">
                These songs are my way of celebrating what makes us unique and what connects us.
                I wanted each song to have a life of its own, not to be a translation of another.
              </p>
              <div className="music-journey-actions">
                <a className="button button-gold" href="#journey">Browse songs by language</a>
                <a className="text-link light" href="#family-songs">Songs for the people I love</a>
                <Link className="text-link light" href="/the-way/">Return to The Way</Link>
              </div>
            </div>
            <details className="music-journey-manifesto" data-music-context="">
              <summary>About these songs</summary>
              <strong>Modern first.</strong>
              <strong>Culturally unmistakable.</strong>
              <strong>Philosophically The Way.</strong>
              <p>Not translations. Original expressions of the same constitutional inheritance.</p>
            </details>
          </div>
        </section>

        <section className="section music-origin">
          <div className="container music-origin-grid">
            <div>
              <div className="eyebrow bronze">Prologue · The originating song</div>
              <h2 className="type-editorial">Carry It Forward</h2>
              <p className="lead">
                It began with a song about receiving what came before us, making it our own,
                and leaving something for the people who follow.
              </p>
              <p>
                I wondered how that thought might sound in another language. Instead of translating
                the English song, I wanted to explore what different musical traditions, imagery
                and rhythms might bring to it. The traditions are living ones, and no single song
                can speak for an entire culture.
              </p>
            </div>
            <article className="music-origin-player">
              <div className="music-origin-kicker">Origin · Global expression</div>
              <audio controls preload="metadata" aria-label="Listen to Carry It Forward">
                <source src="/audio/Song-Carry-It-Forward.mp3" type="audio/mpeg" />
                Your browser does not support audio playback.
              </audio>
              <details className="music-origin-lyrics">
                <summary>Read the originating lyrics</summary>
                <pre>{carryItForwardLyrics}</pre>
              </details>
            </article>
          </div>
        </section>

        <section className="section navy music-method">
          <div className="container">
            <details data-music-context="">
              <summary>How the songs came together</summary>
            <div className="section-intro compact">
              <div className="eyebrow">What stayed. What changed.</div>
              <h2 className="type-editorial">The philosophy stayed underneath. The songs became their own.</h2>
              <p className="lead">
                Each song began from the same constitutional center—inheritance without prescription,
                agency, teachability, contribution, and a stronger starting point for whoever comes next.
                Everything else was allowed to move.
              </p>
            </div>
            <div className="music-method-grid">
              <article>
                <span>01</span>
                <strong>Native language first</strong>
                <p>The lyric should feel conceived in the language, not translated into it.</p>
              </article>
              <article>
                <span>02</span>
                <strong>Culture as living identity</strong>
                <p>Inherited instruments and motifs enter modern production as living material, not costume.</p>
              </article>
              <article>
                <span>03</span>
                <strong>One principle, different discoveries</strong>
                <p>Each culture is free to surface a different part of The Way.</p>
              </article>
            </div>
            </details>
          </div>
        </section>

        <section id="journey" className="section music-journey-index">
          <div className="container">
            <div className="section-intro compact">
              <div className="eyebrow bronze">The cultural journey</div>
              <h2 className="type-editorial">Listen wherever a language speaks to you.</h2>
              <p className="lead">
                Each is an original song. Listen in any order, and open the lyrics when you want to read along with the original and its English companion.
              </p>
            </div>
            <nav className="music-language-strip" aria-label="Jump to a song">
              {culturalSongs.map((song) => (
                <a key={song.id} href={`#${song.id}`}>
                  <strong>{song.languageLabel}</strong>
                </a>
              ))}
            </nav>
          </div>
        </section>

        {musicMovements.map((movement) => {
          const songs = movement.songIds
            .map((id) => culturalSongs.find((song) => song.id === id))
            .filter((song): song is NonNullable<typeof song> => Boolean(song));

          return (
            <section className="section music-movement" id={movement.id} key={movement.id}>
              <div className="container">
                <div className="music-movement-head">
                  <div>
                    <div className="eyebrow bronze">{movement.eyebrow}</div>
                    <h2 className="type-editorial">{movement.title}</h2>
                  </div>
                  <p>{movement.description}</p>
                </div>

                <div className="culture-song-list">
                  {songs.map((song) => {
                    const number = songNumber.get(song.id) ?? 0;
                    const isEnglish = !song.englishLyrics;
                    return (
                      <article className="culture-song" id={song.id} key={song.id}>
                        <div className="culture-song-number" aria-hidden="true">
                          {String(number).padStart(2, "0")}
                        </div>
                        <div className="culture-song-main">
                          <header className="culture-song-head">
                            <div className="culture-song-locale">
                              {song.languageLabel} <span>·</span> {song.localeLabel}
                            </div>
                            <h3 lang={languageBySong[song.id]}>{song.title}</h3>
                            {song.englishTitle !== song.title && (
                              <p className="culture-song-english-title">{song.englishTitle}</p>
                            )}
                          </header>

                          <blockquote>{song.principle}</blockquote>
                          <p className="culture-song-sound">{song.sound}</p>

                          <audio controls preload="metadata" aria-label={`Listen to ${song.title}`}>
                            <source src={song.src} type="audio/mpeg" />
                            Your browser does not support audio playback.
                          </audio>

                          <details className="culture-song-lyrics">
                            <summary>
                              <span>{isEnglish ? "Read lyrics" : "Open lyrics + English companion"}</span>
                              <small>{isEnglish ? "Original English" : "Side-by-side reading"}</small>
                            </summary>
                            <div className={`lyrics-compare ${isEnglish ? "lyrics-compare-single" : ""}`}>
                              <section>
                                <div className="lyrics-label">
                                  {isEnglish ? "Original lyrics" : `Original · ${song.languageLabel}`}
                                </div>
                                <pre lang={languageBySong[song.id]}>{song.nativeLyrics}</pre>
                              </section>
                              {song.englishLyrics && (
                                <section>
                                  <div className="lyrics-label">English companion</div>
                                  <pre lang="en">{song.englishLyrics}</pre>
                                </section>
                              )}
                            </div>
                          </details>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            </section>
          );
        })}

        <section className="section music-coda">
          <div className="container music-coda-grid">
            <div>
              <div className="eyebrow">What I love about music</div>
              <h2 className="type-editorial">We can be connected without becoming the same.</h2>
              <p className="lead">
                Each of these songs began with something in common, yet each found its own way to express it.
                That is what I wanted to celebrate.
              </p>
              <p>
                I hope you find a song you enjoy, perhaps even one in a language you do not understand.
                There is something wonderful about discovering a feeling we share in a sound that is new to us.
              </p>
            </div>
            <blockquote className="music-coda-quote">
              <span>No one&apos;s Way is the final Way.</span>
              <strong>Perhaps the music makes that easier to hear.</strong>
            </blockquote>
          </div>
          <div className="container music-coda-actions">
            <Link className="button button-light" href="/the-way/">Return to The Way</Link>
            <Link className="text-link light" href="/the-way/constitution/">Read the Constitution →</Link>
          </div>
        </section>
        <section className="section music-family" id="family-songs" aria-labelledby="family-songs-title">
          <div className="container">
            <div className="section-intro compact">
              <div className="eyebrow bronze">Music and the people in my life</div>
              <h2 id="family-songs-title" className="type-editorial">Some things are easier to say in a song.</h2>
              <p className="lead">Some of the music closest to my heart is for the people I love and the people whose lives have touched mine.</p>
            </div>
            <nav className="music-family-links" aria-label="Personal songs and letters">
              <Link href="/letters/bo-oi/#songs-for-bo">For my father</Link>
              <Link href="/letters/me-oi/#songs-for-me">For my mother</Link>
              <Link href="/letters/the-way-was-us/">For Chrystina</Link>
              <a href="#zacharys-song">For Zachary</a>
              <a href="#nathans-song">For Nathan</a>
              <Link href="/letters/the-watch-goes-on/">A tribute to Admiral Nowakowski</Link>
            </nav>
          </div>
        </section>

        <section className="section" id="zacharys-song">
          <div className="container">
            <MusicCompanion
              eyebrow="Family · In music"
              title="A song for Zachary"
              description="A name that carries two generations, and a life that belongs to him."
              tracks={[{ title: "Phi Tâm", src: "/audio/Song-Phi-Tam-v5-v6.mp3", description: "For Zachary, from Dad." }]}
              note="Selected v5/v6 recording, created with Suno. Listening is always optional."
            >
              <PhiTamFamilyPhoto />
            </MusicCompanion>
            <p style={{ marginTop: "22px" }}><Link className="text-link" href="/letters/to-zachary-phi-tam/">Read the companion letter and approved written lyrics</Link></p>
          </div>
        </section>

        <section className="section" id="nathans-song">
          <div className="container">
            <MusicCompanion
              eyebrow="Family · In music"
              title="A song for Nathan"
              description="A father learning to listen. A son finding his own way."
              tracks={[
                {
                  title: "The Way You See",
                  src: "/audio/Song-The-Way-You-See-Nathan.mp3",
                  description: "For Nathan, from Dad.",
                },
              ]}
              note="The original uploaded recording, shared with love. Listening is always optional."
            />
            <p style={{ marginTop: "22px" }}><Link className="text-link" href="/letters/to-nathan-the-way-you-see/">Read the companion letter and original written lyrics →</Link></p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
