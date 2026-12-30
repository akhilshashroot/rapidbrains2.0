import LegalDocument from "@/components/sections/legal/legal-document";
import { pageMetadata } from "@/lib/page-metadata";

const PATH = "/acceptable-user-policy/";

export const metadata = pageMetadata({
  title: "Acceptable User Policy | Responsible Usage Guidelines",
  description: "Learn about our responsible usage guidelines in the Acceptable User Policy. Prohibited actions, user obligations, and consequences for violations.",
  path: PATH,
});

const SECTIONS = [
  { id: "sec-1", title: "1. Acceptable User Policy" },
  { id: "sec-2", title: "2. Illegality" },
  { id: "sec-3", title: "3. Offensive Content" },
  { id: "sec-4", title: "4. Abusive Behavior against Staff" },
  { id: "sec-5", title: "5. Service Level Agreement" },
  { id: "sec-6", title: "6. Security" },
  { id: "sec-7", title: "7. Compliance" },
  { id: "sec-8", title: "8. Cooperation With Investigations and Legal Proceedings" },
  { id: "sec-9", title: "9. Dispute" },
  { id: "sec-10", title: "10. Language" },
  { id: "sec-11", title: "11. Severability" },
  { id: "sec-12", title: "12. Jurisdiction" },
  { id: "sec-13", title: "12. Post Updated" },
];

export default function AcceptableUserPolicyPage() {
  return (
    <LegalDocument path={PATH} sections={SECTIONS}>
      <h2 id="sec-1">1. Acceptable User Policy</h2>
      <p>Violation of the Acceptable User Policy (“AUP”) may result in suspension or termination of your services in accordance with the RapidBrains, trading as RapidBrains Terms of Service.</p>
      <p>You may not use RapidBrains services for actions or activities which, at our sole discretion, may be illegal, offensive and abusive or promote and foster such irresponsible behavior as well as actions contrary to accepted internet norms or behavior that threatens our infrastructure.</p>
      <h2 id="sec-2">2. Illegality</h2>
      <p>In any form, including but not limited to the unauthorized distribution or copying of copyrighted software or other data, harassment, fraud, trafficking in obscene material.</p>
      <p>You understand that all information, data, text, software, music, sound, photographs, graphics, video, messages, tags, or other materials (“Content”), privately transmitted, are the sole responsibility of the person from whom such Content originated. This means that you are entirely responsible for all Content that you upload, post, email, transmit or otherwise make available via the Services and/or Website. We do not control the Content posted or hosted via the Service and, as such, do not guarantee the accuracy, integrity, quality or completeness of such Content. You understand that by using the Website, you may be exposed to Content that is offensive, indecent or objectionable. The Content may also be out of date and we make no commitment to update such material.</p>
      <h2 id="sec-3">3. Offensive Content</h2>
      <p>We prohibit providing services which appear to us, at our sole discretion, to be offensive. This includes but is not limited to the storing or transmitting of any content or links to any content which we believe to be:</p>
      <ul><li>Excessively violent, inciting violence or threatening violence</li>
      <li>Child pornography or non-consensual sex acts</li>
      <li>Harassing or inciting hate of any person or group of persons</li>
      <li>Defamatory</li>
      <li>Violating the privacy of any person or group of persons</li>
      <li>Promotes illegal drugs</li>
      <li>Promoting or soliciting illegal activities under any applicable laws</li>
      <li>Unfair or deceptive under consumer protection laws under any jurisdiction</li>
      <li>Violates export control laws or relates to illegal arms trafficking or illegal gambling</li>
      <li>Is illegal or promotes illegal activity under your applicable laws or that of CloudSigma</li>
      <li>Creates a risk to safety, health or national security.</li>
      <li>Exposing trade secrets, infringing copyright, trademarks or patents or assisting others in doing so</li>
      </ul><p>You agree that you must evaluate, and bear all risks associated with, the use of any email and its Content, including any reliance on the accuracy, completeness, or usefulness of such Content. We shall fully co-operate with any law enforcement authorities or court order requesting or directing us to disclose the identity or locate anyone posting any material in breach of this Acceptable Use</p>
      <h2 id="sec-4">4. Abusive Behavior against Staff</h2>
      <p>We believe in professional communication, no matter what the issue is. We will not tolerate any abusive behavior, abusive language or threats against any RapidBrains staff member(s). By violating this policy, we reserve the right to permanently suspend or terminate your account(s) without prior notice and without any refund. If you are unsure about content you intend to place on our network, please check with us before you do. We reserve the right to determine what constitutes acceptable use.</p>
      <h2 id="sec-5">5. Service Level Agreement</h2>
      <p>No credit will be available under the RapidBrains Service Level Agreement for interruptions of service resulting from Acceptable Use Policy violations.</p>
      <h2 id="sec-6">6. Security</h2>
      <p>You will take appropriate security precautions including ensuring appropriately complex passwords, keeping your passwords confidential and regularly changing your passwords.</p>
      <h2 id="sec-7">7. Compliance</h2>
      <p>You will ensure that all use of RapidBrains, whether by you or by any of your users, follows the Terms of Service. In addition, you will bind your users to an Acceptable Use Policy containing all of the restrictions above.</p>
      <h2 id="sec-8">8. Cooperation With Investigations and Legal Proceedings</h2>
      <p>We may monitor any content or traffic belonging to you or to your users for the purposes of ensuring that the Services are being used lawfully.</p>
      <h2 id="sec-9">9. Dispute</h2>
      <p>Any dispute between the parties or their assigns arising out of this Contract shall be subject to binding arbitration. Any dispute arising under or relating to this Contract which is not settled by agreement of the parties shall be referred for adjudication by either party to a court of competent jurisdiction.</p>
      <h2 id="sec-10">10. Language</h2>
      <p>This Agreement is entered into in the English language. Should there be any discrepancy between this Agreement and any translation of it into any language other than English, the original English text shall prevail.</p>
      <h2 id="sec-11">11. Severability</h2>
      <p>In the event any provision of this Agreement is deemed to be void, invalid or unenforceable that provision shall be severed from the remainder of this Agreement. so as not to cause the invalidity or unenforceability of the remainder of this Agreement. All remaining provisions of this Agreement shall then continue in full force and effect. If any provision shall be deemed invalid due to its scope or breadth, such provision shall be deemed valid to the extent of the scope and breadth permitted by law.</p>
      <h2 id="sec-12">12. Jurisdiction</h2>
      <p>It is intended that this Agreement be valid and enforceable under the laws of the state of Kerala, and subjected to jurisdiction of court located at Ernakulam.</p>
      <h2 id="sec-13">12. Post Updated</h2>
      <p>01 October, 2021 RapidBrains. All rights reserved.</p>
    </LegalDocument>
  );
}
