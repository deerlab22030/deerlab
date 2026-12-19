import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Nav from '../sections/Nav';
import Footer from '../sections/Footer';
import MouseGlow from '../components/MouseGlow';

type NewsItem = {
  title: string;
  date: string;
  excerpt: string;
  tag: string;
  internalLink?: string;
  link?: string;
  linkLabel?: string;
  relatedLink?: string;
  relatedLinkLabel?: string;
};

const NEWS: NewsItem[] = [
  {
    title: 'Paper accepted to CHI 2027',
    date: '2026 December',
    excerpt: '“Living with Domestic Volumetric AI Companions: Feature and Role Expectations in Early-Adopter Communities,” by Shiwei Hong, Siying Hu, Lingyao Li, Sanchari Das, and Zhicong Lu, has been accepted to CHI 2027.',
    tag: 'Publication',
    internalLink: '/blog/domestic-ai-companions-chi-2027',
    linkLabel: 'Read the story on our blog',
  },
  {
    title: 'Zhicong joins the CHI PLAY 2027 organizing committee',
    date: '2026 November',
    excerpt: 'Zhicong Lu will serve as Web Chair for CHI PLAY 2027.',
    tag: 'Conference',
    link: 'https://chiplay.acm.org/2027/',
    linkLabel: 'CHI PLAY 2027',
  },
  {
    title: 'Zhicong joins the HAIC 2027 organizing committee',
    date: '2026 October',
    excerpt: 'Zhicong Lu will serve as Sponsorship Chair for HAIC 2027.',
    tag: 'Conference',
    link: 'https://haic.cc',
    linkLabel: 'HAIC 2027',
  },
  {
    title: 'Paper accepted to CoRL 2026',
    date: '2026 September',
    excerpt: '“C³ache: Accelerating World Action Models with Cross Inference Chunk Cache,” by Weisen Zhao, Lam Nguyen, Zhicong Lu, and Yuzhang Shang, has been accepted to CoRL 2026. The full paper is now available on arXiv.',
    tag: 'Publication',
    relatedLink: 'https://arxiv.org/pdf/2606.08962',
    relatedLinkLabel: 'Read the full paper',
  },
  {
    title: 'Paper accepted to the EMNLP 2026 Main Conference',
    date: '2026 August',
    excerpt: '“You Really Didn’t Get That? Benchmarking Social Pragmatic Inference for Indirect and Playful Chinese Online Comments” has been accepted to the EMNLP 2026 Main Conference. The full paper is now available on arXiv.',
    tag: 'Publication',
    internalLink: '/blog/beyond-irony-emnlp-2026',
    linkLabel: 'Read the story on our blog',
    relatedLink: 'https://arxiv.org/abs/2609.04384',
    relatedLinkLabel: 'Read the full paper',
  },
  {
    title: "Junjie, Weisen, and Zhicong helped guide GMU STIP's AVATAR project",
    date: '2026 June',
    excerpt: 'Junjie Ma, Weisen Zhao, and Zhicong Lu contributed guidance to AVATAR (Adaptive Virtual Assistant for Therapeutic Auto-Regulation), a GMU STIP project developing adaptive support for individuals in addiction recovery.',
    tag: 'Mentorship',
    link: 'https://avatar-mocha.vercel.app/',
    linkLabel: 'Visit the AVATAR project',
    relatedLink: 'https://provost.gmu.edu/academics/undergraduate-education/mason-impact/summer-team-impact-projects',
    relatedLinkLabel: 'GMU STIP',
  },
  {
    title: 'Why did the AI agent cross the road?',
    date: '2026 June',
    excerpt: "Mason CEC featured Shiwei Hong's collaborative multi-agent AI system that mimics a comedy writers' room and shows how agent discussion and feedback can improve machine-generated humor.",
    tag: 'Research',
    link: 'https://cec.gmu.edu/news/2026-06/why-did-ai-agent-cross-road',
    linkLabel: 'Read the story',
  },
  {
    title: 'Shiwei presented at Capital Graphics 2026',
    date: '2026 May',
    excerpt: "Shiwei Hong presented her work at Capital Graphics 2026, held at George Mason University's FUSE at Mason Square in Arlington.",
    tag: 'Presentation',
  },
  {
    title: 'DEER Lab members joined Microsoft Family Day',
    date: '2026 April',
    excerpt: 'Zhicong Lu, Shiwei Hong, and Junjie Ma were invited to Microsoft Reston for a Family Day event connecting research with local communities.',
    tag: 'Community',
  },
  {
    title: 'Zhicong interviewed by Mason CEC Communications',
    date: '2026 April',
    excerpt: 'The interview discusses how his research studies technology\'s power to support culture, livestreaming, community, and meaningful human connection.',
    tag: 'Interview',
    link: 'https://cs.gmu.edu/news/2026-04/when-culture-clicks-studying-technologys-power-build-community',
    linkLabel: 'Read the interview',
  },
  {
    title: 'Zhicong attended CHI 2026 in Barcelona',
    date: '2026 April',
    excerpt: 'Zhicong Lu participated in CHI 2026, the ACM conference on Human Factors in Computing Systems, held in Barcelona, Spain.',
    tag: 'Conference',
    link: 'https://chi2026.acm.org/',
    linkLabel: 'CHI 2026',
  },
  {
    title: 'Lab website launched',
    date: '2026 March',
    excerpt: 'DEER Lab established its first public website to share research, news, publications, and opportunities with the wider community.',
    tag: 'Lab',
  },
];

