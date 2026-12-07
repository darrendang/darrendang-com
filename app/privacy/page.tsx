import { pageMetadata } from "@/lib/seo";
import { InteriorPage } from '@/components/InteriorPage';

export const metadata=pageMetadata("/privacy/", {title:"Privacy", description:"How DarrenDang.com handles inquiries, previously submitted material, and publication permissions."});

export default function Privacy(){
  return <InteriorPage path="/privacy/" eyebrow="Legal" title="Privacy">
    <p>DarrenDang.com is designed to collect only the information needed to operate the site, respond to inquiries, and support separately governed workflows.</p>

    <h2>Previously submitted material</h2>
    <p>Shared Wisdom submissions entered private editorial review. The permissions you gave and the review history still govern how your material can be used.</p>
    <p>If you previously submitted material and want to correct it, raise a concern about how it represents you, or withdraw permission for future use on this site, <a className="text-link" href="mailto:dangphibang@gmail.com">email Darren</a>.</p>

    <h2>Publication</h2>
    <p>Contribution, canonization, and publication are separate decisions. A contributor&apos;s story remains attributable to its source. Public use requires the applicable publication permission and does not silently convert another person&apos;s experience into Darren&apos;s canon.</p>

    <h2>What not to send</h2>
    <p>Do not send passwords, financial account information, government identification numbers, confidential employer or client information, private medical records, malicious files, or personal information about another person that you do not have the right to share.</p>

    <h2>Services</h2>
    <p>As analytics, inquiry, storage, review, or other services materially change, this notice should be updated to identify relevant processing relationships and the information they handle.</p>
  </InteriorPage>
}
