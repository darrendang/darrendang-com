import Image from "next/image";
import { Fragment } from "react";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { InteriorPage } from "@/components/InteriorPage";
import { RelatedReading } from "@/components/RelatedReading";
import { WorkStructuredData } from "@/components/WorkStructuredData";
import styles from "../to-nathan-the-way-you-see/page.module.css";
import local from "./page.module.css";

const route = "/letters/to-zachary-phi-tam/";
const title = "To Zachary: Phi Tâm";
const subtitle = "A letter to my son about the name we gave him, the people it carries, and the life he is making his own.";
const photo = "/images/2003-me-and-baby-phi-tam.webp";
const description = "A father's letter to Zachary about the name Phi Tâm, the grandparents it honors, and a son's own life of learning and service.";

export const metadata: Metadata = pageMetadata(route, {
  title, description,
  openGraph: { title: "To Zachary: Phi Tâm | Darren Dang", description, type: "article", url: route },
});

const letterParagraphs = [
  "Dear Zachary,",
  "There is a photograph of your grandmother holding you when you were a baby. It is one of the photographs I treasure most.",
  "Your grandfather never had the opportunity to meet you, and your grandmother did not have enough time to watch you grow up. Yet, in a very special way, they have both been part of your life from the beginning.",
  "Your name is Phi Tâm.",
  "Phi comes from my father. Tâm comes from my mother.",
  "When your mom and I got married, one of my favorite memories was watching my parents dance together. After more than forty years of marriage, they were still enjoying each other's company, staying up late dancing while celebrating our wedding.",
  "I remember telling your mom that if, when we grew older, we could share even a fraction of the love and devotion my parents had for one another, I would consider ourselves very fortunate.",
  "When you came into our lives, we wanted to carry something of them forward. Giving you their names was our way of remembering two people whose love had shaped the lives we were beginning to build together.",
  "But a name is only a beginning.",
  "As you have grown, I have enjoyed discovering the ways in which you remind me of them.",
  "I see something of my father in your willingness to serve, your sense of responsibility and your commitment to something larger than yourself.",
  "I see something of my mother in your calmness, your care for others and even in the enjoyment you find in preparing a good meal.",
  "I see parts of your mom and me in you, too.",
  "And then there are the many things that are distinctly you.",
  "Watching you graduate from the United States Naval Academy with distinction and begin your service in the Navy was a moment of tremendous pride for your mom and me.",
  "But my pride in you goes well beyond what you have accomplished.",
  "I enjoy your curiosity, your ability to express your thoughts, your quiet confidence and the ease with which you carry yourself. I admire the way you can take something seriously without taking yourself too seriously.",
  "You have grown into someone I genuinely enjoy talking with, learning from and spending time with.",
  "You were our first child. While you were learning how to make your way through the world, your mom and I were learning how to be parents.",
  "You taught us more than you probably realize.",
  "We did not always know how much guidance to give, how much freedom to allow, or when to trust that you were ready to make your own decisions.",
  "As you have grown, I have had to learn that being your father is no longer simply about preparing you for life. It is also about appreciating the life you are building and being there when you want me beside you.",
  "You now have a family of your own, responsibilities of your own, and a future that belongs to you.",
  "I look forward to seeing the traditions you and Pia create together, the experiences that shape your understanding of life, and the things you discover that your mom and I have yet to learn.",
  "I wrote a song for you called Phi Tâm.",
  "It is a celebration of the people who came before you, the love your mom and I have for you, and the person you have become.",
  "There is something in the song that captures what I feel most deeply as your father.",
  "We gave you a name.",
  "You are giving it a life.",
  "I hope you will always carry something of those who came before you, but I never want that inheritance to limit who you can become.",
  "Your grandparents lived their lives. Your mom and I are living ours. Now you have the beautiful opportunity to create yours.",
  "I wish my parents could see you today. I would love to sit beside them and watch their expressions as I told them about the man their grandson has become.",
  "But perhaps the most meaningful way to honor them is not simply to remember them. It is to continue loving, caring for and making room for those who come after us.",
  "Thank you for giving me the privilege of becoming a father.",
  "Thank you for the many things you have taught me.",
  "And thank you for giving the name Phi Tâm a meaning that belongs uniquely to you.",
  "I am proud of you, son.",
  "I love you, and I love being your dad.",
  "Happy birthday, Zachary.",
  "Love,",
  "Dad"
];

export default function ToZacharyPage() {
  return (
    <InteriorPage path={route} eyebrow="Special Letter · December 2026" title={title} wide>
      <WorkStructuredData kind="Article" name={title} path={route} description={description} />
      <header className={styles.intro}>
        <p className="lead">{subtitle}</p>
        <p className={styles.byline}>Darren Dang <span aria-hidden="true">·</span> <time dateTime="2026-12">December 2026</time></p>
      </header>
      <article className={styles.letter} aria-label="A letter to Zachary" data-zachary-letter="">
        {letterParagraphs.map((paragraph, index) => (
          <Fragment key={index}>
            <p className={index >= letterParagraphs.length - 2 ? styles.signature : undefined}>
              {paragraph === "I wrote a song for you called Phi Tâm." ? <>I wrote a song for you called <em>Phi Tâm</em>.</> : paragraph}
            </p>
            {index === 1 && <figure className={local.photo}>
              <Image src={photo} width={1536} height={2048} alt="My mother holding baby Phi Tâm." unoptimized />
              <figcaption>My mother with her grandson, Phi Tâm.</figcaption>
            </figure>}
          </Fragment>
        ))}
      </article>
      <RelatedReading sourcePath={route} works={[
        {title: "Bố Mẹ", href: "/letters/bo-me/"},
        {title: "To Nathan: The Way You See", href: "/letters/to-nathan-the-way-you-see/"},
      ]} />
    </InteriorPage>
  );
}
