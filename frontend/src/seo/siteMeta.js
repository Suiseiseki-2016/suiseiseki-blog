export const SITE_ORIGIN = 'https://www.aeoluswu.info'
export const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/og-cover.png`
export const SITE_NAME = 'Aeolus Wu · Engineering & Research'

export const PEKING_UNIVERSITY_ORG = {
  '@type': 'Organization',
  name: 'Peking University',
  alternateName: '北京大学',
  url: 'https://www.pku.edu.cn',
  sameAs: 'https://www.wikidata.org/wiki/Q16952',
}

export const PERSON_SCHEMA = {
  '@type': 'Person',
  '@id': `${SITE_ORIGIN}/#person`,
  name: 'Aeolus Wu',
  alternateName: ['吴迪', 'Di Wu'],
  url: SITE_ORIGIN,
  email: 'mailto:suiseiseki@stu.pku.edu.cn',
  jobTitle: 'AI Systems & Full-Stack Product Engineer',
  affiliation: PEKING_UNIVERSITY_ORG,
  sameAs: ['https://github.com/Suiseiseki-2016'],
  knowsAbout: [
    'Multimodal Streaming Pipelines',
    'Model Context Protocol (MCP) Servers',
    'Multi-Tenant AI Coding Sandboxes (Incus/ZFS/cgroup v2)',
    'LLM Protocol Proxies & Telemetry',
    'Vision-Language Model Security',
    'Systems Security',
  ],
}

export const SOFTWARE_APPLICATIONS = [
  {
    '@type': 'SoftwareApplication',
    '@id': `${SITE_ORIGIN}/work#pku-all-in-one`,
    name: 'PKU All in One — Peking University Blackboard LMS AI Learning Workbench & MCP Server',
    alternateName: [
      'Peking University AI Learning Workbench (pku-course-sync)',
      'Peking University Blackboard LMS MCP Server',
    ],
    description:
      'Open-source MIT BYOK AI Learning Workbench and 7-tool MCP Server for Peking University Blackboard LMS: zero-disk in-memory HLS/Range streaming via PyAV, Sobel + Viterbi DP slide alignment, chalkboard OCR, and verifiable two-stage lecture synthesis.',
    applicationCategory: 'EducationalApplication',
    operatingSystem: 'macOS, Windows, Linux',
    softwareRequirements: 'Tauri 2, FastAPI, Python 3.11+, BYOK OpenAI-compatible LLM/VLM/ASR',
    license: 'https://opensource.org/licenses/MIT',
    codeRepository: 'https://github.com/Suiseiseki-2016/PKU-All-in-One',
    url: `${SITE_ORIGIN}/showcase/lecture-note/`,
    about: PEKING_UNIVERSITY_ORG,
    author: { '@id': `${SITE_ORIGIN}/#person` },
  },
]

