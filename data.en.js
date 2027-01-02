// English copy. The structure mirrors data.js (Korean): edit both when content changes.
// 영어 화면 문구입니다. data.js(한국어)와 구조가 같으니, 내용을 바꿀 때는 두 파일을 함께 고칩니다.
// Inline markup: **bold**, {accent colour}, \n (line break). An array of strings = one paragraph each.
window.PORTFOLIO_EN = {
  meta: {
    title: "(Brandon Cho) YONGYEOP CHO | Information Security Portfolio",
    slogan: "From Research to Results",
    description: "Finding weaknesses like an attacker, defending with standards and automation. Information security portfolio of (Brandon Cho) YONGYEOP CHO, STEALIEN.",
  },

  ui: {
    nav: ["About", "Work", "Strengths", "Values", "Contact"],
    langAria: "한국어로 보기 (Korean)",
    menu: "Menu",
    flip: "Flip the résumé card",
    close: "Close",
    prev: "Previous project",
    next: "Next project",
    zoomAria: "Enlarged document",
    career: "Experience",
    education: "Education",
    open: "open details",
    org: "Host",
    role: "Role",
    video: "Video",
    doc: "Evidence",
    zoom: "Click to enlarge",
    more: "View details",
  },

  hero: {
    headline: ["Find weaknesses like an attacker.", "{Defend with standards and automation.}"],
    intro: [
      "Since January 2027 I have led the **R&D Business Division at STEALIEN as [General Team Lead (Acting Division Head)]**.",
      "As Security Business Team Lead, I directed challenge authoring and server operations for **[an international CTF] joined by [10\u00a0ASEAN countries]**. As Principal Researcher, I was the [**working-level lead of two national R&D projects**.]",
      "A vulnerability I found myself was assigned **a CVE**, and I turned research into [**3\u00a0patent applications,**] [**6\u00a0software registrations**] [**and 2\u00a0prototypes**.]",
    ],
    stats: [
      { value: "2 yrs 2 mos", label: "Security business & research", desc: "Security Business Team Lead, then Principal Researcher, now General Team Lead (Acting Division Head)", period: "2024.11 – present" },
      { value: "7 projects", label: "Business and research projects", desc: "2 national R&D projects, 1 commissioned research, 2 CTF events, 2 undisclosed projects", period: "" },
    ],
    keywords: ["Vuln Analysis", "Compliance Checks", "Automation", "National R&D", "Project Leader"],
  },

  profile: {
    name: "(Brandon Cho) YONGYEOP CHO",
    initial: "Y",
    photo: "",
    facts: [
      ["Field", "Information Security · Security R&D"],
      ["Title", "General Team Lead (Acting Division Head)"],
      ["Career", "2 yrs 2 mos"],
    ],
    sub: "STEALIEN Inc. · General Team Lead (Acting Head), R&D Business Division",
    totalCareer: "STEALIEN, 2 yrs 2 mos",
    careers: [
      { period: "2027.01 –", org: "STEALIEN Inc.", pos: "General Team Lead (Acting Head), R&D Business Division", len: "", tag: "Division lead" },
      { period: "2026.01 – 2026.12", org: "STEALIEN Inc.", pos: "Principal Researcher, Research Project Team", len: "1 yr", tag: "R&D project lead" },
      { period: "2024.11 – 2025.12", org: "STEALIEN Inc.", pos: "Team Lead, Security Business Team", len: "1 yr 2 mos", tag: "Security business operations" },
    ],
    educations: [{ period: "Graduated 2024", org: "Macquarie University", pos: "Major in Cybersecurity", len: "", tag: "" }],
    certsLabel: "Credentials · Achievements",
    certs: [
      { date: "2026.11", name: "3 patent applications", issuer: "10-2026-0129745 · 10-2026-0135250 · 10-2026-0227410" },
      { date: "2026.09", name: "CVE-2026-100558", issuer: "OpenClaw vulnerability report" },
      { date: "2026", name: "CISC-W 2026 paper · first author", issuer: "Effect of surface cues on LLM vulnerability-warning triage, evaluated on Juliet" },
      { date: "2026", name: "CISC-W 2026 papers · 3 as co-author", issuer: "Proposal to supplement N²SF controls, and 2 others" },
      { date: "2024", name: "Security Academy, 4th cohort", issuer: "KISIA" },
      { date: "2023", name: "Microsoft SC-900", issuer: "Security, Compliance, and Identity Fundamentals" },
    ],
  },

  about: {
    title: "From Security Project Leader to Head of R&D",
    lead: "How I grew from running hacking competitions into vulnerability analysis and research on automating security standards.",
    steps: [
      {
        when: "2024.11 –\n2025.12",
        role: "Security Business Team Lead",
        len: "1 yr 2 mos",
        title: "Running the arena where attack meets defense",
        body: [
          "As Project Leader, I directed **challenge authoring, server operations and answer verification** for the qualifying and final rounds of the **3rd ASEAN Cyber Shield** international CTF.",
          "Delivering it and the **Yeongnam Region CTF** on the agreed schedule taught me the fundamentals of running security technology as a live service.",
        ],
      },
      {
        when: "2026.01",
        role: "Turning point",
        len: "",
        title: "From operations to building technology",
        body: "With the understanding of attack and defense gained from running competitions, I moved to the Research Project Team to **build and verify security technology myself**.",
      },
      {
        when: "2026.01 –\n2026.12",
        role: "Principal Researcher",
        len: "1 yr",
        title: "A year of turning security standards into technology",
        body: [
          "As working-level lead of two national R&D projects, **K-RMF compliance assessment automation** and **kill-switch technology**, I kept **100% schedule compliance** and filed **3 patent applications**.",
          "I found an open-source vulnerability that was assigned **CVE-2026-100558**, and presented a **first-author paper** on LLM-based vulnerability triage.",
          "I also put the organization's institutional footing in order by **re-establishing the corporate R&D center** and writing its operating rules.",
        ],
      },
      {
        when: "2027.01 –",
        role: "General Team Lead (Acting Division Head)",
        len: "",
        title: "Now, and next",
        body: [
          "Since January 2027 I have led the R&D Business Division as **General Team Lead (Acting Division Head)**.",
          "As a practitioner who works on both finding vulnerabilities and turning standards into checks, I want to **prove security levels with results**.",
        ],
      },
    ],
    closing: [
      "Running competitions taught me **how attack techniques actually work in real environments**.\nResearch taught me **how to turn security standards into checks and automate them**.",
      "Having worked on both finding weaknesses and upholding standards, I want to help build **an organization that manages security on evidence, not intuition**.",
    ],
  },

  work: {
    title: "Key Work & Projects",
    lead: "Six areas of work. Click a book cover to open the details.",
    items: [
      {
        category: "Compliance",
        title: "K-RMF Compliance\nAssessment Automation",
        coverTitle: "K-RMF\nCompliance\nAutomation",
        sub: "IITP · Project lead",
        summary: "A tool that **automates compliance assessment** for defense security standards",
        detail: {
          lead: [
            "I was the working-level lead of a national R&D project building a tool that **automates compliance assessment** for K-\u2060RMF, Korea's defense cybersecurity risk management framework.",
            "The work turns security controls into checks a system can verify. In year 3 (2026) we **met all 7 performance targets**.",
          ],
          period: "2026.01 – ongoing",
          role: "Working-level lead",
          tasks: ["Deliverables and schedule management", "Prototypes and security benchmarks", "Patents and software registrations", "Publicizing research results"],
          sections: [
            {
              h: "Project overview",
              items: [
                "**Project:** Development of an automated compliance assessment tool for the defense cybersecurity Risk Management Framework (K-RMF)",
                "**Funding agency:** Institute of Information & Communications Technology Planning & Evaluation (IITP)",
                "Research on efficiently comparing and verifying how cybersecurity standards from different countries and institutions map to one another",
              ],
            },
            {
              h: "Technical work",
              items: [
                "Built a tool that **automatically checks and assesses compliance** with K-RMF controls, delivered as **2 prototypes**",
                "Produced **2 security benchmarks** for server operating systems including **Rocky Linux and RHEL**",
                "Developed **semantic equivalence verification** to tell whether controls from different security standards express the same requirement",
                "Developed a technique to verify **the consistency of check content and the validity of check results**",
                "The same flow, turning controls into checks and verifying the results, applies to internal checks for corporate security certifications such as **ISMS-P and ISO 27001**",
              ],
            },
            {
              h: "Quantitative results",
              note: "**All 7 performance targets** for year 3 (2026) were met, with **100%** schedule compliance across all tasks.",
              kpis: [
                { label: "Domestic patent applications", value: "2", target: "Target of 2 met" },
                { label: "Domestic patents registered", value: "1", target: "Target of 1 met" },
                { label: "Commercialization", value: "₩100M", target: "Target of ₩100M met" },
                { label: "Publicity", value: "4", target: "Target of 4 met" },
                { label: "Prototypes", value: "2", target: "Target of 2 met" },
                { label: "Software registrations", value: "2", target: "Target of 2 met" },
                { label: "Technical documents", value: "2", target: "Target of 2 met" },
                { label: "Schedule compliance", value: "100%", target: "Across all tasks" },
              ],
            },
            {
              h: "Qualitative results",
              items: [
                "Secured rights by **filing 2 patent applications** on core techniques: semantic equivalence verification between controls (2026.07), and verification of check-content consistency and check-result validity (2026.11)",
                "Organized the output into **2 software registrations and 2 technical documents**, building research results into intellectual property",
                "Shared the research externally through **4 publicity activities**",
                "As working-level lead, managed deliverables and the schedule to **finish the year-3 goals without delay**",
              ],
              // First page of each filing notice. Receipt no., applicant, agent and other inventors are masked.
              docs: [
                {
                  label: "Evidence · Filed 2026.07.22",
                  title: "Patent application number notice",
                  note: "Method and system for verifying semantic equivalence between heterogeneous cybersecurity controls · 10-\u20602026-\u20600135250",
                  cap: "Patent application number notice · 10-2026-0135250",
                  src: "assets/patent-application-notice.jpg",
                  thumb: "assets/patent-application-notice-thumb.jpg",
                },
                {
                  label: "Evidence · Filed 2026.11.13",
                  title: "Patent application number notice",
                  note: "Apparatus and method for verifying the consistency of security check content and the validity of check results · 10-\u20602026-\u20600227410",
                  cap: "Patent application number notice · 10-2026-0227410",
                  src: "assets/patent-application-notice-2.jpg",
                  thumb: "assets/patent-application-notice-2-thumb.jpg",
                },
              ],
              links: [{ label: "Patent filing news", url: LINK.patent }],
            },
          ],
        },
      },
      {
        category: "Vulnerability",
        title: "Vulnerability Report\n& Research Papers",
        coverTitle: "CVE Report\n& Research\nPapers",
        sub: "CVE-2026-100558 · CISC-W 2026",
        summary: "**A CVE** from an open-source flaw, and 4 papers presented",
        detail: {
          lead: [
            "I found and reported a security vulnerability in **OpenClaw**, a global AI agent platform, and it was assigned **a CVE**.",
            "At the CISC-W 2026 winter conference, I presented **1 paper as first author and 3 as co-author**.",
          ],
          period: "2026",
          role: "Vulnerability analysis · Papers",
          tasks: ["Analyzing and reporting open-source vulnerabilities", "Root-cause analysis, verification and patch analysis", "Writing technical blog analyses", "Presenting conference papers"],
          sections: [
            {
              h: "OpenClaw vulnerability (CVE-2026-100558)",
              items: [
                "Found and reported a flaw in OpenClaw Gateway that lets an attacker **occupy server sockets without authentication and cause a service outage**",
                "Rated **7.5 (High)** under CVSS 3.1 and fixed in the official patch (2026.8.1)",
                "Carried out the whole process, **root-cause analysis → verification → report → patch analysis**, and published it on the STEALIEN UFO tech blog",
              ],
              links: [
                { label: "Press release", url: LINK.press },
                { label: "Tech blog", url: LINK.techblog },
                { label: "Security advisory", url: LINK.advisory },
                { label: "Naver Blog", url: LINK.cveNaver },
                { label: "Instagram", url: LINK.cveInsta },
                { label: "Facebook", url: LINK.cveFacebook },
                { label: "LinkedIn", url: LINK.cveLinkedin },
                { label: "X", url: LINK.cveX },
              ],
            },
            {
              h: "Academic papers",
              items: [
                "**4 papers** at the CISC-W 2026 winter conference (1 as first author · 3 as co-author; titles translated from Korean)",
                "**[First author]** Effect of surface cues on LLM vulnerability-warning triage, evaluated on Juliet",
                "**[Co-author]** A proposal to supplement N²SF controls, based on an alignment analysis of overseas cybersecurity control frameworks",
                "**[Co-author]** Bypassing LLM safety alignment with Korean orthographic variations: separate measurement of comprehension and compliance, and the effective bypass rate",
                "**[Co-author]** Delegation boundaries of the kernel BPF struct_ops extension: a threat model for distributed verification responsibility",
              ],
              links: [{ label: "Conference news", url: LINK.conference }],
              images: [],
            },
            {
              h: "Outreach",
              items: [
                "**KODAS 2026:** introduced AI and defense security technology to overseas buyers",
                "**Korea–Indonesia roundtable on AI-based security research:** discussed research cooperation with Indonesian security experts",
              ],
              links: [
                { label: "KODAS news", url: LINK.kodas },
                { label: "Roundtable news", url: LINK.indonesia },
              ],
            },
          ],
        },
      },
      {
        category: "Data Security",
        title: "Kill-Switch\nTechnology",
        sub: "IITP · Project lead",
        summary: "**Complete erasure of critical data** when an unmanned vehicle loses control",
        detail: {
          lead: [
            "I was the working-level lead of a national R&D project developing kill-switch technology that **completely erases critical data** inside an unmanned vehicle when control over it is lost.",
            "I **filed a patent application** on handling wireless network terminals and management frames, and kept **100% schedule compliance** across all tasks.",
          ],
          period: "2026.01 – ongoing",
          role: "Working-level lead",
          tasks: ["Deliverables and schedule management", "Writing and maintaining research notes", "Patents and software registrations", "Writing technical documents"],
          sections: [
            {
              h: "Project overview",
              items: [
                "**Project:** Development of kill-switch technology for the complete erasure of critical information when control of an unmanned vehicle is lost",
                "**Funding agency:** Institute of Information & Communications Technology Planning & Evaluation (IITP)",
              ],
            },
            {
              h: "Technical work",
              items: [
                "Kill-switch technology that **completely erases stored critical data** when an unmanned vehicle loses control",
                "A method for processing **wireless network terminal and management frame information**, filed as a patent application (10-2026-0129745)",
                "Results registered as **4 software works** and organized into a technical document",
              ],
            },
            {
              h: "2026 results",
              items: ["**100%** schedule compliance across all tasks", "**1** patent application, **4** software registrations", "**1** technical document, plus research notes"],
            },
          ],
        },
      },
      {
        category: "CTF Ops",
        title: "International CTF\nOperations",
        coverTitle: "Global CTF\nOperations",
        sub: "Project Leader · KISA · KOSPO",
        summary: "Technical operations for a CTF with **160 participants from 10 countries**",
        detail: {
          lead: [
            "As Security Business Team Lead and **Project Leader**, I led the 3rd ASEAN Cyber Shield (ACS) international CTF and the Yeongnam Region CTF **from preparation through operation**.",
            "For ACS, I managed the full run of the event, including **challenge authoring, server operations and answer verification** for the qualifying and final rounds.",
          ],
          period: "2025.01 – 2025.12",
          role: "Project Leader · Team Lead",
          tasks: ["Overall project and schedule management", "Managing challenge authoring, servers and answer verification", "Coordinating with the host organizations", "Managing the events end to end"],
          sections: [
            {
              h: "Projects delivered",
              projects: [
                {
                  name: "3rd ASEAN Cyber Shield (ACS)",
                  kind: "International CTF",
                  org: "Korea Internet & Security Agency (KISA)",
                  role: "Project Leader",
                  scope: "**Overall management** of an international contest with **160 participants from 10 ASEAN countries**, covering challenge authoring, server operations and answer verification for the qualifying and final rounds",
                  video: {
                    label: "ACS contest video",
                    title: "2025 ASEAN Cyber Shield Hacking Contest",
                    note: "ACS official channel · YouTube",
                    url: "https://www.youtube.com/watch?v=nSDQFRcRYNU",
                  },
                },
                {
                  name: "Yeongnam Region CTF",
                  org: "Korea Southern Power (KOSPO)",
                  role: "Project Leader",
                  scope: "**Overall project management**, from preparation and operation to host coordination and scheduling",
                },
              ],
              items: ["Plus 2 undisclosed projects"],
            },
            {
              h: "External cooperation",
              items: ["Took part in the **KISA CAMP** (Cybersecurity Alliance for Mutual Progress) Business Meeting & Networking"],
              links: [{ label: "STEALIEN news (2025.07)", url: LINK.kisaCamp }],
            },
          ],
        },
      },
      {
        category: "Planning",
        title: "New Project\nPlanning & Awards",
        coverTitle: "New Project\nPlanning\n& Awards",
        sub: "6 planned · 2 selected",
        summary: "**6 new security projects planned, 2 selected**",
        detail: {
          lead: [
            "I planned **6 new research projects** across AI-based security, defense and quantum.",
            "I handled everything from finding opportunities to writing and submitting proposals. **Two were selected**, including **commissioned research from KAIST** that is now under way.",
          ],
          period: "2026.01 – 2026.12",
          role: "Project planning · Proposals",
          tasks: ["Identifying and planning new projects", "Writing and submitting proposals", "Launching and carrying out awarded work"],
          sections: [
            {
              h: "Selected · 2",
              projects: [
                {
                  name: "Development and enhancement of a synthetic data generation tool dedicated to cyberattacks",
                  kind: "Commissioned research",
                  orgLabel: "Agency",
                  org: "Korea Advanced Institute of Science and Technology (KAIST)",
                  roleLabel: "Result",
                  role: "Awarded · Ongoing",
                  scope: "Participating as a researcher since 2026.08",
                },
                {
                  name: "Advanced GPU utilization support program",
                  orgLabel: "Agency",
                  org: "National IT Industry Promotion Agency (NIPA)",
                  roleLabel: "Result",
                  role: "Selected",
                  scope: "Participation withdrawn after selection for company reasons",
                },
              ],
            },
            {
              h: "Joining later · 1",
              projects: [
                {
                  name: "AI in Glass",
                  orgLabel: "Agency",
                  org: "Electronics and Telecommunications Research Institute (ETRI)",
                  roleLabel: "Result",
                  role: "Moved to 2028",
                  scope: "Security-track participation rescheduled because the preceding research comes first",
                },
              ],
            },
            {
              h: "Planned & proposed · 3",
              projects: [
                {
                  name: "AI-based K-\u2060RMF automation: a cyber threat detection and countermeasure recommendation agent",
                  orgLabel: "Agency",
                  org: "Institute of Information & Communications Technology Planning & Evaluation (IITP)",
                },
                {
                  name: "Intrusion-tolerance technology for responding to network attacks",
                  orgLabel: "Agency",
                  org: "Agency for Defense Development (ADD)",
                },
                {
                  name: "Optimizing security vulnerability detection and response with quantum algorithms",
                  kind: "Quantum advantage",
                  orgLabel: "Agency",
                  org: "Ministry of Science and ICT (MSIT)",
                  facts: [["Partners", "Korea University · Norma · STEALIEN consortium"]],
                },
              ],
            },
          ],
        },
      },
      {
        category: "Policy",
        title: "Research Business Registration ·\nCorporate R&D Center",
        coverTitle: "Research\nBusiness &\nR&D Center",
        sub: "Rules · R&D eligibility",
        summary: "**Two R&D credentials secured**, operating rules written",
        detail: {
          lead: [
            "To use government R&D programs and tax and staffing incentives, a research organization must first hold **the credentials the law requires**.",
            "I handled **the whole process**, from reviewing requirements to preparing documents and filing. Both **the specialized research business registration and the corporate R&D center recognition** were completed in September 2026, and I wrote the operating rules that set the standard for running the center.",
          ],
          period: "2026",
          role: "Research administration",
          tasks: ["Reviewing legal requirements and planning", "Preparing and filing applications", "Dealing with the competent authorities", "Writing the R&D center operating rules"],
          sections: [
            {
              h: "Credentials secured",
              // Evidence images are copies with company name, representative, address, numbers masked. Originals are not uploaded.
              projects: [
                {
                  name: "Specialized Research Business registration",
                  kind: "Contract research · Engineering R&D",
                  orgLabel: "Issued by",
                  org: "Ministry of Science and ICT",
                  roleLabel: "Result",
                  role: "Registered",
                  scope: "Certificate issued 2026.09.02",
                  facts: [
                    ["Validity", "Until 2029.09.01 (3 years)"],
                    ["Basis", "Research Industry Promotion Act, Article 6(1)"],
                  ],
                  doc: {
                    title: "Specialized Research Business certificate",
                    note: "Identifying details masked · Click to enlarge",
                    src: "assets/cert-research-business.jpg?v=2",
                    thumb: "assets/cert-research-business-thumb.jpg?v=2",
                  },
                },
                {
                  name: "Corporate R&D center re-established",
                  kind: "Certificate of recognition",
                  orgLabel: "Issued by",
                  org: "Korea Industrial Technology Association (KOITA)",
                  roleLabel: "Result",
                  role: "Recognized",
                  scope: "Applied 2026.08.11 → recognized 2026.09.21",
                  facts: [["Basis", "Act on Support for Research and Development of Corporate R&D Centers, Article 7(1)"]],
                  doc: {
                    title: "Corporate R&D center certificate",
                    note: "Identifying details masked · Click to enlarge",
                    src: "assets/cert-rnd-lab.jpg?v=2",
                    thumb: "assets/cert-rnd-lab-thumb.jpg?v=2",
                  },
                },
              ],
            },
            {
              h: "Business impact",
              items: [
                "Met the requirements for the **R&D and workforce development tax credit**",
                "Secured **eligibility to apply for national R&D projects**",
                "Secured a basis for **hiring Technical Research Personnel**",
                "Became eligible for **support as a specialized research business** under the Research Industry Promotion Act",
                "**Wrote the operating rules**, putting the center's standards in writing",
              ],
            },
          ],
        },
      },
    ],
  },

  // Education & course projects: a smaller block under the bookshelf (same shape as data.js).
  edu: {
    title: "Education & Course Projects",
    lead: "The technical foundation I built through my degree and training, before joining STEALIEN.",
    groups: [
      {
        org: "Macquarie University",
        meta: "Cybersecurity · Graduated 2024",
        rows: [
          {
            label: "Industry-partnered project",
            title: "Vulnerability Assessment & Penetration Test for an Australian Company",
            body: "Assessed an Australian company's actual platform, confirmed **account enumeration, an email verification bypass and exposure of member data**, and submitted the recommendations and ISO 27001 review as a **technical report**.",
            note: "Team of 5 · Vulnerability analysis and technical report",
            detail: {
              category: "Industry-partnered project",
              title: "Penetration Test for\nan Australian Company",
              lead: [
                "While studying at Macquarie University, I worked with an Australian company to **assess the security of its actual membership platform** and recommend improvements.",
                "The work combined a technical assessment (penetration testing) with a governance review (ISO 27001), and the results were submitted as a **technical report**.",
              ],
              role: "Vulnerability analysis · Technical report",
              period: "Team of 5",
              tasks: ["Vulnerability analysis of authentication and member features", "Mapping findings to CWE and OWASP references", "ISO 27001 control review", "Technical report writing"],
              sections: [
                {
                  h: "Engagement overview",
                  items: [
                    "**Target:** a membership platform operated by an Australian company (name withheld)",
                    "**Objective:** evaluate the platform's security posture and identify remediation actions",
                    "**Scope:** vulnerability analysis and penetration testing, plus a security policy review",
                    "**References:** OWASP Testing Guide, CWE, ISO/IEC 27001",
                    "**Deliverable:** a technical report covering findings, recommendations and the control checklist",
                  ],
                },
                {
                  h: "Key findings",
                  items: [
                    "**Account enumeration:** login failure responses differed depending on whether an account was registered, letting an attacker **collect a list of valid accounts**. Classified under CWE-204 (Observable Response Discrepancy) and OWASP OTG-IDENT-004.",
                    "**Email verification bypass:** a user could enter the platform without validating the emailed verification code.",
                    "**Exposure of member data:** after the bypass, member search **returned other members' phone numbers and email addresses**, which we reported as a personal data exposure risk.",
                  ],
                  // label: text under the thumbnail · cap: text under the enlarged image
                  shots: [
                    { ...SHOT.login, label: "Login error messages", cap: "Account enumeration · the login error differs depending on whether the account exists (account details masked)" },
                    { ...SHOT.verify, label: "Email verification step", cap: "Email verification code prompt · the step where the bypass was confirmed" },
                  ],
                },
                {
                  h: "Recommendations",
                  items: [
                    "**Stronger authentication:** adopt two-factor authentication (2FA)",
                    "**Testing regime:** designate a security owner to run periodic penetration tests, with clear responsibility for analysing results and taking corrective action",
                    "**Preventing recurrence:** a feedback loop that carries findings back into development and testing",
                    "**Awareness:** security training for staff and users",
                  ],
                },
                {
                  h: "Governance review (ISO 27001)",
                  items: ["Reviewed the company's security policy register, mapped the policies against an **ISO 27001 control checklist**, and included the checklist in the report."],
                  shots: [{ ...SHOT.iso, label: "ISO 27001 checklist", cap: "ISO 27001 control checklist from the report (company name masked)" }],
                },
              ],
              foot: "The company's name, logo and account details are masked to protect the client.",
            },
          },
        ],
      },
      {
        org: "KISIA Security Academy, 4th cohort",
        meta: "2024",
        rows: [
          {
            label: "Coursework",
            tags: [
              "Critical information infrastructure vulnerability checks (technical and administrative)",
              "Manual OS and DBMS assessment",
              "Security monitoring",
              "Incident response",
              "Malware analysis",
              "Web and network security with penetration testing",
              "AWS cloud",
              "Information security law and policy",
            ],
          },
          {
            label: "Team project",
            title: "Intrusion detection lab and rule tuning (pfSense · Snort · Splunk)",
            body: "Built a detection stack linking a firewall, intrusion detection and log analysis. **Confirmed that detection could be evaded** by inserting whitespace, URL encoding or comments, then **rewrote the rules so all three were detected**.",
            note: "Team of 6 · Lab setup and Snort rules",
            detail: {
              category: "KISIA Security Academy · Team project",
              title: "Intrusion Detection\n& Rule Tuning",
              lead: [
                "We built a detection stack linking a **firewall (pfSense), intrusion detection (Snort) and log analysis (Splunk)**, then tested it with simulated attacks.",
                "When small changes to an attack string **slipped past detection (false negatives)**, we rewrote the rules and tested again.",
              ],
              role: "Detection lab setup · Snort rules",
              period: "Team of 6",
              tasks: ["Building the detection environment (pfSense · Snort · Splunk)", "Writing Snort detection rules", "Analysing missed detections and improving the rules"],
              sections: [
                {
                  h: "Project overview",
                  items: [
                    "**Objective:** verify that attacks are detected and blocked, and that log monitoring works as intended",
                    "**Stack:** pfSense firewall, Snort intrusion detection, Splunk log analysis",
                    "**Method:** launch web attacks (SQL injection, XSS) from the attacker segment and check whether they are detected",
                  ],
                },
                {
                  h: "Detection environment",
                  items: [
                    "**Segmentation:** a pfSense firewall separating the WAN, LAN, attacker, Splunk and victim segments, with connectivity checked between them",
                    "**Attack and target hosts:** attacker (Kali Linux) and victim server (Metasploitable, DVWA)",
                    "**Log pipeline:** Snort alerts forwarded over syslog to Splunk for monitoring in one place",
                  ],
                  shots: [
                    { ...SHOT.idsNet, label: "Firewall segments", cap: "pfSense firewall console · separate WAN, LAN, attacker, Splunk and victim segments" },
                    { ...SHOT.idsLab, label: "Lab environment", cap: "Lab environment · firewall (pfSense), attacker (Kali), victim server and Splunk" },
                  ],
                },
                {
                  h: "Detection tests and gaps",
                  items: [
                    "Basic SQL injection and XSS attacks were **detected by the Snort rules** and logged in Splunk",
                    "**Modified attack strings went undetected** when whitespace was inserted or the payload was URL-encoded",
                  ],
                },
                {
                  h: "Rule tuning and retest",
                  items: [
                    "Rewrote the rules with **regular expressions (PCRE)** to handle whitespace, letter-case and URL-encoded variants",
                    "Strengthened the SQL injection, blind SQL injection and XSS rules",
                    "Repeated the whitespace, URL-encoding and comment-insertion attacks and **confirmed all three were detected**",
                    "Documented the limits of pattern-based detection and ways to improve it",
                  ],
                  shots: [{ ...SHOT.idsDetect, label: "Detection result", cap: "Snort flags an XSS attempt and the same alert reaches Splunk" }],
                },
              ],
            },
          },
          {
            label: "Labs",
            body: "**Manual server assessment and reporting** against Korea's critical information infrastructure guide, web penetration testing (XSS, CSRF, SQL injection, web shell upload), DNS log analysis",
            detail: {
              category: "KISIA Security Academy, 4th cohort",
              title: "Assessment, Pentest\n& Log Analysis Labs",
              lead: [
                "Hands-on labs completed during the KISIA Security Academy (4th cohort), a training programme for information security professionals.",
                "I carried out **standards-based server assessment with a written report**, web penetration testing and log analysis.",
              ],
              role: "Server assessment · Web pentest · Log analysis",
              period: "2024",
              sections: [
                {
                  h: "Manual server vulnerability assessment",
                  items: [
                    "**Standard:** Unix server items of Korea's critical information infrastructure guide",
                    "**Method:** ran the check commands directly to confirm each setting, then judged whether every item met the standard",
                    "**Deliverable:** an **assessment report** recording each item's status and the basis for its verdict",
                  ],
                  shots: [{ ...SHOT.labServer, label: "Server assessment report", cap: "Excerpt from the manual server assessment report (items U-58 and U-59)" }],
                },
                {
                  h: "Web application penetration testing",
                  items: [
                    "Performed XSS, CSRF, SQL injection, blind SQL injection and web shell upload in a lab environment",
                    "Analysed how each vulnerability works and how it plays out as an attack scenario",
                  ],
                },
                {
                  h: "DNS log analysis and visualisation",
                  items: [
                    "Extracted path data from DNS logs (awk, sort, sed) to identify **the country each IP finally reached**",
                    "**Visualised the paths as a directed graph** with Graphviz, removing duplicate paths for clarity",
                  ],
                  shots: [{ ...SHOT.labDns, label: "DNS log analysis", cap: "DNS log analysis lab · path data from the logs drawn as a graph" }],
                },
              ],
            },
          },
        ],
      },
    ],
  },

  fit: {
    title: "Security skills, proven through technology",
    lead: "Built in practice: finding vulnerabilities, turning standards into checks, and seeing work through to the end.",
    items: [
      {
        title: "Vulnerability analysis that carries through to the fix",
        body: "I found and reported an open-source flaw that lets **an unauthenticated attacker take a service down**, which led to **a CVE (CVSS 7.5)** and an official patch.",
        projects: [2],
      },
      {
        title: "Compliance: turning security standards into checks",
        body: "I built a **K-RMF compliance assessment automation tool** and **Rocky Linux and RHEL security benchmarks**, and filed **2 patent applications** on verifying mappings between standards.",
        projects: [1],
      },
      {
        title: "A hands-on technical base in systems and networks",
        body: "I directed **challenge authoring and server operations** for a CTF with **160 participants from 10 countries**, and filed **1 patent application** in wireless networking.",
        projects: [4, 3],
      },
      {
        title: "Writing rules and earning official recognition",
        body: "I reviewed the legal requirements and completed **the specialized research business registration and corporate R&D center recognition**, then **wrote the operating rules** that put the organization's standards in writing.",
        projects: [6],
      },
      {
        title: "Delivery: keeping schedules and deliverables as promised",
        body: "I kept **100% schedule compliance** across two national R&D projects, and **planned 6 new projects, 2 of which were selected**.",
        projects: [1, 3, 5],
      },
    ],
  },

  values: {
    quote: "Good security {starts with facts you have verified and is completed by standards that hold}.",
    body: [
      "I reproduce vulnerabilities, turn standards into checks, and leave results in writing. **I don't call something safe until I have verified it.**",
      "Alongside the skill of finding weaknesses, I have cared just as much about **the procedures that keep defenses in place**.",
    ],
    items: [
      { icon: "shield", title: "Verify first-hand", body: "I reach a conclusion only after reproducing the vulnerability and confirming the patch." },
      { icon: "doc", title: "Judge by evidence", body: "I decide based on controls and check criteria, not on gut feeling." },
      { icon: "layers", title: "Automate checks", body: "I move repetitive manual checks into tools so that nothing gets missed." },
      { icon: "compass", title: "Keep commitments", body: "I keep agreed schedules and deliverables to the end and finish what I take on." },
      { icon: "share", title: "Share in writing", body: "I record analysis and results in technical documents, blog posts and papers." },
    ],
  },

  contact: {
    lead: "{Finding vulnerabilities} and {enforcing standards}.\nA security practitioner who does both.",
    sub: "I pair attacker-minded vulnerability research with automated standards checks to protect information assets on solid evidence.",
    email: CONTACT.email,
    phone: CONTACT.phone,
    linkedin: CONTACT.linkedin,
    links: [],
  },
};
