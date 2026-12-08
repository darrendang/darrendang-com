import { pageMetadata } from "@/lib/seo";
import {InteriorPage} from '@/components/InteriorPage';

export const metadata=pageMetadata("/connect/", {title:"Connect", description:"Contact Darren Dang for speaking, media, book inquiries, and thoughtful exchange about his independent writing and ideas."});

export default function Connect(){return <InteriorPage path="/connect/" eyebrow="Connect" title="Continue the conversation.">
  <p className="lead">For speaking, media, book or other general inquiries, email <a className="text-link" href="mailto:dangphibang@gmail.com">dangphibang@gmail.com</a>.</p>
  <p>This is a contact page for ordinary inquiries, not a consulting-sales page. Public reader submissions are currently closed. Darren&apos;s independent writing is separate from his responsibilities in public employment.</p>
  <p>You can also <a className="text-link" href="https://www.linkedin.com/in/darren-dang-2ba3b6/">connect with Darren on LinkedIn</a>.</p>
</InteriorPage>}