export const STATIC_ROUTE_META = {
  '/': {
    title: 'Aeolus Wu — AI Systems, Sandbox Infrastructure & Security Blog',
    description:
      'Engineering notes and systems architecture by Aeolus Wu (Peking University): streaming multimodal AI Learning Workbenches, production MCP Servers for Blackboard LMS, multi-tenant Incus/ZFS AI coding sandboxes, LLM streaming proxies, and VLM security.',
    ogTitle: 'Aeolus Wu — AI Systems, Sandbox Infrastructure & Security Blog',
    ogDescription:
      'Production AI systems engineering by Aeolus Wu: Peking University Blackboard LMS AI Learning Workbench & MCP Server, multi-tenant AI sandboxes, LLM telemetry, and VLM red teaming.',
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    canonical: `${SITE_ORIGIN}/`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        PERSON_SCHEMA,
        {
          '@type': 'WebSite',
          '@id': `${SITE_ORIGIN}/#website`,
          url: `${SITE_ORIGIN}/`,
          name: SITE_NAME,
          publisher: { '@id': `${SITE_ORIGIN}/#person` },
          inLanguage: ['en', 'zh-CN'],
        },
      ],
    },
  },
  '/work': {
    title: 'Selected Engineering Work — Aeolus Wu | AI Sandboxes, MCP Server & LLM Systems',
    description:
      'Bilingual engineering portfolio of Aeolus Wu: Peking University Blackboard LMS AI Learning Workbench & 7-tool MCP Server (PKU All in One), 36-container Incus/ZFS AI coding sandboxes, SSE protocol normalization & 50+ GiB telemetry, and VLM adversarial security.',
    ogTitle: 'Aeolus Wu — Selected AI Sandboxes, MCP Server & LLM Infrastructure Work',
    ogDescription:
      'Case studies: Zero-disk streaming workbench & MCP Server for Peking University Blackboard LMS, 36-container Incus/ZFS/cgroup v2 AI sandboxes, LLM SSE normalizers & telemetry, and VLM red teaming.',
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    canonical: `${SITE_ORIGIN}/work/`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        PERSON_SCHEMA,
        {
          '@type': 'CollectionPage',
          '@id': `${SITE_ORIGIN}/work/#webpage`,
          url: `${SITE_ORIGIN}/work/`,
          name: 'Selected Engineering Work — Aeolus Wu',
          description:
            'Production AI systems, Peking University Blackboard LMS AI Learning Workbench & MCP Server, multi-tenant AI coding sandboxes, LLM protocol telemetry, and security research.',
          about: PERSON_SCHEMA,
          mainEntity: SOFTWARE_APPLICATIONS.map((app) => ({ '@id': app['@id'] })),
        },
        ...SOFTWARE_APPLICATIONS,
      ],
    },
  },
  '/showcase/lecture-note': {
    title: 'Interactive Lecture Workbench Demo — Peking University AI Learning Workbench & MCP Server (PKU All in One)',
    description:
      'Zero-login static interactive showcase of the Peking University Blackboard LMS AI Learning Workbench & MCP Server (PKU All in One): synchronized timeline, Sobel + Viterbi DP slide alignment, chalkboard filter enhancement, KaTeX proof cards, and 7-tool MCP inspection using a sanitized Algorithm Design & Analysis lecture.',
    ogTitle: 'Static Interactive Demo — Peking University AI Learning Workbench & MCP Server',
    ogDescription:
      'Explore a sanitized Algorithm Design & Analysis lecture rendered by the Peking University Blackboard LMS AI Learning Workbench & MCP Server (PKU All in One): timeline sync, board enhancement, slide alignment, and MCP tool calls.',
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    canonical: `${SITE_ORIGIN}/showcase/lecture-note/`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        PERSON_SCHEMA,
        SOFTWARE_APPLICATIONS[0],
        {
          '@type': 'LearningResource',
          '@id': `${SITE_ORIGIN}/showcase/lecture-note/#demo`,
          name: 'Sanitized Algorithm Design & Analysis Lecture — Peking University AI Learning Workbench Interactive Preview',
          description:
            'Static, sanitized interactive lecture preview demonstrating timeline-aligned chalkboard enhancement, Sobel + Viterbi DP slide indexing, formal KaTeX proofs, and Model Context Protocol (MCP) Server inspection.',
          educationalLevel: 'Undergraduate Computer Science',
          teaches: 'Dynamic Programming, Viterbi Shortest Path, Master Theorem',
          isAccessibleForFree: true,
          url: `${SITE_ORIGIN}/showcase/lecture-note/`,
          about: PEKING_UNIVERSITY_ORG,
          author: { '@id': `${SITE_ORIGIN}/#person` },
        },
      ],
    },
  },
  '/resume': {
    title: 'Resume — Aeolus Wu (吴迪) | Peking University · AI Systems & Security',
    description:
      'Curriculum Vitae of Aeolus Wu (吴迪), Peking University: Distributed Multi-Agent Systems Engineer at Metabit, Basic Security Researcher at Tencent, Black Hat 2024 Arsenal author (LIBIHT), ICPC Gold & NOI Silver medalist.',
    ogTitle: 'Resume — Aeolus Wu (吴迪) | AI Systems & Security Engineer',
    ogDescription:
      'Education at Peking University, engineering experience at Metabit & Tencent Security, Black Hat 2024 Arsenal (LIBIHT), and competitive programming honors.',
    ogType: 'profile',
    ogImage: DEFAULT_OG_IMAGE,
    canonical: `${SITE_ORIGIN}/resume/`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        PERSON_SCHEMA,
        {
          '@type': 'ProfilePage',
          '@id': `${SITE_ORIGIN}/resume/#profile`,
          url: `${SITE_ORIGIN}/resume/`,
          name: 'Resume — Aeolus Wu (吴迪)',
          mainEntity: { '@id': `${SITE_ORIGIN}/#person` },
        },
      ],
    },
  },
}

function escapeHtmlAttr(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

export function serializeJsonLd(data) {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}

export function renderSeoHeadTags(meta) {
  const title = escapeHtmlAttr(meta.title)
  const desc = escapeHtmlAttr(meta.description)
  const ogTitle = escapeHtmlAttr(meta.ogTitle || meta.title)
  const ogDesc = escapeHtmlAttr(meta.ogDescription || meta.description)
  const ogType = escapeHtmlAttr(meta.ogType || 'website')
  const ogImage = escapeHtmlAttr(meta.ogImage || DEFAULT_OG_IMAGE)
  const canonical = escapeHtmlAttr(meta.canonical || `${SITE_ORIGIN}/`)
  const siteName = escapeHtmlAttr(SITE_NAME)

  const jsonLdScript = meta.jsonLd
    ? `\n    <script id="page-jsonld" type="application/ld+json">${serializeJsonLd(meta.jsonLd)}</script>`
    : ''

  return `<title>${title}</title>
    <meta name="description" content="${desc}" />
    <link rel="canonical" href="${canonical}" />
    <meta property="og:site_name" content="${siteName}" />
    <meta property="og:type" content="${ogType}" />
    <meta property="og:title" content="${ogTitle}" />
    <meta property="og:description" content="${ogDesc}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="${ogImage}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${ogTitle}" />
    <meta name="twitter:description" content="${ogDesc}" />
    <meta name="twitter:image" content="${ogImage}" />${jsonLdScript}`
}
