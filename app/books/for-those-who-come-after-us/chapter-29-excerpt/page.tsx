import { pageMetadata } from "@/lib/seo";
import { BookExcerptPage } from "@/components/BookExcerptPage";

export const metadata = pageMetadata("/books/for-those-who-come-after-us/chapter-29-excerpt/", {
  title: "Chapter 29 Excerpt — What I Hope You Keep. What I Hope You Change.",
  description: "Read a selected excerpt from Chapter 29 of For Those Who Come After Us — A Life in Lessons by Darren Dang.",
});

export default function Chapter29ExcerptPage() {
  return (
    <BookExcerptPage path="/books/for-those-who-come-after-us/chapter-29-excerpt/"
      eyebrow="Inside the Book · Near the End"
      title="What I Hope You Keep. What I Hope You Change."
      dek="A selected excerpt from Chapter 29 of For Those Who Come After Us — A Life in Lessons."
      ending="This excerpt stops before the chapter’s final handoff and the Epilogue. I want the last turn of the journey to remain with the book."
      sourceNote="This excerpt stops before the chapter’s final handoff and the Epilogue. I want the last turn of the journey to remain with the book."
    >
      <p>When my mother died in 2004, I tried to summarize what my parents had given me in five words.</p>
      <p className="excerpt-beat">Devotion—Lễ.</p>
      <p className="excerpt-beat">Nghĩa—the sacred duty born of love, sacrifice, and honor.</p>
      <p className="excerpt-beat">Compassion—Nhân.</p>
      <p className="excerpt-beat">Integrity—Tín.</p>
      <p>Courage—Chí.</p>
      <p>I was thirty-one.</p>
      <p>More than twenty years later, writing this book, I realized I was trying to do something similar again.</p>
      <p>I was asking:</p>
      <p className="excerpt-beat">What did I inherit?</p>
      <p className="excerpt-beat">What did life teach me?</p>
      <p>What is worth carrying forward?</p>
      <p>But there is something I understand more clearly now.</p>
      <p>Inheritance is not a list of instructions.</p>
      <p>My parents gave me values. They also gave me enough strength to make choices they would not always have made themselves.</p>
      <p>I hope I can give you the same.</p>
      <p>There are things I hope you keep.</p>
      <p>Care deeply about something worth doing. Work hard because opportunity deserves effort, not because exhaustion is a virtue.</p>
      <p>Keep yourself capable. Keep learning. Stay curious. Understand enough of the work to respect what you ask of others.</p>
      <p>Share what you know. What you know makes you capable. What you share makes you influential.</p>
      <p>And when you see capability in someone else, give it a real chance. Give people something that matters, support them through the stretch, then let the accomplishment become theirs.</p>
      <p>If you do this long enough, something wonderful happens. The people you once taught begin teaching you. Your children may see something you missed. Your grandchildren certainly will. Listen to them.</p>
      <p>That is not a failure of what you passed down. It is the point of passing it down.</p>
      <p>And know what enough means. Ambition matters. Financial security matters. But do not become so good at pursuing more that you forget to ask what the more is for.</p>
      <p>And then there are things I hope you change.</p>
      <p>There were beliefs my parents carried that I questioned.</p>
      <p>There are beliefs I carry that you should question too.</p>
      <p>I cannot tell you which ones.</p>
      <p>If I already knew where I was wrong, I would try to correct it myself.</p>
      <p>That responsibility belongs to you.</p>
      <p className="excerpt-beat">Do not reject something simply because it is old.</p>
      <p>Do not preserve something simply because it is ours.</p>
      <p className="excerpt-beat">Understand where it came from.</p>
      <p className="excerpt-beat">Ask whether it is still worthy.</p>
      <p className="excerpt-beat">Keep what is.</p>
      <p className="excerpt-beat">Change what is not.</p>
      <p>And add what my generation could not see.</p>
      <p>I hope you discover better ways to think, work, lead, love, and live.</p>
      <p>I hope some of what I have written helps.</p>
      <p>I also hope some of it eventually becomes obsolete because you have learned something better.</p>
    </BookExcerptPage>
  );
}
