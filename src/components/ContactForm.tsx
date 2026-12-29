import { company } from "@/lib/site";

export function ContactForm() {
  const mailto = `mailto:${company.email}?subject=${encodeURIComponent("설계·감리 프로젝트 문의")}`;

  return (
    <div className="mt-6 space-y-5">
      <div className="border border-line bg-field p-4 text-sm leading-relaxed text-ink-soft">
        <p className="font-medium text-ink">메일에 적어 주시면 좋은 내용</p>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          <li>회사명과 담당자</li>
          <li>회신받을 연락처</li>
          <li>건물 용도와 현장 위치</li>
          <li>필요한 설계·감리 분야와 예상 일정</li>
        </ul>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <a href={mailto} className="btn-primary">이메일 작성하기</a>
        <a href={`tel:${company.phone}`} className="text-sm font-medium text-mark underline underline-offset-4">
          전화 문의 {company.phone}
        </a>
      </div>
      <p className="text-sm leading-relaxed text-ink-soft">
        이메일 작성하기는 기기의 메일 앱을 엽니다. 메일 앱이 없다면
        아래 주소로 직접 보내 주세요. 메일에서 보내기를 완료해야 문의가 전달됩니다.
        이 홈페이지에서는 문의 내용이 접수되거나 저장되지 않습니다.
      </p>
      <p className="break-all text-sm font-medium text-ink">
        <a href={`mailto:${company.email}`} className="underline underline-offset-4">{company.email}</a>
      </p>
    </div>
  );
}
