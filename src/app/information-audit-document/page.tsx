import LegalDocument from "@/components/sections/legal/legal-document";
import { pageMetadata } from "@/lib/page-metadata";

const PATH = "/information-audit-document/";

export const metadata = pageMetadata({
  title: "Info Audit Document: Assess & Manage Your Data | RapidBrains",
  description: "Find information about our data processing activities in the Information Audit Document. Learn how we collect, use, and store your data at RapidBrains.",
  path: PATH,
});

const SECTIONS = [
  { id: "sec-1", title: "1. How We Collect Information" },
  { id: "sec-2", title: "2. How We Share Information" },
  { id: "sec-3", title: "3. How We Retain/Delete Your Information" },
  { id: "sec-4", title: "4. Legal Basis For Processing Personal Information" },
  { id: "sec-5", title: "5. Security" },
  { id: "sec-6", title: "6. Access" },
  { id: "sec-7", title: "7. Your Data Protection Rights Under The General Data Protection Regulation (Gdpr)" },
  { id: "sec-8", title: "8. Children’s Privacy" },
  { id: "sec-9", title: "9. Changes To This Privacy Policy" },
  { id: "sec-10", title: "10.International Data Transfers" },
  { id: "sec-11", title: "11. Contact Us" },
  { id: "sec-12", title: "12. Declaration" },
];

