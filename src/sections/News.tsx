import { Link } from 'react-router-dom';

const NEWS_ITEMS = [
  {
    date: '2026 December',
    title: 'Paper accepted to CHI 2027',
    text: 'What should an AI companion do when nobody is home? Read about our study of domestic volumetric AI companions on the blog.',
    href: '/blog/domestic-ai-companions-chi-2027',
    internal: true,
  },
  {
    date: '2026 November',
    title: 'Zhicong joins the CHI PLAY 2027 organizing committee',
    text: 'Zhicong Lu will serve as Web Chair for CHI PLAY 2027.',
    href: 'https://chiplay.acm.org/2027/',
  },
  {
    date: '2026 October',
    title: 'Zhicong joins the HAIC 2027 organizing committee',
    text: 'Zhicong Lu will serve as Sponsorship Chair for HAIC 2027.',
    href: 'https://haic.cc',
  },
  {
    date: '2026 September',
    title: 'Paper accepted to CoRL 2026',
    text: 'Our paper “C³ache: Accelerating World Action Models with Cross Inference Chunk Cache” was accepted to CoRL 2026. The full paper is now available on arXiv.',
    relatedHref: 'https://arxiv.org/pdf/2606.08962',
    relatedLabel: 'Full paper',
  },
  {
    date: '2026 August',
    title: 'Paper accepted to the EMNLP 2026 Main Conference',
    text: 'Our social-pragmatic inference benchmark paper was accepted. The full paper is now available on arXiv. Read more on our blog.',
    href: '/blog/beyond-irony-emnlp-2026',
    internal: true,
    relatedHref: 'https://arxiv.org/abs/2609.04384',
    relatedLabel: 'Full paper',
  },
  {
    date: '2026 June',
    title: "Junjie, Weisen, and Zhicong helped guide GMU STIP's AVATAR project",
    text: 'Junjie Ma, Weisen Zhao, and Zhicong Lu contributed guidance to AVATAR, an adaptive support system for individuals in addiction recovery.',
    href: 'https://avatar-mocha.vercel.app/',
    relatedHref: 'https://provost.gmu.edu/academics/undergraduate-education/mason-impact/summer-team-impact-projects',
    relatedLabel: 'GMU STIP',
  },
  {
    date: '2026 June',
    title: 'Why did the AI agent cross the road?',
    text: "Mason CEC featured Shiwei Hong's collaborative multi-agent AI system for improving machine-generated humor.",
    href: 'https://cec.gmu.edu/news/2026-06/why-did-ai-agent-cross-road',
  },
  {
    date: '2026 May',
    title: 'Shiwei presented at Capital Graphics 2026',
    text: "Shiwei Hong presented her work at Capital Graphics 2026, held at George Mason University's FUSE at Mason Square in Arlington.",
  },
  {
    date: '2026 April',
    title: 'DEER Lab members joined Microsoft Family Day',
    text: 'Zhicong Lu, Shiwei Hong, and Junjie Ma were invited to Microsoft Reston for Family Day.',
  },
  {
    date: '2026 April',
    title: 'Zhicong interviewed by Mason CEC Communications',
    text: 'Zhicong Lu was interviewed by Mason CEC Communications about technology, culture, and community.',
    href: 'https://cs.gmu.edu/news/2026-04/when-culture-clicks-studying-technologys-power-build-community',
  },
  {
    date: '2026 April',
    title: 'Zhicong attended CHI 2026 in Barcelona',
    text: 'Zhicong Lu attended CHI 2026 in Barcelona, Spain.',
    href: 'https://chi2026.acm.org/',
  },
  {
    date: '2026 March',
    title: 'Lab website launched',
    text: 'DEER Lab launched its first public website.',
  },
];

export default function News() {
  return (
    <section id="news" className="section-pad relative" style={{ background: 'var(--bg-cream)' }}>
      <div className="container-main">
        <div className="flex items-center justify-between gap-5 mb-10">
          <h2 className="text-[18px] font-bold tracking-[0.16em] uppercase">Lab News</h2>
          <Link to="/news" className="text-[13px] font-medium underline underline-offset-4" style={{ color: 'var(--accent-green)' }}>
            View all
          </Link>
        </div>

        <div className="max-h-[360px] overflow-y-auto pr-4" style={{ scrollbarColor: 'rgba(26,26,26,0.28) transparent' }}>
          <div className="space-y-5">
            {NEWS_ITEMS.slice(0, 6).map((item) => (
              <article key={`${item.date}-${item.title}`} className="grid grid-cols-1 md:grid-cols-[140px_1fr] gap-2 md:gap-0">
                <p className="text-[15px] font-semibold" style={{ color: 'var(--text-muted)' }}>{item.date}</p>
                <div>
                  {item.href && item.internal ? (
                    <Link to={item.href} className="text-[16px] font-semibold hover:underline underline-offset-4" style={{ color: 'var(--accent-green)' }}>
                      "{item.title}"
                    </Link>
                  ) : item.href ? (
                    <a href={item.href} target="_blank" rel="noopener noreferrer" className="text-[16px] font-semibold hover:underline underline-offset-4" style={{ color: 'var(--accent-green)' }}>
                      "{item.title}"
                    </a>
                  ) : (
                    <Link to="/news" className="text-[16px] font-semibold hover:underline underline-offset-4" style={{ color: 'var(--accent-green)' }}>
                      "{item.title}"
                    </Link>
                  )}
                  <span className="text-[15px] md:text-[16px] leading-relaxed" style={{ color: 'var(--text-primary)' }}> {item.text}</span>
                  {item.relatedHref && (
                    <>
                      <span className="text-[15px] md:text-[16px]" style={{ color: 'var(--text-primary)' }}> </span>
                      <a href={item.relatedHref} target="_blank" rel="noopener noreferrer" className="text-[14px] font-medium underline underline-offset-4" style={{ color: 'var(--accent-green)' }}>
                        {item.relatedLabel}
                      </a>
                    </>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