export default function NewsPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-[100dvh]" style={{ background: 'var(--bg-primary)' }}>
      <MouseGlow />
      <Nav />

      <div className="pt-32 pb-16">
        <div className="container-main">
          <span className="text-label block mb-4" style={{ color: '#2D6A4F' }}>News</span>
          <h1 className="text-h1 mb-4">Lab News</h1>
          <p className="text-body-lg max-w-[680px]">
            Updates on DEER Lab research, people, publications, and collaborations.
          </p>
        </div>
      </div>

      <section className="pb-24">
        <div className="container-main">
          <div style={{ borderTop: '1px solid var(--border-dark)' }}>
            {NEWS.map((item) => (
              <article key={item.title} className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-8" style={{ borderBottom: '1px solid var(--border)' }}>
                <div className="md:col-span-2">
                  <p className="text-[13px] font-mono" style={{ color: 'var(--text-muted)' }}>{item.date}</p>
                </div>
                <div className="md:col-span-7">
                  <h2 className="font-serif text-[26px] leading-tight mb-3">{item.title}</h2>
                  <p className="text-body">{item.excerpt}</p>
                  {(item.internalLink || item.link || item.relatedLink) && (
                    <div className="flex flex-wrap gap-x-5 gap-y-2 mt-4">
                      {item.internalLink && (
                        <Link to={item.internalLink} className="inline-flex text-[14px] font-medium underline underline-offset-4" style={{ color: 'var(--accent-green)' }}>
                          {item.linkLabel}
                        </Link>
                      )}
                      {item.link && (
                        <a href={item.link} target="_blank" rel="noopener noreferrer" className="inline-flex text-[14px] font-medium underline underline-offset-4" style={{ color: 'var(--accent-green)' }}>
                          {item.linkLabel}
                        </a>
                      )}
                      {item.relatedLink && (
                        <a href={item.relatedLink} target="_blank" rel="noopener noreferrer" className="inline-flex text-[14px] font-medium underline underline-offset-4" style={{ color: 'var(--accent-green)' }}>
                          {item.relatedLinkLabel}
                        </a>
                      )}
                    </div>
                  )}
                </div>
                <div className="md:col-span-3 md:text-right">
                  <span className="tag text-[11px] mb-3">{item.tag}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
