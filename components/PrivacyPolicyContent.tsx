import type { ReactNode } from "react";
import { CONTACT_INFO } from "@/lib/constants";

const LAST_UPDATED = "July 29, 2026";

type Section = {
  title: string;
  content: ReactNode;
};

const sections: Section[] = [
  {
    title: "Introduction",
    content: (
      <>
        <p>
          BaytCode Technologies Pvt Ltd (&quot;BaytCode,&quot; &quot;we,&quot;
          &quot;us,&quot; or &quot;our&quot;) is committed to protecting your
          privacy. This Privacy Policy explains how we collect, use, disclose,
          and safeguard your information when you visit our website, contact us,
          or use our IT services including web development, mobile applications,
          custom software, and related consulting services.
        </p>
        <p>
          By accessing or using our website and services, you agree to the
          collection and use of information in accordance with this policy. If
          you do not agree with our policies and practices, please do not use
          our website or services.
        </p>
      </>
    ),
  },
  {
    title: "Information We Collect",
    content: (
      <>
        <p>We may collect the following types of information:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <strong>Contact information:</strong> Name, email address, phone
            number, company name, and any message you send when you contact us
            via email or through our website.
          </li>
          <li>
            <strong>Usage data:</strong> Pages visited, time spent on pages,
            browser type, device type, operating system, referring URLs, and
            general interaction data collected automatically when you browse our
            website.
          </li>
          <li>
            <strong>Technical data:</strong> IP address, cookies, and similar
            tracking technologies used to improve website performance and user
            experience.
          </li>
          <li>
            <strong>Project-related information:</strong> Business requirements,
            technical specifications, and other details you voluntarily provide
            when engaging our services.
          </li>
        </ul>
      </>
    ),
  },
  {
    title: "How We Use Your Information",
    content: (
      <>
        <p>We use the information we collect to:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Respond to inquiries and provide customer support</li>
          <li>Deliver, manage, and improve our IT services</li>
          <li>Communicate about projects, proposals, and service updates</li>
          <li>Analyze website usage to enhance user experience</li>
          <li>Maintain security and prevent fraudulent activity</li>
          <li>Comply with legal obligations and enforce our agreements</li>
        </ul>
      </>
    ),
  },
  {
    title: "Legal Basis & Compliance",
    content: (
      <p>
        We process your personal data based on your consent, our legitimate
        business interests in providing and improving our services, and
        compliance with applicable laws. As an India-based company, we strive
        to comply with applicable Indian data protection regulations, including
        the Digital Personal Data Protection Act, 2023 (DPDP Act), where
        applicable to our processing activities.
      </p>
    ),
  },
  {
    title: "Cookies & Tracking Technologies",
    content: (
      <>
        <p>
          Our website may use cookies and similar technologies to remember
          preferences, analyze traffic, and improve functionality. Cookies are
          small data files stored on your device.
        </p>
        <p>
          You can control cookies through your browser settings. Disabling
          cookies may affect certain features of our website. We do not use
          cookies to collect sensitive personal information without your
          knowledge.
        </p>
      </>
    ),
  },
  {
    title: "Data Sharing & Third Parties",
    content: (
      <>
        <p>
          We do not sell your personal information. We may share data only in
          the following circumstances:
        </p>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            With trusted service providers who assist in hosting, analytics, or
            communication (bound by confidentiality obligations)
          </li>
          <li>When required by law, regulation, or legal process</li>
          <li>
            To protect the rights, property, or safety of BaytCode, our clients,
            or others
          </li>
          <li>With your explicit consent</li>
        </ul>
      </>
    ),
  },
  {
    title: "Data Retention",
    content: (
      <p>
        We retain personal information only for as long as necessary to fulfill
        the purposes outlined in this policy, including providing services,
        maintaining business records, and complying with legal obligations.
        When data is no longer needed, we securely delete or anonymize it.
      </p>
    ),
  },
  {
    title: "Data Security",
    content: (
      <p>
        We implement appropriate technical and organizational measures to
        protect your personal information against unauthorized access,
        alteration, disclosure, or destruction. However, no method of
        transmission over the internet or electronic storage is 100% secure,
        and we cannot guarantee absolute security.
      </p>
    ),
  },
  {
    title: "Your Rights",
    content: (
      <>
        <p>
          Depending on applicable law, you may have the right to:
        </p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Access the personal data we hold about you</li>
          <li>Request correction of inaccurate or incomplete data</li>
          <li>Request deletion of your personal data</li>
          <li>Withdraw consent where processing is based on consent</li>
          <li>Lodge a complaint with a relevant data protection authority</li>
        </ul>
        <p>
          To exercise these rights, please contact us using the details below.
        </p>
      </>
    ),
  },
  {
    title: "Third-Party Links",
    content: (
      <p>
        Our website may contain links to third-party websites. We are not
        responsible for the privacy practices or content of those sites. We
        encourage you to review the privacy policies of any third-party sites
        you visit.
      </p>
    ),
  },
  {
    title: "Children's Privacy",
    content: (
      <p>
        Our website and services are not directed to individuals under the age
        of 18. We do not knowingly collect personal information from children.
        If you believe we have collected information from a child, please
        contact us and we will promptly delete such data.
      </p>
    ),
  },
  {
    title: "Changes to This Policy",
    content: (
      <p>
        We may update this Privacy Policy from time to time. Changes will be
        posted on this page with an updated &quot;Last Updated&quot; date. Your
        continued use of our website after changes are posted constitutes
        acceptance of the revised policy.
      </p>
    ),
  },
  {
    title: "Contact Information",
    content: (
      <>
        <p>
          If you have questions about this Privacy Policy or wish to exercise
          your rights, please contact us:
        </p>
        <ul className="mt-4 space-y-2 text-medium-gray">
          <li>
            <strong className="text-dark-gray">Company:</strong> BaytCode
            Technologies Pvt Ltd
          </li>
          <li>
            <strong className="text-dark-gray">Email:</strong>{" "}
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="text-brand-accent hover:underline"
            >
              {CONTACT_INFO.email}
            </a>
          </li>
          <li>
            <strong className="text-dark-gray">Phone:</strong>{" "}
            <a
              href={`tel:${CONTACT_INFO.phone.replace(/\s/g, "")}`}
              className="text-brand-accent hover:underline"
            >
              {CONTACT_INFO.phone}
            </a>
          </li>
          <li>
            <strong className="text-dark-gray">Location:</strong>{" "}
            {CONTACT_INFO.location}
          </li>
        </ul>
      </>
    ),
  },
];

export function PrivacyPolicyContent() {
  return (
    <article className="space-y-10">
      <header>
        <p className="text-sm font-medium text-primary">Legal</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-dark-gray sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-medium-gray">
          Last updated: {LAST_UPDATED}
        </p>
      </header>

      <div className="space-y-8 text-base leading-relaxed text-medium-gray">
        {sections.map((section) => (
          <section key={section.title}>
            <h2 className="mb-3 text-xl font-semibold text-dark-gray">
              {section.title}
            </h2>
            <div className="space-y-4">{section.content}</div>
          </section>
        ))}
      </div>
    </article>
  );
}
