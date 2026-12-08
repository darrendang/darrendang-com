import { pageMetadata } from "@/lib/seo";
import { InteriorPage } from "@/components/InteriorPage";

export const metadata = pageMetadata("/independence/", {
  title: "Editorial Independence",
  description: "How DarrenDang.com separates Darren Dang's personal ideas and writing from his professional responsibilities and institutional affiliations.",
});

export default function Independence(){return <InteriorPage path="/independence/" eyebrow="Editorial independence" title="Ideas shared in Darren's own voice.">
  <p className="lead">The writing, books and personal reflections on DarrenDang.com are independent expressions of Darren Dang&apos;s views.</p>
  <h2>Institutional independence</h2>
  <p>Darren serves as Chief Technology Officer at the Orange County Employees Retirement System. His professional experience informs his writing. Unless explicitly identified as an official institutional presentation, the views here do not necessarily represent OCERS, NCPERS or any other affiliated institution, employer, association or organization.</p>
  <h2>Public writing, not consulting sales</h2>
  <p>While Darren serves in public employment, this website is for sharing ideas and writing, not marketing private consulting services, generating commercial leads or implying that his public role endorses a private enterprise.</p>
  <p>Published frameworks and papers offer personal perspectives and public principles. Detailed proprietary methods and nonpublic institution-specific information are not published here. Readers remain responsible for applying the ideas in accordance with their own laws, policies, duties, risks and professional judgment.</p>
</InteriorPage>}
