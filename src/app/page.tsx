import Image from "next/image";
import Link from "next/link";
import {
  businessAreas,
  careers,
  company,
  differentiators,
  processSteps,
  projects,
  stats,
} from "@/lib/site";

const representativeIds = ["leisure-paganica", "public-mapo", "other-zoom"];
const featured = representativeIds.flatMap((id) => projects.filter((project) => project.id === id));

export default function HomePage() {
  return (
    <>
      <section className="bg-mark-deep text-white">
        <div className="mx-auto grid max-w-7xl gap-9 px-5 pb-10 pt-14 sm:px-8 sm:pt-20 lg:grid-cols-[1fr_0.92fr] lg:items-end lg:gap-14 lg:px-8 lg:pb-16 lg:pt-24">
          <div>
            <p className="eyebrow text-white/75">{company.legalName} · {company.region}</p>
            <h1 className="display mt-5 max-w-[15ch] break-keep text-[clamp(2.05rem,5.25vw,4.5rem)] leading-[1.12] text-white">
              전기·통신·소방·기계,<br />설계부터 감리까지
            </h1>
            <p className="mt-5 max-w-[34rem] break-keep text-[15px] leading-relaxed text-white/80 md:text-lg">
              전문소방을 포함한 네 분야를 한 팀에서 검토합니다. 건물 용도와 현장 일정에 맞춰 필요한 용역 범위를 잡습니다.
            </p>
            <p className="mt-6 border-l-2 border-white/40 pl-4 text-sm leading-relaxed text-white/85">
              <strong className="mr-2 text-xl font-semibold text-white">1,200여 건</strong>설계·감리 수행 실적
            </p>
            <div className="mt-8 flex flex-wrap gap-3" aria-label="프로젝트 검토 바로가기">
              <Link href="/contact#project-inquiry" className="btn-on-dark min-h-11 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                프로젝트 문의
              </Link>
              <a href={company.nominationUrl} target="_blank" rel="noopener noreferrer"
                aria-label="지명원 보기 (새 창)"
                className="btn-ghost-light min-h-11 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                지명원 보기 <span aria-hidden="true">↗</span>
              </a>
            </div>
            <Link href="/project" className="mt-5 inline-block text-sm text-white underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
              전체 실적 보기 <span aria-hidden="true">→</span>
            </Link>
          </div>
          <figure className="min-w-0">
            <div className="relative aspect-[16/10] overflow-hidden bg-white/5">
              <Image
                src="/assets/hero-paganica-hq.jpg" alt="파가니카 CC 전경" fill priority
                className="object-cover" sizes="(min-width: 1024px) 45vw, 100vw"
              />
            </div>
            <figcaption className="mt-3 border-t border-white/20 pt-3 text-sm text-white/80">
              대표 실적 <span aria-hidden="true">/</span> 파가니카 CC · 경기 · 골프·클럽
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="border-b border-line bg-white">
        <div className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-16">
          <p className="max-w-3xl text-[15px] leading-relaxed text-ink-soft md:text-base">
            {company.description} {company.highlight}
          </p>
          <div className="mt-10 grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-6">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="display text-3xl text-ink md:text-4xl">{stat.value}</p>
                <p className="mt-2 text-sm text-ink-soft">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
          <p className="eyebrow text-mark">선택 기준</p>
          <h2 className="display mt-4 max-w-2xl text-3xl text-ink md:text-4xl">
            발주처가 우리를 찾는 이유
          </h2>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-ink-soft">
            설비는 눈에 잘 띄지 않습니다. 그래서 협의 창구가 단순하고, 설계와 감리가
            끊기지 않는 파트너가 필요합니다.
          </p>
          <div className="mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {differentiators.map((item, i) => (
              <article key={item.title} className="border-t border-line pt-6">
                <p className="text-xs font-medium text-ink-soft">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-4 text-lg font-semibold tracking-tight">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-field">
        <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow text-mark">사업 영역</p>
              <h2 className="display mt-4 text-3xl text-ink md:text-4xl">
                전기 · 통신 · 전문소방 · 기계
              </h2>
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ink-soft">
                네 분야를 한 팀이 설계하고, 같은 팀이 감리합니다.
              </p>
            </div>
            <Link
              href="/services"
              className="text-sm font-medium text-ink-soft underline-offset-4 hover:text-ink hover:underline"
            >
              사업 안내
            </Link>
          </div>
          <div className="mt-14 divide-y divide-line border-y border-line bg-white">
            {businessAreas.map((area, index) => (
              <article
                key={area.id}
                className="grid gap-3 px-5 py-8 transition hover:bg-field/60 md:grid-cols-[64px_160px_1fr] md:items-center md:px-8"
              >
                <p className="text-xs font-medium text-ink-soft">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="text-xl font-semibold tracking-tight">{area.title}</h3>
                <p className="text-sm leading-relaxed text-ink-soft">{area.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow text-mark">주요 실적</p>
              <h2 className="display mt-4 text-3xl text-ink md:text-4xl">
                현장에서 검증된 프로젝트
              </h2>
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ink-soft">
                레저·공공·주거·복합 등 용도별로 공개 실적을 확인하실 수 있습니다.
              </p>
            </div>
            <Link
              href="/project"
              className="text-sm font-medium text-ink-soft underline-offset-4 hover:text-ink hover:underline"
            >
              전체 실적
            </Link>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {featured.map((project) => (
              <article key={project.id} className="overflow-hidden border border-line bg-white">
                <div className="relative aspect-[4/3] bg-field">
                  <Image src={project.image} alt={project.title} fill className="object-cover" sizes="(min-width: 768px) 33vw, 100vw" />
                </div>
                <div className="px-5 pb-6 pt-5">
                  <p className="text-sm text-ink-soft">{project.region} · {project.scale}</p>
                  <h3 className="mt-2 text-xl font-semibold tracking-tight text-ink">{project.title}</h3>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-6 text-sm leading-relaxed text-ink-soft">
            비슷한 용도의 현장을 찾으시나요? <Link href="/project" className="underline underline-offset-4">전체 실적에서 건물 용도별로 살펴보세요.</Link>
          </p>
        </div>
      </section>

      <section className="bg-mark-deep text-white">
        <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
          <p className="eyebrow text-white/45">업무 진행</p>
          <h2 className="display mt-4 max-w-xl text-3xl md:text-4xl">
            상담에서 준공까지
          </h2>
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-white/55">
            범위를 먼저 확정하고, 도면에서 간섭을 줄이며, 현장에서 결정을 남깁니다.
          </p>
          <div className="mt-16 grid gap-10 md:grid-cols-4 md:gap-8">
            {processSteps.map((step) => (
              <article key={step.step} className="border-t border-white/15 pt-6">
                <p className="text-xs font-medium text-white/40">{step.step}</p>
                <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/55">{step.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-field">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-20 md:flex-row md:items-center md:justify-between md:px-8 md:py-24">
          <div>
            <p className="eyebrow text-mark">채용</p>
            <h2 className="display mt-4 text-3xl text-ink">{careers[0].title}</h2>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ink-soft">
              {careers[0].summary} ({careers[0].experience})
            </p>
          </div>
          <Link href="/careers" className="btn-primary">
            채용 안내
          </Link>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 md:grid-cols-2 md:px-8 md:py-32">
          <div>
            <p className="eyebrow text-mark">문의</p>
            <h2 className="display mt-4 text-3xl text-ink md:text-4xl">
              프로젝트 상담을
              <br />
              남겨 주십시오
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-ink-soft">
              용도와 일정만 알려 주셔도 됩니다. 지명원과 연락처를 함께 준비해 두었습니다.
            </p>
            <dl className="mt-10 space-y-4 text-sm">
              <div className="flex gap-4">
                <dt className="w-14 text-ink-soft">전화</dt>
                <dd className="font-medium">
                  <a href={`tel:${company.phone}`}>{company.phone}</a>
                </dd>
              </div>
              <div className="flex gap-4">
                <dt className="w-14 text-ink-soft">메일</dt>
                <dd>
                  <a href={`mailto:${company.email}`}>{company.email}</a>
                </dd>
              </div>
              <div className="flex gap-4">
                <dt className="w-14 text-ink-soft">위치</dt>
                <dd className="leading-relaxed text-ink-soft">{company.address}</dd>
              </div>
            </dl>
          </div>
          <div className="flex flex-col justify-center gap-3 bg-mark-deep p-8 md:p-12">
            <Link href="/contact" className="btn-on-dark w-full">
              문의하기
            </Link>
            <a
              href={company.nominationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost-light w-full"
            >
              지명원 다운로드
            </a>
            <a href={`tel:${company.phone}`} className="btn-ghost-light w-full">
              전화 {company.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
