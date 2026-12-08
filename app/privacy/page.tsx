import { pageMetadata } from "@/lib/seo";
import { InteriorPage } from '@/components/InteriorPage';

export const metadata=pageMetadata("/privacy/", {title:"Privacy", description:"How DarrenDang.com handles inquiries, previously submitted material, and publication permissions."});

export default function Privacy(){
  return <InteriorPage path="/privacy/" eyebrow="Legal" title="Privacy">
    <p>This public website is for reading, listening and discovering published work. Public reader submissions and feedback are currently closed.</p>

    <h2>Browsing, searching and contacting me</h2>
    <p>The public reading pages are served through GitHub Pages. Hosting providers may receive ordinary technical request information when serving pages and media. The writing-library search filters the catalog in your browser; search terms and choices can appear in the page address, so avoid entering private information.</p>
    <p>If you follow a retailer, publisher or other external link, that service handles your visit under its own privacy terms. If you send an email, the message and contact information are used to respond to your inquiry.</p>

    <h2>Previously submitted material</h2>
    <p>Earlier Shared Wisdom submissions entered private editorial review. The public submission form is no longer open. The permissions you gave and the review history still govern how previously submitted material can be used.</p>
    <p>If you previously submitted material and want to correct it, raise a concern about how it represents you, or withdraw permission for future use on this site, <a className="text-link" href="mailto:dangphibang@gmail.com">email Darren</a>.</p>

    <h2>Publication</h2>
    <p>Sharing a story privately does not grant permission to publish it. Public use requires the applicable permission and preserves attribution to the person who shared it.</p>

    <h2>What not to send</h2>
    <p>Do not send passwords, financial account information, government identification numbers, confidential employer or client information, private medical records, malicious files, or personal information about another person that you do not have the right to share.</p>

    <h2>Changes to this notice</h2>
    <p>If the public submission or other data-collection services change, this notice will be updated to describe the relevant changes.</p>
  </InteriorPage>
}
