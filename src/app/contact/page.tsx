import type { Metadata } from "next";
import Image from "next/image";
import { ContactForm } from "@/components/ContactForm";
import { company } from "@/lib/site";

export const metadata: Metadata = {
  title: "문의",
  description:
    "지엠이엠씨 문의. 전화 031-938-0999, 메일 gmemc@naver.com, 지명원 다운로드와 오시는 길 안내.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "문의 | 지엠이엠씨",
    description: "상담 문의·지명원·오시는 길을 한곳에서 확인하세요.",
    url: "/contact",
  },
};

const faqs = [
  {
    q: "어떤 단계부터 상담이 가능한가요?",
    a: "기획·기본설계 단계부터 가능합니다. 용도와 일정을 알려주시면 범위를 먼저 맞춰 드립니다.",
  },
  {
    q: "지명원·회사소개 자료는 어디서 받나요?",
    a: "회사 페이지와 문의 페이지의 ‘지명원 다운로드’ 링크에서 바로 확인할 수 있습니다.",
  },
  {
    q: "수도권 외 현장도 가능한가요?",
    a: "수도권 중심이지만 전국 실적이 있습니다. 현장 위치와 일정을 남겨 주시면 검토합니다.",
  },
];

const mapsUrl = `https://map.naver.com/v5/search/${encodeURIComponent(company.address)}`;

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.a,
    },
  })),
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <section className="border-b border-line bg-white">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-24">
          <p className="eyebrow text-mark">문의</p>
          <h1 className="display mt-5 text-4xl md:text-5xl">
            설계·감리 프로젝트 문의
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-ink-soft">
            건물 용도와 현장 위치, 필요한 분야와 예상 일정을 알려 주시면 상담 범위를 맞추는 데 도움이 됩니다. 아직 정해지지 않은 항목은 남기지 않으셔도 됩니다.
          </p>
        </div>
      </section>

      <section className="bg-field">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-[0.95fr_1.05fr] md:px-8 md:py-24">
          <div className="space-y-6">
            <div className="border border-line bg-white p-6 md:p-8">
              <h2 className="text-xl font-semibold tracking-tight">바로 연락</h2>
              <ul className="mt-5 space-y-3 text-sm">
                <li>
                  <span className="text-ink-soft">전화 </span>
                  <a className="font-medium" href={`tel:${company.phone}`}>
                    {company.phone}
                  </a>
                </li>
                <li>
                  <span className="text-ink-soft">팩스 </span>
                  {company.fax}
                </li>
                <li>
                  <span className="text-ink-soft">메일 </span>
                  <a href={`mailto:${company.email}`}>{company.email}</a>
                </li>
                <li>
                  <span className="text-ink-soft">시간 </span>
                  {company.hours} ({company.closed})
                </li>
                <li className="leading-relaxed">
                  <span className="text-ink-soft">주소 </span>
                  {company.address}
                </li>
              </ul>
              <a
                href={company.nominationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-6"
              >
                지명원 다운로드
              </a>
            </div>

            <div>
              <div className="relative aspect-[16/10] overflow-hidden bg-field-deep">
                <Image
                  src="/assets/contact-office.jpg"
                  alt="본사 인근 업무 건물"
                  fill
                  className="object-cover"
                  sizes="(max-width:768px) 100vw, 45vw"
                />
              </div>
              <div className="border border-t-0 border-line bg-white px-5 py-4">
                <p className="text-sm font-medium text-ink">오시는 길</p>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                  {company.address}
                </p>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex text-sm font-medium text-mark hover:underline"
                >
                  네이버 지도에서 보기
                </a>
              </div>
            </div>

            <div className="border border-line bg-white p-6 md:p-8">
              <h2 className="text-lg font-semibold">자주 묻는 질문</h2>
              <div className="mt-4 space-y-3">
                {faqs.map((faq) => (
                  <details key={faq.q} className="border border-line p-4">
                    <summary className="cursor-pointer font-medium">{faq.q}</summary>
                    <p className="mt-2 text-sm text-ink-soft">{faq.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>

          <div className="border border-line bg-white p-6 md:p-8">
            <h2 className="text-xl font-semibold tracking-tight">온라인 문의</h2>
            <p className="mt-2 text-sm text-ink-soft">
              회사명 · 담당자 · 연락처 · 문의내용을 남겨 주세요.
            </p>
            <div id="project-inquiry" className="scroll-mt-24">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
