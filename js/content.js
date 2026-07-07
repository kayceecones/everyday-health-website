/* ============================================================================
   EVERYDAY HEALTH — SITE CONTENT CONFIG
   ============================================================================
   This is the ONLY file you should need to edit to change text, prices,
   provider bios, FAQ, or contact info on the site.

   Do not touch the layout/HTML files or main.js unless you want to change
   how the site LOOKS or BEHAVES — this file only controls WHAT IT SAYS.

   Rules for editing safely:
   - Keep the quotes ("...") around every piece of text.
   - Keep commas between items in a list.
   - If a line ends with a comma, don't delete the comma.
   - You can add or remove whole entries (e.g. add a 4th membership tier,
     or a 7th provider) by copying an existing block and editing it.
   ==========================================================================*/

const SITE_CONTENT = {

  /* --------------------------------------------------------------------
     1. BUSINESS INFO — shows up in the header, footer, and contact page
     -------------------------------------------------------------------- */
  business: {
    name: "Everyday Health",
    tagline: "Real primary care, without the insurance runaround.",
    city: "San Francisco, CA",
    phone: "(415) 555-0142",
    email: "hello@everydayhealth.example",
    addressLine1: "1420 Valencia Street, Suite 200",
    addressLine2: "San Francisco, CA 94110",
    hours: "Mon–Fri, 8:00 AM – 6:00 PM",
    instagram: "https://instagram.com/example",
    facebook: "https://facebook.com/example",
    linkedin: "https://linkedin.com/company/example",
  },

  /* --------------------------------------------------------------------
     2. NAVIGATION — the links shown in the header on every page
     -------------------------------------------------------------------- */
  nav: [
    { label: "Home", href: "index.html" },
    { label: "How It Works", href: "how-it-works.html" },
    { label: "Membership Plans", href: "membership.html" },
    { label: "Find a Provider", href: "providers.html" },
    { label: "About", href: "about.html" },
    { label: "Contact", href: "contact.html" },
  ],

  /* --------------------------------------------------------------------
     3. HOME PAGE — HERO SECTION
     -------------------------------------------------------------------- */
  hero: {
    eyebrow: "Direct Primary Care in San Francisco",
    headline: "Real doctors. Real appointments. One flat monthly price.",
    subheadline:
      "Everyday Health connects you with an independent primary care physician who actually has time for you — no insurance required, no surprise bills, no waiting three weeks for a 10-minute visit.",
    ctaPrimaryText: "See Membership Plans",
    ctaPrimaryHref: "membership.html",
    ctaSecondaryText: "How It Works",
    ctaSecondaryHref: "how-it-works.html",
    reassurance: "Built for the uninsured, underinsured, and anyone tired of overpaying for undercare.",
  },

  /* Small stat strip shown under the hero on the home page */
  stats: [
    { number: "$59+", label: "per month, no hidden fees" },
    { number: "24–48 hr", label: "typical response time from your doctor" },
    { number: "1", label: "shared care hub in the Mission District" },
  ],

  /* --------------------------------------------------------------------
     4. HOW IT WORKS — the hub-and-spoke model explained simply
     -------------------------------------------------------------------- */
  howItWorks: {
    intro:
      "Everyday Health runs on a simple idea: one shared home base (our \"hub\"), and a network of independent doctors (our \"providers\") who see patients there. You get the personal attention of a small private practice, backed by the resources of a real medical facility.",
    steps: [
      {
        number: "01",
        title: "Choose your plan",
        description:
          "Pick the membership tier that fits your health needs and budget. No insurance card, no network restrictions, no approval process — just sign up.",
      },
      {
        number: "02",
        title: "Get matched with a doctor",
        description:
          "We'll match you with an independent primary care physician based at our hub, or you can browse provider profiles and pick one yourself.",
      },
      {
        number: "03",
        title: "Visit our shared care hub",
        description:
          "All of our doctors see patients at our Mission District facility, which includes on-site labs, basic imaging, and clinical staff — so your doctor has real tools on hand, without the overhead of running their own office.",
      },
      {
        number: "04",
        title: "Get care whenever you need it",
        description:
          "Message your doctor, book a visit, or drop by for a same-week appointment. Your membership covers your relationship with your doctor — one flat price, no surprise invoice afterward.",
      },
    ],
    note:
      "Good to know: Everyday Health membership is not insurance. It covers your primary care relationship — for hospitalization, specialist care, or emergencies, we recommend pairing membership with a low-cost catastrophic health insurance plan. We're happy to talk through what that looks like.",
  },

  /* --------------------------------------------------------------------
     5. MEMBERSHIP TIERS — pricing cards + comparison table
     -------------------------------------------------------------------- */
  membership: {
    intro:
      "No insurance billing, no copays, no surprise invoices. Pick the level of access that fits how you use healthcare — upgrade, downgrade, or cancel any time.",
    billingNote: "Prices shown are per adult, billed monthly. Cancel anytime — no contracts.",
    tiers: [
      {
        name: "Essential",
        price: "$59",
        period: "/ month",
        description: "For generally healthy adults who want a real primary care relationship on standby.",
        features: [
          "1 annual wellness visit included",
          "2 additional office visits per year",
          "Unlimited secure messaging with your doctor",
          "Response within 24–48 hours",
          "Labs & basic imaging at member pricing",
        ],
        cta: "Start with Essential",
        highlighted: false,
      },
      {
        name: "Everyday",
        price: "$99",
        period: "/ month",
        description: "Our most popular plan — for people who want their doctor to be genuinely accessible.",
        features: [
          "Unlimited office visits",
          "Unlimited messaging & video visits",
          "Same-week appointments, most requests next-day",
          "Response within 24 hours",
          "Discounted labs, imaging & basic procedures",
          "Care coordination with specialists if needed",
        ],
        cta: "Choose Everyday",
        highlighted: true,
        badge: "Most Popular",
      },
      {
        name: "Everyday Plus",
        price: "$149",
        period: "/ month",
        description: "For chronic condition management or anyone who wants the highest level of direct access.",
        features: [
          "Everything in Everyday, plus:",
          "Same-day urgent visits",
          "Extended visit times (30–45 min)",
          "Direct text/cell access to your provider",
          "Priority scheduling at the care hub",
          "Deepest discounts on labs, imaging & procedures",
        ],
        cta: "Choose Everyday Plus",
        highlighted: false,
      },
    ],
    familyNote:
      "Adding family members? Each additional adult is +$39/month on any plan. Kids under 18 are included free on a parent's Everyday or Everyday Plus membership.",
    comparisonTable: {
      headers: ["", "Essential", "Everyday", "Everyday Plus"],
      rows: [
        ["Monthly price", "$59", "$99", "$149"],
        ["Office visits", "2 / year", "Unlimited", "Unlimited"],
        ["Messaging with your doctor", "Unlimited", "Unlimited", "Unlimited"],
        ["Video visits", "—", "Unlimited", "Unlimited"],
        ["Typical response time", "24–48 hrs", "Within 24 hrs", "Same day"],
        ["Appointment availability", "Same-week", "Same-week / next-day", "Same-day"],
        ["Visit length", "Standard", "Standard", "Extended (30–45 min)"],
        ["Labs & imaging pricing", "Member pricing", "Discounted", "Deepest discount"],
        ["Direct text/cell access", "—", "—", "Included"],
      ],
    },
  },

  /* --------------------------------------------------------------------
     6. PROVIDER DIRECTORY — independent physicians at the hub
     -------------------------------------------------------------------- */
  providers: {
    intro:
      "Every provider at Everyday Health is an independent, board-certified physician who chooses to practice out of our shared care hub. Browse their profiles below, or let us match you with one.",
    list: [
      {
        name: "Dr. Amara Whitfield, MD",
        initials: "AW",
        specialty: "Family Medicine",
        bio: "Dr. Whitfield has spent over a decade caring for patients of all ages, from newborns to grandparents. She's especially passionate about preventive care and building long-term relationships with the whole family.",
        accepting: true,
      },
      {
        name: "Dr. Marcus Cheng, MD",
        initials: "MC",
        specialty: "Internal Medicine",
        bio: "Dr. Cheng focuses on adult primary care, with a special interest in managing chronic conditions like diabetes, hypertension, and high cholesterol without rushing patients through the visit.",
        accepting: true,
      },
      {
        name: "Dr. Priya Nair, DO",
        initials: "PN",
        specialty: "Family Medicine",
        bio: "Dr. Nair takes an osteopathic, whole-person approach to care, blending traditional medicine with attention to lifestyle, sleep, and stress. She sees patients of all ages.",
        accepting: true,
      },
      {
        name: "Dr. Elena Ruiz, MD",
        initials: "ER",
        specialty: "Med-Peds (Internal Medicine & Pediatrics)",
        bio: "Board-certified in both internal medicine and pediatrics, Dr. Ruiz is a great fit for families who want one doctor for both parents and kids.",
        accepting: true,
      },
      {
        name: "Dr. Samuel Okafor, MD",
        initials: "SO",
        specialty: "Geriatric Medicine",
        bio: "Dr. Okafor specializes in care for older adults, with a focus on managing multiple conditions, medication reviews, and keeping patients independent longer.",
        accepting: false,
      },
      {
        name: "Dr. Julia Bennett, MD",
        initials: "JB",
        specialty: "Family Medicine",
        bio: "Dr. Bennett believes healthcare should feel unhurried. She keeps a smaller panel of patients so she can offer same-week visits and genuinely get to know each one.",
        accepting: true,
      },
    ],
  },

  /* --------------------------------------------------------------------
     7. FAQ SECTION
     -------------------------------------------------------------------- */
  faq: [
    {
      question: "Is Everyday Health insurance?",
      answer:
        "No. Everyday Health is a direct primary care membership, not an insurance product. Your monthly fee pays for direct access to your doctor — it does not cover hospitalization, specialist visits, surgery, or emergency care. We strongly recommend pairing your membership with a low-cost catastrophic or major medical insurance plan for those situations.",
    },
    {
      question: "Can I use my HSA or FSA to pay for membership?",
      answer:
        "In many cases, yes — DPC memberships are often HSA/FSA eligible, though rules vary. We provide an itemized receipt each month that you can submit to your plan administrator.",
    },
    {
      question: "What if I need to see a specialist or go to the hospital?",
      answer:
        "Your Everyday Health doctor can refer you to specialists and help coordinate that care, but specialist visits, imaging beyond what's offered at our hub, hospitalization, and emergency care are billed separately and are not covered by membership.",
    },
    {
      question: "What exactly is the 'hub' you keep mentioning?",
      answer:
        "Our care hub is a shared medical facility in San Francisco's Mission District. Instead of each doctor running their own office, they all see patients at our hub, which provides the exam rooms, on-site labs, basic imaging, and front-desk support. That's what lets independent doctors keep membership prices low while still offering real, in-person care.",
    },
    {
      question: "Can I cancel anytime?",
      answer:
        "Yes. There are no long-term contracts. You can upgrade, downgrade, or cancel your membership at any time, effective at the end of your current billing cycle.",
    },
    {
      question: "Do you accept Medicare or Medicaid?",
      answer:
        "Currently, Everyday Health operates on a cash-pay membership model and does not bill Medicare or Medicaid directly. If you're on Medicare, ask us about how DPC can still work alongside it.",
    },
    {
      question: "How do I choose the right plan?",
      answer:
        "If you're generally healthy and mostly want peace of mind, Essential is a great starting point. If you see a doctor a few times a year or want faster access, Everyday is our most popular option. If you're managing an ongoing condition or want the most direct access to your provider, Everyday Plus is built for you.",
    },
  ],

  /* --------------------------------------------------------------------
     8. ABOUT PAGE
     -------------------------------------------------------------------- */
  about: {
    heading: "Healthcare that puts the doctor-patient relationship first",
    body: [
      "Everyday Health was founded on a simple observation: independent physicians want to spend time with their patients, not paperwork — and patients want a doctor who actually knows them. Traditional insurance-driven medicine has made both of those things harder every year.",
      "Our hub-and-spoke model brings independent, board-certified physicians together under one roof in San Francisco's Mission District. Each doctor runs their own practice and sets their own patient panel, while Everyday Health provides the shared exam rooms, on-site labs, basic imaging, and front-desk support that make it possible to keep costs low without sacrificing quality.",
      "The result: patients get unhurried, direct access to a real doctor for one predictable monthly price — whether or not they have insurance.",
    ],
    missionTitle: "Our mission",
    mission:
      "To make high-quality, unhurried primary care accessible to every patient in San Francisco, regardless of insurance status — by giving independent physicians the shared infrastructure they need to practice medicine the way they trained to.",
    values: [
      {
        title: "Physician independence",
        description: "Our providers are independent contractors who make their own clinical decisions — never dictated by an insurance company or a corporate quota.",
      },
      {
        title: "Radical transparency",
        description: "One flat membership price. No surprise bills, no confusing statements, no upcoding.",
      },
      {
        title: "Access for everyone",
        description: "Built especially for the uninsured and underinsured, who deserve better than the emergency room as their primary care option.",
      },
    ],
  },

  /* --------------------------------------------------------------------
     9. CONTACT PAGE
     -------------------------------------------------------------------- */
  contact: {
    heading: "Let's find the right plan for you",
    subheading:
      "Have a question about membership, a specific provider, or whether Everyday Health is a good fit? Send us a message and we'll get back to you within one business day.",
    formInterestOptions: [
      "Not sure yet — help me decide",
      "Essential ($59/mo)",
      "Everyday ($99/mo)",
      "Everyday Plus ($149/mo)",
      "Questions about a specific provider",
    ],
    successMessage: "Thanks for reaching out! This is a demo form for now — no message was actually sent, but in a live version you'd hear back from our team within one business day.",
  },

  /* --------------------------------------------------------------------
     10. FOOTER
     -------------------------------------------------------------------- */
  footer: {
    disclaimer:
      "[Placeholder — replace with attorney-reviewed legal disclaimer] Everyday Health is a direct primary care membership program and is not health insurance. Membership fees are not insurance premiums, do not constitute an insurance product, and do not guarantee coverage for hospitalization, specialist care, prescription drugs, or emergency services. Physicians at Everyday Health are independent contractors and are solely responsible for the clinical care they provide.",
    copyright: "Everyday Health. All rights reserved.",
  },
};
