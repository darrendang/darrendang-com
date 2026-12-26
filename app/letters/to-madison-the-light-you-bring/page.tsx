import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { InteriorPage } from "@/components/InteriorPage";
import { RelatedReading } from "@/components/RelatedReading";
import { WorkStructuredData } from "@/components/WorkStructuredData";
import styles from "../to-nathan-the-way-you-see/page.module.css";
import local from "./page.module.css";

const route = "/letters/to-madison-the-light-you-bring/";
const title = "To Madison: The Light You Bring";
const subtitle = "A letter to our daughter about faith, courage, kindness, and the joy she brings into the lives of those around her.";
const description = "A birthday letter from Dad and Mom celebrating Madison's faith, kindness and courage, with a video slideshow and three original musical interpretations.";
const video = "/videos/The%20Light%20You%20Bring_Madison_Github.mp4";
const tracks = [
  {
    "title": "Piano Soul",
    "src": "/audio/Song_Madison_The%20Light%20You%20Bring_Piano%20Soul.mp3"
  },
  {
    "title": "R&B",
    "src": "/audio/Song_Madison_The%20Light%20You%20Bring_R%26B.mp3"
  },
  {
    "title": "Country",
    "src": "/audio/Song_Madison_The%20Light%20You%20Bring_Country.mp3"
  }
];
const letterParagraphs = [
  "Dear Madison,",
  "As I went through the photographs I collected of you over the past year, I found myself smiling.",
  "Each photograph captures a moment in your life. Together, they remind me of something that is much harder to capture in a photograph: the joy you bring to the people around you.",
  "You have always been our sunshine.",
  "I love your laughter, your enthusiasm for life, your confidence, and the way you can make an ordinary moment feel special.",
  "But as I watch you grow into the young woman you are today, I have come to appreciate something even more about you.",
  "You have a strong sense of who you are.",
  "I admire your willingness to stand up for what you believe is right, even when doing so is not easy. I admire that you can be strong in your convictions without losing your kindness toward others.",
  "There is a beautiful balance in that.",
  "Confidence need not come at the expense of humility. Strength need not come at the expense of compassion. You can have a voice of your own while still making room for the voices of others.",
  "I see these qualities in you, and they make me proud.",
  "Your faith is also something your mom and I deeply admire. What is particularly meaningful to me is how you express your Catholic faith through the way you live, the way you care for others, and the choices you make.",
  "Sometimes the most powerful expression of faith is simply how we treat another human being.",
  "I hope that through your example, others will come to experience the love, hope and kindness that your faith inspires in you.",
  "As proud as we are of your accomplishments at the United States Naval Academy, some of the things that mean the most to us are the little things you do.",
  "The messages you send.",
  "The time you make to share your experiences with us.",
  "The care you show for your brothers.",
  "Even as your world grows larger and your life becomes busier, you continue to make room for your family.",
  "You may not realize how much those little moments mean to your mom and me.",
  "As parents, we spend years preparing our children to become independent. What a wonderful gift it is when they become independent and still choose to share their lives with us.",
  "Thank you for that gift.",
  "I wrote a song for you called The Light You Bring. It is a small attempt to capture the many things your mom and I love about you.",
  "I created three versions of the song: an R&B version, a Piano Soul version, and a Country version. Different musical expressions, but the same words and the same love.",
  "For the Piano Soul version, I gathered photographs from the past year and put them together into a video celebrating this chapter of your life.",
  "As I look through these photographs, I am reminded of how fortunate your mom and I are to have a daughter like you.",
  "One day, perhaps many years from now, I hope you will watch this video, listen to these songs, and smile as you remember this part of your journey.",
  "And I hope you will always remember how deeply you are loved.",
  "But there is something else I want you to remember.",
  "You do not always have to be the sunshine in someone else's life.",
  "There will be days when you need someone to bring a little sunshine into yours.",
  "Give yourself permission to rest, to be vulnerable, to ask for help, and to receive the same love and kindness you so freely give to others.",
  "You deserve that, too.",
  "Your mom and I are proud of what you have accomplished, but our love for you has never depended on what you accomplish.",
  "We love you for who you are.",
  "May God continue to guide you as you discover your own path. May you find people who cherish your heart, friendships that enrich your life, and opportunities to pursue the things that bring you genuine happiness.",
  "And wherever life takes you, know that there will always be a place for you in our hearts and in our home.",
  "Thank you for bringing so much joy into our lives.",
  "We are so proud of you, Madison.",
  "We love you, and we love being your parents.",
  "Happy birthday, our sunshine.",
  "May the light you bring into the world always find its way back to you.",
  "With all our love,",
  "Mom and Dad"
];
const writtenLyrics = [
  {
    "title": "Verse 1",
    "text": "You walk in and the day feels new,\nThere’s a little more laughter because of you.\nYou carry yourself with your head held high,\nWith an open heart and a spark in your eyes.\nYou stand for right when it’s hard to do,\nWith a kindness that still comes shining through.\nYou know your voice, and you lead with grace,\nMaking this world a warmer place."
  },
  {
    "title": "Chorus",
    "text": "Madison, you make the world feel brighter,\nYou lift a heart and make the load feel lighter.\nWe’re so proud of who you are,\nOur sunshine, near or far.\nMay the love you give come back to you,\nMay God walk with you in all you do.\nHappy birthday, hear your family sing—\nWe love you, and the light you bring."
  },
  {
    "title": "Verse 2",
    "text": "You live your faith in what you do,\nLetting the love of Christ shine through.\nThe care you give helps others see\nWhat hope and living faith can be.\nYou make the time to check on your brothers,\nAnd give that same warm care to others.\nEven as you build a life that’s new,\nYou bring us into it with you.\nFrom miles away, through busy days,\nYou keep us close in a hundred ways.\nA little message, time to share—\nIt means so much to know you care."
  },
  {
    "title": "Chorus",
    "text": "Madison, you make the world feel brighter,\nYou lift a heart and make the load feel lighter.\nWe’re so proud of who you are,\nOur sunshine, near or far.\nMay the love you give come back to you,\nMay God walk with you in all you do.\nHappy birthday, hear your family sing—\nWe love you, and the light you bring."
  },
  {
    "title": "Bridge",
    "text": "May this year bring you room to rest,\nAnd time to do what you love best.\nMay you find friends who see you through,\nAnd give the care you give them, too.\nAnd when you need some sunshine, know\nOur love goes everywhere you go.\nThrough every change, through all you do,\nWe are here, and we love you."
  },
  {
    "title": "Final Chorus",
    "text": "Madison, you make the world feel brighter,\nYou lift a heart and make the load feel lighter.\nWe’re so proud of who you are,\nOur sunshine, near or far.\nMay the love you give come back to you,\nMay God walk with you in all you do.\nHappy birthday, let your own heart sing—\nToday we celebrate the light you bring."
  },
  {
    "title": "Outro",
    "text": "Happy birthday, Madison,\nWe’re so glad you’re you."
  },
  {
    "title": "Spoken",
    "text": "We love you.\nMom and Dad."
  }
];

