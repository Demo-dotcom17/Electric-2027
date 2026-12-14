export type PolicyItem = {
  lead?: string
  text: string
}

export type PolicyContact = {
  name: string
  email: string
  phone: string
}

export type PolicySectionData = {
  title: string
  body?: string
  items?: PolicyItem[]
  closing?: string
  contact?: PolicyContact
}

export const policyHeroText =
  "At Omkar Electricals, we are committed to protecting your privacy and ensuring transparency about how we collect, use, disclose, and safeguard your personal information. This Privacy Policy explains our data practices and your rights."

export const policyIntro =
  "At Omkar Electricals, we are committed to protecting your privacy and ensuring that your personal information is handled responsibly, securely, and transparently. We value the trust you place in us when you visit our website, contact us, request information, or explore our electrical contracting services. This Privacy Policy explains how we collect, use, store, protect, and, where necessary, disclose information obtained through your interaction with our website."

export const policyLastUpdated = "December 15, 2026"

export const policySections: PolicySectionData[] = [
  {
    title: "Information We Collect",
    body: "We may collect information about you in a variety of ways. The information we may collect on the Site includes:",
    items: [
      {
        lead: "Personal Data:",
        text: "Name, email address, phone number, mailing address, and any other information you voluntarily provide when contacting us or requesting our services.",
      },
      {
        lead: "Automatic Data:",
        text: "Information collected automatically through cookies, web beacons, and similar technologies, including IP address, browser type, operating system, referring URL, and pages visited.",
      },
      {
        lead: "Commercial Data:",
        text: "Details about your business and service requirements when requesting quotations or consultations.",
      },
    ],
  },
  {
    title: "Use of Your Information",
    body: "Having accurate information about you permits us to provide you with a smooth, efficient, and customized experience. Specifically, we may use information collected about you via the Site to:",
    items: [
      { text: "Respond to your inquiries and provide customer support" },
      { text: "Process your service requests and provide quotations" },
      { text: "Send promotional communications about new services or special offers (with your consent)" },
      { text: "Improve our website and services based on your feedback" },
      { text: "Comply with legal obligations and enforce our terms and conditions" },
      { text: "Monitor and analyze website usage and performance" },
    ],
  },
  {
    title: "Disclosure of Your Information",
    body: "We may share your information with:",
    items: [
      {
        lead: "Service Providers:",
        text: "Third parties who assist us in operating our website and conducting our business",
      },
      {
        lead: "Legal Requirements:",
        text: "When required by law or when necessary to protect our rights and the rights of others",
      },
      {
        lead: "Business Transfers:",
        text: "In the event of a merger, acquisition, or sale of assets",
      },
    ],
    closing:
      "We will not sell, trade, or rent your personal information to others without your consent, except as required by law.",
  },
  {
    title: "Security of Your Information",
    body: "We use administrative, technical, and physical security measures to protect your personal information. However, no method of transmission over the Internet or electronic storage is completely secure. While we strive to use commercially acceptable means to protect your personal information, we cannot guarantee absolute security.",
  },
  {
    title: "Cookies and Tracking Technologies",
    body: "Our website may use cookies and similar tracking technologies to enhance your experience. You can control cookie settings through your browser preferences. Please note that disabling cookies may affect some website functionality.",
  },
  {
    title: "Your Privacy Rights",
    body: "Depending on your location, you may have the following rights:",
    items: [
      { text: "The right to access your personal data" },
      { text: "The right to correct inaccurate data" },
      { text: "The right to request deletion of your data" },
      { text: "The right to opt-out of marketing communications" },
    ],
    closing:
      "To exercise these rights, please contact us using the information provided in the Contact section below.",
  },
  {
    title: "Data Retention",
    body: "We retain your personal information for as long as necessary to provide our services and comply with legal obligations. Once your information is no longer needed, we will securely delete or anonymize it according to our retention schedule.",
  },
  {
    title: "Contact Us",
    body: "If you have questions or concerns about this Privacy Policy or our privacy practices, please contact us at:",
    contact: {
      name: "Omkar Electricals",
      email: "info@omkarelectrical.in",
      phone: "+91 77210 27474",
    },
  },
  {
    title: "Changes to This Privacy Policy",
    body: "We may update this Privacy Policy from time to time to reflect changes in our practices or for other operational, legal, or regulatory reasons. We will notify you of any material changes by updating the date of this policy and posting the revised version on our website.",
  },
]