export default function InformationAuditDocumentPage() {
  return (
    <LegalDocument path={PATH} sections={SECTIONS}>
      <p>This Information Audit Document Submitted by the Data Protection Officer of RapidBrains Sandeep Anand describes how RapidBrains (“RapidBrains,” “we,” “our” or “us”) hold, use, store and share information in connection with your use of our services, and applications (collectively, the “Services”). This Information audit document does not apply to information our customers may process when using our Services. We may collect and receive information about users of our Services (“users,” “you,” or “your”) from various sources, including: (i) information you provide through your user account on the services (your “Account”) if you register for our Services; (ii) your use of the Services; and (iii) from third-party websites, services, and partners. We recommend that you read this Information Audit Document in full to ensure you are fully informed.</p>
      <h2 id="sec-1">1. How We Collect Information</h2>
      <h3>Information You Provide</h3>
      <ul><li>Account Registration : When you register for an Account, we may ask for your contact information, including items such as name, company name, address, email address, Zip Code and telephone number
      <ul><li>First Name</li>
      <li>Last Name</li>
      <li>Company Name</li>
      <li>Email Address</li>
      <li>Physical Address</li>
      <li>Phone Number</li>
      <li>Language</li>
      </ul></li>
      <li>Payment Information : When you add your financial account information to your Account, that information is directed to our third-party payment processor. We also do not store your financial account information on our systems. Data we collect for payment details are:.
      <ul><li>Payment Method</li>
      <li>Currency</li>
      </ul></li>
      <li>Communications :
      <ul><li>Name</li>
      <li>Email address</li>
      <li>Phone Number</li>
      <li>Language</li>
      <li>Contents of the message</li>
      <li>Attachments you may send us</li>
      <li>Any other information you may choose to provide</li>
      <li>We may use session cookies to make it easier for you to navigate our site. The cookie itself does not contain Personal Information although it will enable us to relate your use of this site to information that you have specifically and knowingly provided. You can refuse cookies by turning them off in your browser. A session ID cookie expires when you close your browser. A persistent cookie remains on your hard drive for an extended period of time. You can remove persistent cookies by following the instructions provided in your internet browser</li>
      </ul></li>
      </ul><p>The personal information that you are asked to provide, and the reasons why you are asked to provide it, will be made clear to you at the point we ask you to provide your personal information.</p>
      <h3>Information We Receive from Third Parties</h3>
      <ul><li>Third-Party Partners. We may also receive publicly available information about you and combine it with data that we have about you.</li>
      <li>General Information is collected when you access our website. We use your IP address to identify your location/country when you use our website. We also record the information such as, the page you visited more, the time you spend in our website, the number of visit you made and if you are referred from any other websites or links.</li>
      </ul><h2 id="sec-2">2. How We Share Information</h2>
      <p>We may share the information we collect in various ways, including the following:</p>
      <ul><li>Vendors and Service Providers. We may share information with third-party tools or software with your consent for helping you provide our Services.</li>
      <li>Business Transfers. Information may be disclosed and otherwise transferred after your consent to any potential acquirer, successor, or assignee as part of any proposed merger, acquisition, debt financing, sale of assets, or similar transaction, or in the event of insolvency, bankruptcy, or receivership in which information is transferred to one or more third parties as one of our business assets.</li>
      <li>As Required By Law and Similar Disclosures. We may also share information to (i) satisfy any applicable law, regulation, legal process, or governmental request; (ii) enforce this Privacy Policy and our Terms of Service, including investigation of potential violations hereof; (iii) detect, prevent, or otherwise address fraud, security, or technical issues; (iv) respond to your requests; or (v) protect our rights, property or safety, our users and the public. This includes exchanging information with other companies and organizations for fraud protection and spam/malware prevention.</li>
      </ul><h2 id="sec-3">3. How We Retain/Delete Your Information</h2>
      <p>We retain personal information we collect from you where we have an ongoing legitimate business need to do so (for example, to provide you with a service you have requested or to comply with applicable legal, tax, or accounting requirements).</p>
      <p>When we have no ongoing legitimate business need to process your personal information, we will either delete or anonymize it or, if this is not possible (for example, because your personal information has been stored in backup archives), then we will securely store your personal information and isolate it from any further processing until deletion is possible.</p>
      <p>At anytime, before, during or after our service commitments, you have the right to delete the data on a request to us through our email <a href="mailto:privacy@rapidbrains.com">privacy@rapidbrains.com</a></p>
      <h2 id="sec-4">4. Legal Basis For Processing Personal Information</h2>
      <p>Our legal basis for collecting and using the personal information described above will depend on the personal information concerned and the specific context in which we collect it.</p>
      <h2 id="sec-5">5. Security</h2>
      <p>RapidBrains takes privacy issues seriously and wants to protect your rights. We understands and respect your concerns regarding privacy and make your online experience satisfying and safe. To do so, we employ a variety of security technologies and measures designed to protect information from unauthorized access, use, or disclosure. The measures we use are designed to provide a level of security appropriate to the risk of processing your personal information. Our project office is located in a 24/7 public access restricted space secured by state police department. Our office infrastructure are 24/7/365 monitored with CCTV cameras and access to the working spaces are restricted by a biometric system.</p>
      <h2 id="sec-6">6. Access</h2>
      <p>If you are a registered user, you may access certain information associated with your Account by logging into our Services or emailing <a href="mailto:privacy@rapidbrains.com">privacy@rapidbrains.com</a>. If you terminate your Account, any public activity on your Account prior to deletion may remain stored on our servers and may remain accessible to the public. To protect your privacy and security, we may also take reasonable steps to verify your identity before updating or removing your information.</p>
      <h2 id="sec-7">7. Your Data Protection Rights Under The General Data Protection Regulation (Gdpr)</h2>
      <p>If you are a resident of the EEA, you have the following data protection rights:</p>
      <ul><li>Transparency and modalities: In order to ensure that personal data are processed fairly, EU data protection law obliges RapidBrains to communicate transparently with data subjects regarding the processing of their data.</li>
      <li>Rights of data subjects: We at RapidBrains are obliged to give effect to the rights of our clients under EU data protection law.</li>
      <li>Identifying data subjects: Third parties might attempt to exercise a data subject’s rights without proper authorisation to do so. RapidBrains will ask data subjects to provide proof of their identity before giving effect to their rights.</li>
      <li>Exemption where the controller cannot identify the data subject : If RapidBrains cannot identify the data subject, RapidBrains is exempt from the application of certain rights of that data subject.</li>
      <li>Time limits for complying with the rights of data subjects : RapidBrains is obliged to give effect to the rights of data subjects within specified time periods, in order to avoid the frustration of those rights through excessive delays.</li>
      <li>Right to basic information : RapidBrains is only entitled to a minimum set of information mentioned in (1)(2)and (3) concerning the purposes for which their personal data will be processed.</li>
      <li>Right of access: EU data protection law obliges RapidBrains to provide data subjects with access to their personal data.</li>
      <li>Right to rectification: RapidBrains will ensure that inaccurate or incomplete data are erased or rectified. Data subjects have the right to have personal data rectified where the controller fails to comply with the Directive.</li>
      <li>Right to erasure (the “right to be forgotten”): Our clients have the right to have personal data erased or “blocked” where RapidBrains fails to comply with the Directive (especially where the data are inaccurate or incomplete).</li>
      <li>The right to restrict processing: In some circumstances, data subjects may not be entitled to require RapidBrains to erase their personal data, but may be entitled to limit the purposes for which the RapidBrains can process those data (e.g., the exercise or defence of legal claims; protecting the rights of another person or entity; purposes that serve a substantial public interest; or such other purposes as the data subject may consent to).</li>
      <li>Notifying third parties regarding rectification, erasure or restriction: Where a controller has disclosed personal data to any third parties, and the data subject has subsequently exercised any of the rights of rectification, erasure or blocking, the controller must notify those third parties of the data subject’s exercising of those rights. The controller is exempt from this obligation if it is impossible or would require disproportionate effort.</li>
      <li>Right of data portability: Data subjects have the right to transfer their personal data between controllers (e.g., to move account details from one online</li>
      <li>Right to object to processing: Data subjects have the right to object, on any compelling legitimate grounds, to the processing of personal data, where the basis for that processing is either “public interest” or “legitimate interests”, those lawful bases are not absolute, and data subjects may have a right to object to such processing. Right to object to processing for the purposes of direct marketing: Data subjects have the right to object to the processing of their personal data for the purposes of direct marketing</li>
      <li>If you wish to access, correct, update, or request deletion of your personal information, you can do so at any time by emailing <a href="mailto:privacy@rapidbrains.com">privacy@rapidbrains.com</a></li>
      <li>In addition, you can object to the processing of your personal information, ask us to restrict the processing of your personal information, or request portability of your personal information. Again, you can exercise these rights by emailing <a href="mailto:privacy@rapidbrains.com">privacy@rapidbrains.com</a></li>
      <li>Similarly, if we have collected and process your personal information with your consent, then you can withdraw your consent at any time. Withdrawing your consent will not affect the lawfulness of any processing we conducted prior to your withdrawal, nor will it affect the processing of your personal information conducted in reliance on lawful processing grounds other than consent.</li>
      <li>You have the right to complain to a data protection authority about our collection and use of your personal information. For more information, please contact your local data protection authority.</li>
      </ul><p>We respond to all requests we receive from individuals wishing to exercise their data protection rights in accordance with applicable data protection laws.</p>
      <h2 id="sec-8">8. Children’s Privacy</h2>
      <p>RapidBrains does not knowingly collect information from children under the age of 13, and children under 13 are prohibited from using our Services. If you learn that a child has provided us with personal information in violation of this Privacy Policy, you can alert us at <a href="mailto:privacy@rapidbrains.com">privacy@rapidbrains.com</a></p>
      <h2 id="sec-9">9. Changes To This Privacy Policy</h2>
      <p>This Privacy Policy may be modified from time to time, so please review it frequently. Changes to this Privacy Policy will be posted on our websites. If we materially change the ways in which we use or share personal information previously collected from you through our Services, we will notify you through our Services, by email, or other communication.</p>
      <h2 id="sec-10">10.International Data Transfers</h2>
      <p>RapidBrains is a global company. We may transfer personal information to countries other than the country in which the data was originally collected. These countries may not have the same data protection laws as the country in which you initially provided the information. When we transfer your personal information to other countries, we will protect that information as described in this Privacy Policy.</p>
      <h2 id="sec-11">11. Contact Us</h2>
      <p>If you have any questions or concerns about this Privacy Policy, please feel free to email us at <a href="mailto:privacy@rapidbrains.com">privacy@rapidbrains.com</a> The data controller of your personal information is RapidBrains.</p>
      <h2 id="sec-12">12. Declaration</h2>
      <p>If you have any questions or concerns about this Privacy Policy, please feel free to email us at <a href="mailto:privacy@rapidbrains.com">privacy@rapidbrains.com</a> The data controller of your personal information is RapidBrains.</p>
    </LegalDocument>
  );
}