export const metadata: Metadata = pageMetadata(route, {
  title, description,
  openGraph: { title: "To Madison: The Light You Bring | Darren Dang", description, type: "article", url: route },
});

export default function ToMadisonPage() {
  return (
    <InteriorPage path={route} eyebrow="Special Letter / Song · December 2026" title={title} wide>
      <WorkStructuredData kind="Article" name={title} path={route} description={description} />
      <header className={styles.intro}>
        <p className="lead">{subtitle}</p>
        <p className={styles.byline}>Darren Dang <span aria-hidden="true">·</span> <time dateTime="2026-12">December 2026</time></p>
      </header>
      <figure className={local.slideshow} id="birthday-video">
        <video controls playsInline preload="metadata" aria-label="The Light You Bring, Madison's birthday slideshow with Piano Soul soundtrack">
          <source src={video} type="video/mp4" />
          Your browser does not support video playback. <a href={video}>Open the slideshow.</a>
        </video>
        <figcaption>The Light You Bring · Birthday slideshow with the Piano Soul version</figcaption>
      </figure>
      <article className={styles.letter} aria-label="A letter to Madison" data-madison-letter="">
        {letterParagraphs.map((paragraph, index) => (
          <p key={index} className={index >= letterParagraphs.length - 2 ? styles.signature : undefined}>
            {paragraph === "I wrote a song for you called The Light You Bring. It is a small attempt to capture the many things your mom and I love about you." ? <>I wrote a song for you called <em>The Light You Bring</em>. It is a small attempt to capture the many things your mom and I love about you.</> : paragraph}
          </p>
        ))}
      </article>
      <section className={styles.song} id="madisons-song" aria-labelledby="madison-song-heading">
        <div className="eyebrow bronze">Companion song</div>
        <h2 id="madison-song-heading">The Light You Bring</h2>
        <p className={styles.songLead}>Three musical interpretations, one birthday wish from Mom and Dad.</p>
        {tracks.map(({ title, src }) => (
          <div className={local.track} key={src}>
            <h3>{title}</h3>
            <audio controls preload="metadata" aria-label={`Listen to The Light You Bring, ${title} version`}>
              <source src={src} type="audio/mpeg" />
              Your browser does not support audio playback. <a href={src}>Open the recording.</a>
            </audio>
          </div>
        ))}
        <p className={styles.lyricsNote}>Original recordings created with Suno. Listening is always optional.</p>
        <details className={styles.lyrics} id="lyrics">
          <summary>Read the approved written lyrics</summary>
          <div className={styles.lyricsBody}>
            <p className={styles.lyricsNote}>These are the shared written lyrics. The words and phrasing may differ from the recorded performances.</p>
            {writtenLyrics.map((section, index) => (
              <section key={index} className={styles.lyricsSection}>
                <h3>{section.title}</h3>
                <p>{section.text}</p>
              </section>
            ))}
          </div>
        </details>
      </section>
      <RelatedReading sourcePath={route} works={[
        { title: "To Zachary: Phi Tâm", href: "/letters/to-zachary-phi-tam/" },
        { title: "To Nathan: The Way You See", href: "/letters/to-nathan-the-way-you-see/" },
      ]} />
    </InteriorPage>
  );
}
