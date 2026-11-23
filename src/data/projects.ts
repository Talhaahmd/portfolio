// Portfolio projects. Images are not supplied yet, so each project shows code-drawn mockups in its accent colour.
// When screenshots arrive, add `images: [wide, small, small]` to a project and the mockups are replaced automatically.
export type Project = {
  slug: string;
  /** <title> text, kept short so the full title stays under 60 characters */
  seoTitle: string;
  /** Meta description, 110 to 160 characters */
  metaDescription: string;
  /** Short name shown as the row title */
  name: string;
  /** Full case study title */
  title: string;
  client: string;
  /** Service tags (also used as filters) */
  tags: string[];
  category: string;
  /** One or two sentences for the row and the meta description */
  description: string;
  challengeSummary: string;
  challenge: string;
  solution: string;
  /** Verified numbers only: add more as the real figures come in */
  stats?: { value: string; label: string }[];
  studio: string;
  accent: string;
  onAccent: string;
  /** Screenshots: [main, second, third] */
  images?: string[];
  imageAlts?: string[];
  /** Optional caption under the main image, for screenshots that are not our own build */
  imageNote?: string;
};

export const PROJECTS: Project[] = [
  {
    slug: "cokeplan-supply-chain-demand-planning",
    seoTitle: "CokePlan: AI Demand Planning",
    metaDescription: "CokePlan is an AI planning cockpit for Coca-Cola that joins demand forecasting, production, inventory and shipments in one view. A pilot case study.",
    name: "CokePlan",
    title: "CokePlan: AI-Driven Supply Chain & Demand Planning",
    client: "Coca-Cola",
    tags: ["AI Solutions", "Enterprise Software"],
    category: "AI Solutions & Enterprise Software",
    description:
      "An AI-powered supply chain and demand planning cockpit that brings forecasting, production, inventory and shipment planning into one executive-friendly platform. Built as a pilot implementation.",
    challengeSummary: "Transform fragmented supply chain operations into an intelligent sales forecasting and enterprise planning experience.",
    challenge:
      "Coca-Cola required a smarter approach to supply chain, demand forecasting, and commercial planning. Critical operational information, including sales forecasts, production requirements, inventory levels, promotional activity, and shipment planning, needed to be brought together in one centralized environment. Disconnected spreadsheets and siloed workflows made it difficult for decision-makers to understand demand patterns, anticipate sales fluctuations, and align production with commercial objectives. The objective was to create an AI-powered platform that could translate historical sales data and market trends into actionable business intelligence.",
    solution:
      "We developed CokePlan, an AI-powered supply chain and demand planning cockpit, as a pilot implementation for Coca-Cola in collaboration with Klarus AI. The platform brings together four critical planning areas: demand forecasting, production planning, inventory visibility, and shipment optimization. By analyzing sales trends, promotional activity, and seasonality, CokePlan helps translate commercial demand into operational forecasts and planning targets. Plant-wise dashboards, gap analysis, proactive alerts, and trend indicators give leadership a centralized view of performance and emerging opportunities. From a commercial perspective, the platform supports better sales planning, more informed demand projections, and stronger alignment between sales teams and operational departments. The solution demonstrates our capabilities in enterprise AI, business intelligence, sales forecasting, and developing intelligent platforms for complex organizations.",
    images: [
      "/assets/projects/cokeplan/1.webp",
      "/assets/projects/cokeplan/2.webp",
      "/assets/projects/cokeplan/3.webp",
    ],
    imageAlts: [
      "A Coca-Cola building with the logo on its facade and a bottle-shaped tower, under a blue sky",
      "A Coca-Cola can splashing into water against a dark red background",
      "CokePlan concept preview: a dark dashboard with forecast demand, production plan, inventory cover and on-time shipment figures, a demand forecast chart, plant-wise production, gap analysis and proactive alerts. Sample data.",
    ],
    imageNote: "Pilot project. The dashboard image is a concept preview with sample data, not client figures.",
    studio: "Klarus AI",
    accent: "#D61F26",
    onAccent: "#ffffff",
  },
  {
    slug: "ustahub-service-marketplace",
    seoTitle: "Ustahub: Service Marketplace",
    metaDescription: "How we built and scaled Ustahub, a two-sided service marketplace, to 15,000+ active users across Georgia and Uzbekistan without outside investment.",
    name: "Ustahub",
    title: "Ustahub: Building & Scaling a Multi-Country Service Marketplace",
    client: "Ustahub",
    tags: ["Marketplace", "Mobile Application"],
    category: "Marketplace & Mobile Application",
    description:
      "A two-sided service marketplace built and scaled without outside investment, now serving customers and providers across Georgia and Uzbekistan with 15,000+ active users.",
    challengeSummary: "Build, acquire customers, and scale a two-sided service marketplace across emerging international markets without external investment.",
    challenge:
      "Ustahub started with a simple but ambitious goal: make it easier for people to find and access reliable service providers. However, launching a marketplace meant solving two problems simultaneously: acquiring customers and recruiting, onboarding, and retaining service providers. Our initial growth strategy involved direct sales, door-to-door vendor acquisition, customer education, and relationship building in markets where digital service marketplaces were still unfamiliar. Within less than a month, Ustahub crossed 2,000+ downloads and began receiving 5–8 daily orders. Rapid early traction introduced additional challenges around vendor management, customer retention, payment coordination, and operational scalability. With no external investment, we needed to develop a sustainable customer acquisition and business development strategy capable of supporting expansion into new markets.",
    solution:
      "We built and operated Ustahub as a complete service-provider marketplace, connecting customers with professionals across multiple service categories. Our growth strategy combined direct sales, vendor acquisition, customer outreach, strategic partnerships, and community-driven marketing. Rather than depending exclusively on paid advertising, we developed a hands-on business development model focused on building relationships with service providers and establishing trust with customers. Following initial funding secured at the Global AI Show, we expanded into Georgia, Uzbekistan, and Turkey. Georgia and Uzbekistan became successful markets. Today, Ustahub has grown into a one-stop service marketplace across these two countries, with 15,000+ active users, partnerships with some of Uzbekistan's leading influencers, and consistently 25–50 service requests across both markets. This project demonstrates our capabilities in market entry, customer acquisition, direct sales, strategic partnerships, international expansion, and scaling technology-enabled businesses.",
    stats: [
      { value: "2,000+", label: "Downloads in under a month" },
      { value: "5–8", label: "Daily orders at early launch" },
      { value: "15,000+", label: "Active users today" },
      { value: "25–50", label: "Service requests across both markets" },
    ],
    images: [
      "/assets/projects/ustahub/1.webp",
      "/assets/projects/ustahub/2.webp",
      "/assets/projects/ustahub/3.webp",
    ],
    imageAlts: [
      "Ustahub home screen: a landing page headline about finding trusted service providers, with the mobile app shown on two phones",
      "Ustahub urgent service section: a request is sent to the 3 to 5 nearest providers at once and the first to accept heads to the customer",
      "Ustahub request types: small jobs, urgent, large orders, remote and repeat requests, each with its own format",
    ],
    studio: "Klarus AI",
    accent: "#0E8F9A",
    onAccent: "#ffffff",
  },
  {
    slug: "wusuq-legal-services",
    seoTitle: "Wusuq: Legal Services Platform",
    metaDescription: "Wusuq is a legal services marketplace covering 518 cities and 4,500+ lawyer profiles, built to make lawyers and court documents easy to reach in Pakistan.",
    name: "Wusuq",
    title: "Wusuq: Digitizing Legal Services Across Pakistan",
    client: "Wusuq",
    tags: ["LegalTech", "Digital Transformation"],
    category: "LegalTech & Digital Transformation",
    description:
      "A digital legal services platform that connects people with lawyers and paralegals across 518 cities, so court documents and legal help no longer need a trip to another city.",
    challengeSummary: "Develop a scalable legal services marketplace and customer acquisition ecosystem covering hundreds of cities across Pakistan.",
    challenge:
      "Accessing legal assistance in Pakistan can be a complicated and time-consuming process, particularly when individuals and businesses require legal representation or court documentation from another city. Finding the right lawyer, identifying relevant services, and coordinating with local representatives traditionally depends on personal connections and offline networks. Wusuq set out to address this challenge by creating a centralized legal services network connecting individuals and businesses with lawyers and paralegal professionals nationwide. Beyond technology development, the challenge involved creating a scalable service marketplace, establishing trust, expanding professional coverage, and making specialized legal services easier to discover and purchase.",
    solution:
      "We developed Wusuq as a digital legal services marketplace designed to make legal assistance accessible across Pakistan. The platform brings lawyer discovery, legal consultations, and paralegal services into one connected ecosystem. Users can explore lawyer profiles based on location and practice area, request legal assistance, and order court-related documentation without traveling between cities. Its service marketplace supports case files, case information, case records, case searches, FIR copies, and other legal documentation. From a business development perspective, Wusuq creates multiple service acquisition opportunities through professional listings, legal consultations, documentation requests, and recurring paralegal requirements. The platform also establishes a scalable foundation for onboarding legal professionals, expanding service categories, and reaching customers across geographically distributed markets. With coverage spanning 518 cities and access to more than 4,500 lawyer profiles, Wusuq demonstrates our capabilities in marketplace development, professional network expansion, digital customer acquisition, service commercialization, and building technology platforms for traditionally offline industries.",
    stats: [
      { value: "518", label: "Cities covered" },
      { value: "4,500+", label: "Lawyer profiles" },
    ],
    images: [
      "/assets/projects/wusuq/1.webp",
      "/assets/projects/wusuq/2.webp",
      "/assets/projects/wusuq/3.webp",
    ],
    imageAlts: [
      "Wusuq home page: Paralegal Help Anywhere in Pakistan, with a phone number field to get started and one standard rate for every city",
      "Wusuq court documents section with a map of Pakistan: case files, records and FIR copies from any court or police station",
      "Wusuq customer dashboard: start a request for case files, hearing follow-ups and paralegal services, with wallet balance, active tickets and next hearing",
    ],
    studio: "Klarus AI",
    accent: "#7B2A8C",
    onAccent: "#ffffff",
  },
  {
    slug: "narrow-security-outsourced-sales",
    seoTitle: "Narrow Security: Outsourced Sales",
    metaDescription: "How we ran outsourced sales and business development for Narrow Security: prospecting, lead qualification and outreach in the US security industry.",
    name: "Narrow Security",
    title: "Narrow Security: Outsourced Sales & Business Development",
    client: "Narrow Security",
    tags: ["Sales Outsourcing", "Business Development"],
    category: "Sales Outsourcing & Business Development",
    description:
      "An outsourced sales and business development partnership that supported outbound prospecting, lead qualification and new opportunities for a US security services provider.",
    challengeSummary: "Strengthen outbound sales operations, identify qualified prospects, and generate new business opportunities in the competitive US security industry.",
    challenge:
      "Narrow Security operates in the highly competitive US security industry, providing services ranging from armed and unarmed security personnel to executive protection, fire watch, patrol operations, and advanced security technology. Reaching the right decision-makers across multiple industries requires consistent prospecting, targeted outreach, and a structured sales pipeline. The challenge was to strengthen the company's outbound sales capabilities, identify qualified business opportunities, and establish a repeatable approach to reaching potential customers across its service markets. Narrow Security needed a dedicated sales partner capable of managing prospect research, outbound engagement, lead qualification, and business development without the complexity of building an entirely new internal sales operation.",
    solution:
      "We partnered with Narrow Security as an outsourced sales and business development partner, supporting its outbound sales operations and commercial expansion efforts. Our approach focused on identifying relevant businesses, researching decision-makers, building targeted prospect lists, developing outreach strategies, and qualifying potential customers across commercial and industrial sectors. We aligned prospecting activities with Narrow Security's service offerings, including security personnel, patrol services, fire watch, executive protection, and specialized security solutions. Our sales development approach emphasized structured lead generation, consistent follow-ups, prospect qualification, and creating a repeatable pipeline of potential business opportunities. This engagement demonstrates our capabilities in outsourced sales, B2B prospecting, lead generation, sales pipeline development, appointment setting, and supporting US-based businesses with scalable business development operations.",
    images: [
      "/assets/projects/narrow-security/1.webp",
      "/assets/projects/narrow-security/2.webp",
      "/assets/projects/narrow-security/3.webp",
    ],
    imageAlts: [
      "Narrow Security website home page: Protect what matters most, nationwide security and firewatch services tailored to your needs, over an aerial view of a city",
      "Narrow Security website: nationwide security solutions, with the company's shield logo over a map of the United States",
      "Narrow Security website: certified fire life safety directors and their responsibilities, next to a photo of a fire alarm control panel",
    ],
    imageNote: "Narrow Security's own website, shown for context. Our work covered outbound sales and business development.",
    studio: "Klarus AI",
    accent: "#2B6CB8",
    onAccent: "#ffffff",
  },
  {
    slug: "zarrar-360-erp-security",
    seoTitle: "Zarrar 360: ERP & Security",
    metaDescription: "Zarrar 360 is an enterprise ERP and security management platform for Parwest Group that centralizes operations, resources and reporting across locations.",
    name: "Zarrar 360",
    title: "Zarrar 360: Enterprise ERP & Security Management Solution",
    client: "Parwest Group",
    tags: ["Enterprise Software", "Security Solutions"],
    category: "Enterprise Software & Security Solutions",
    description:
      "An enterprise ERP and security management platform that centralizes operations, resource management and reporting for a multi-location security organization.",
    challengeSummary: "Improve enterprise sales visibility, operational coordination, and business management through an integrated ERP and security ecosystem.",
    challenge:
      "Managing enterprise security operations requires coordination across personnel, locations, operational teams, resources, and compliance processes. For organizations operating across multiple locations, disconnected systems can create visibility gaps, administrative overhead, and difficulties maintaining consistent oversight. Parwest Group required a more structured approach to managing enterprise security operations while connecting essential business processes within a centralized environment. The challenge was to create a solution that could improve operational visibility, support management decisions, and provide a stronger foundation for enterprise-level service delivery and business growth.",
    solution:
      "We developed Zarrar 360, an enterprise ERP and security management solution designed to centralize business operations and strengthen organizational oversight. The platform brings enterprise resource planning and security-focused operational management into one connected digital environment. Its capabilities focus on resource management, operational monitoring, reporting, administrative control, and coordination between teams. From a commercial and sales enablement perspective, centralized operational information helps management better understand organizational capacity, monitor service delivery, and support more informed decisions when pursuing new business opportunities. A structured operational ecosystem also provides a stronger foundation for scaling enterprise services, managing customer requirements, and maintaining consistency across business operations. Zarrar 360 demonstrates our capabilities in enterprise software development, digital transformation, operational automation, business process integration, and technology solutions that support scalable enterprise growth.",
    images: [
      "/assets/projects/zarrar-360/1.webp",
      "/assets/projects/zarrar-360/2.webp",
      "/assets/projects/zarrar-360/3.webp",
    ],
    imageAlts: [
      "Zarrar 360 Export Guards screen: filters for Parwest ID, name, CNIC, status, supervisor, verification status, regional office and dates, with an Export to CSV button",
      "Zarrar 360 Deployments Rate screen: configure salary, overtime, extra hours and post allowance by region, client, branch, guard type and shift, with a table of saved rates",
      "Zarrar 360 Search Guard screen: advanced filters for region, ID, name, education, client, supervisor, verification and dates, with Excel export options",
    ],
    studio: "Klarus AI",
    accent: "#4B3FD0",
    onAccent: "#ffffff",
  },
  {
    slug: "petsmart-shopify-store-organic-marketing",
    seoTitle: "PetSmart: Shopify Store & Marketing",
    metaDescription: "A Shopify e-commerce storefront paired with an organic marketing strategy to attract customers without paid advertising. Project scope and approach.",
    name: "PetSmart",
    title: "PetSmart: Shopify E-commerce Store & Organic Marketing Growth",
    client: "PetSmart",
    tags: ["E-commerce", "Digital Marketing"],
    category: "E-commerce Development & Digital Marketing",
    description:
      "A conversion-focused Shopify storefront paired with an organic marketing strategy that attracts customers without paid advertising.",
    challengeSummary: "Build a conversion-focused Shopify storefront and establish an organic marketing strategy to generate customers without relying on paid advertising.",
    challenge:
      "PetSmart needed a stronger digital commerce presence capable of showcasing its products, attracting potential customers, and supporting online sales. Building an e-commerce business requires more than simply launching a website. The storefront needed to provide a seamless shopping experience, communicate product value, establish customer trust, and make product discovery straightforward. At the same time, the marketing strategy needed to generate visibility and customer acquisition without depending on paid advertising campaigns. The challenge was to combine e-commerce development with a sustainable organic marketing approach that could support long-term growth while keeping customer acquisition costs under control.",
    solution:
      "We developed a Shopify-based e-commerce storefront for PetSmart, focusing on user experience, product presentation, storefront structure, and conversion-oriented shopping journeys. The implementation included product catalog organization, collection pages, product descriptions, responsive storefront design, and an optimized customer browsing experience. Alongside the store development, we established an organic digital marketing strategy designed to increase brand visibility and attract potential customers without paid advertising. Our marketing activities focused on content creation, social media distribution, product-focused campaigns, promotional messaging, and consistent audience engagement. We connected the storefront experience with the marketing strategy to create a cohesive customer acquisition journey, from discovering products through organic content to exploring the Shopify store and progressing toward purchase. This project demonstrates our capabilities in Shopify development, e-commerce strategy, organic customer acquisition, content marketing, digital campaign management, and conversion-focused online retail solutions.",
    studio: "Klarus AI",
    accent: "#1D4ED8",
    onAccent: "#ffffff",
  },
  {
    slug: "puma-petroleums-regional-sales-engineering",
    seoTitle: "Puma Petroleums: Sales Engineering",
    metaDescription: "Regional sales engineering and client acquisition for Puma Petroleums across Punjab, with sales tracking aligned to the company's existing ERP.",
    name: "Puma Petroleums",
    title: "Puma Petroleums: Regional Sales Engineering & Client Acquisition",
    client: "Puma Petroleums",
    tags: ["Sales Engineering", "Business Development"],
    category: "Sales Engineering & Business Development",
    description:
      "A structured regional sales engineering and client acquisition process across Punjab, connected to the company's existing ERP so every prospect and follow-up stays visible.",
    challengeSummary: "Strengthen regional petroleum sales through structured client acquisition, sales engineering, and ERP-integrated sales management across Punjab.",
    challenge:
      "Puma Petroleums required a more coordinated approach to regional sales development and customer acquisition across Punjab. Operating in a competitive petroleum distribution market meant identifying potential commercial customers, understanding their fuel requirements, developing suitable sales proposals, and maintaining consistent engagement throughout the sales cycle. Another major challenge was ensuring that sales activities remained connected to existing enterprise resource planning systems. Without a structured end-to-end sales process, tracking prospects, monitoring follow-ups, coordinating internal teams, and maintaining visibility into regional sales performance could become difficult. The objective was to establish a more systematic sales engineering and business development operation that connected customer acquisition with existing operational infrastructure.",
    solution:
      "We worked closely with Puma Petroleums to strengthen its end-to-end regional sales process, combining sales engineering, client acquisition, commercial prospecting, and ERP-integrated sales tracking. Our approach covered the complete sales lifecycle, from identifying potential customers and understanding their petroleum requirements to preparing commercial proposals, coordinating sales engagements, managing follow-ups, and tracking sales progress. Rather than introducing a disconnected sales management system, we focused on aligning the sales workflow with Puma's existing ERP environment, providing greater visibility into prospect activity and commercial progress while maintaining continuity with existing business operations. Our regional business development efforts focused on identifying commercial fuel buyers, industrial customers, transportation businesses, and other potential petroleum clients across Punjab. The engagement demonstrates our capabilities in enterprise sales engineering, regional market development, B2B customer acquisition, ERP integration, and structured sales process management.",
    images: [
      "/assets/projects/puma-petroleums/1.webp",
      "/assets/projects/puma-petroleums/2.webp",
      "/assets/projects/puma-petroleums/3.webp",
    ],
    imageAlts: [
      "A Puma fuel station at dusk with a price sign, a green and red canopy and a convenience store under a purple sky",
      "Sales pipeline concept preview: prospects by stage from identified to won, prospects by Punjab city and by customer type. Sample data.",
      "Account view concept preview: a customer record synced with the ERP, a proposal tracker across Punjab cities and an activity timeline. Sample data.",
    ],
    imageNote: "The two dashboard images are concept previews with sample data, not client figures.",
    studio: "Klarus AI",
    accent: "#0B7A4B",
    onAccent: "#ffffff",
  },
];

export const SERVICES = Array.from(new Set(PROJECTS.flatMap((p) => p.tags)));

/** Splits a long block of text into short paragraphs of about two sentences each. */
export function paragraphs(text: string, per = 2): string[] {
  const s = text.split(/(?<=[.!?])\s+(?=[A-Z])/);
  const out: string[] = [];
  for (let i = 0; i < s.length; i += per) out.push(s.slice(i, i + per).join(" "));
  return out;
}
