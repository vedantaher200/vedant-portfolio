import { EDUCATION } from '../data/education';
import { EXPERIENCES } from '../data/experience';
import { PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { SKILL_CATEGORIES, SKILLS } from '../data/skills';

export interface AssistantReply {
  answer: string;
  sourceMode: 'local-verified' | 'api-backend';
  relatedSection?: string;
}

export const SUGGESTED_QUESTIONS: string[] = [
  'Who is Vedant Aher?',
  'What are his AI projects?',
  'What is his role at AVRMitra?',
  'What is his Shortfundly career status?',
  'What technologies does he use?',
];

function buildLocalReply(rawQuery: string): AssistantReply {
  const q = rawQuery.toLowerCase().trim();

  if (
    q.includes('shortfundly') ||
    q.includes('offer') ||
    q.includes('package') ||
    q.includes('lpa') ||
    q.includes('chennai')
  ) {
    return {
      answer:
        'Vedant Ramdas Aher has been selected for the AI Engineer role at Shortfundly (Chennai, Tamil Nadu) with a package of ₹4.5 LPA. This is strictly a Selection / Offer Received status — joining has not yet been completed.',
      sourceMode: 'local-verified',
      relatedSection: '#career',
    };
  }

  if (
    q.includes('avrmitra') ||
    q.includes('ajetas') ||
    q.includes('cfo') ||
    q.includes('ceo') ||
    q.includes('startup') ||
    q.includes('vaibhav') ||
    q.includes('leadership')
  ) {
    const org = PROFILE.avrmitraOrg;
    return {
      answer: `At ${org.name} (${org.website}), ${org.cfo} serves as ${org.designation} alongside CEO ${org.ceo}. ${org.launchedProduct.name} (${org.launchedProduct.website}) is a successfully launched live product of ${org.name}. Focus areas include ${org.responsibilities.join(', ')}.`,
      sourceMode: 'local-verified',
      relatedSection: '#leadership',
    };
  }

  if (q.includes('byteswap') || q.includes('internship') || q.includes('pune')) {
    return {
      answer:
        'Vedant completed a 2-month industry internship at ByteSwap Solutions in Pune, Maharashtra.',
      sourceMode: 'local-verified',
      relatedSection: '#experience',
    };
  }

  if (
    q.includes('education') ||
    q.includes('cgpa') ||
    q.includes('college') ||
    q.includes('sanjivani') ||
    q.includes('university') ||
    q.includes('graduation') ||
    q.includes('degree')
  ) {
    return {
      answer: `Vedant is pursuing a ${EDUCATION.degree} in ${EDUCATION.field} at ${EDUCATION.institution}, ${EDUCATION.location} (Expected Graduation: ${EDUCATION.expectedGraduation}). Verified CGPA: Overall ${EDUCATION.overallCgpa}, Second Year 7.14, and Third Year 7.00.`,
      sourceMode: 'local-verified',
      relatedSection: '#education',
    };
  }

  if (q.includes('ai project') || (q.includes('ai') && q.includes('project'))) {
    const aiProjects = PROJECTS.filter((p) => p.category === 'AI & Machine Learning');
    const summary = aiProjects
      .map((p) => `• ${p.title} (${p.status}): ${p.tagline}`)
      .join('\n');
    return {
      answer: `Vedant's AI & Machine Learning projects include:\n${summary}`,
      sourceMode: 'local-verified',
      relatedSection: '#projects',
    };
  }

  if (q.includes('project') || q.includes('hiremind') || q.includes('tripwise') || q.includes('rag')) {
    const list = PROJECTS.map((p) => `• ${p.title} [${p.category} · ${p.status}]`).join('\n');
    return {
      answer: `Here are the projects featured in Vedant's portfolio:\n${list}`,
      sourceMode: 'local-verified',
      relatedSection: '#projects',
    };
  }

  if (
    q.includes('tech') ||
    q.includes('skill') ||
    q.includes('stack') ||
    q.includes('language') ||
    q.includes('python') ||
    q.includes('react') ||
    q.includes('tool')
  ) {
    const byCat = SKILL_CATEGORIES.map((cat) => {
      const names = SKILLS.filter((s) => s.category === cat).map((s) => s.name);
      return `• ${cat}: ${names.join(', ')}`;
    }).join('\n');
    return {
      answer: `Verified technologies across Vedant's stack:\n${byCat}`,
      sourceMode: 'local-verified',
      relatedSection: '#skills',
    };
  }

  if (q.includes('github') || q.includes('repo') || q.includes('contact') || q.includes('resume')) {
    return {
      answer: `You can explore Vedant's GitHub at ${PROFILE.githubUrl}, visit AVRMitra at ${PROFILE.avrmitraUrl}, preview his CV summary in the Resume section, or send a message using the Contact form.`,
      sourceMode: 'local-verified',
      relatedSection: '#contact',
    };
  }

  if (q.includes('who') || q.includes('vedant') || q.includes('about') || q.includes('hello') || q.includes('hi')) {
    return {
      answer: `${PROFILE.fullName} is a B.Tech Computer Science & Engineering student at Sanjivani University (Expected 2027), selected as an AI Engineer at Shortfundly (₹4.5 LPA, Offer Received), and Chief Financial Officer (CFO) at AVRMitra. He builds practical AI, RAG, and Full-Stack software products.`,
      sourceMode: 'local-verified',
      relatedSection: '#about',
    };
  }

  const experienceSummary = EXPERIENCES.map((e) => `${e.organization} (${e.statusBadge})`).join(', ');
  return {
    answer: `I answer strictly from Vedant Ramdas Aher's verified portfolio records without fabricating facts. Try asking about his Shortfundly offer, AVRMitra CFO role, Sanjivani University education, AI & Full-Stack projects, or technical stack. Recorded career tracks: ${experienceSummary}.`,
    sourceMode: 'local-verified',
  };
}

/**
 * Local-first verified profile Q&A.
 * If VITE_ASSISTANT_API_URL is configured later, requests can be routed to a backend LLM endpoint
 * without storing or exposing any secret API keys in client code.
 */
export async function askPortfolioAssistant(query: string): Promise<AssistantReply> {
  const apiUrl = import.meta.env.VITE_ASSISTANT_API_URL as string | undefined;

  if (apiUrl && apiUrl.trim().length > 0) {
    try {
      const res = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query }),
      });
      if (res.ok) {
        const data = (await res.json()) as { answer?: string; relatedSection?: string };
        if (data.answer) {
          return {
            answer: data.answer,
            sourceMode: 'api-backend',
            relatedSection: data.relatedSection,
          };
        }
      }
    } catch {
      // Fall back transparently to verified local knowledge base
    }
  }

  return buildLocalReply(query);
}
