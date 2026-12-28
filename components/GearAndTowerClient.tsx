"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import ImgPrefixed from "./ImgPrefixed";
import BeforeAfterSlider from "./BeforeAfterSlider";
import ZoomableImage from "./ZoomableImage";
import GearAndTowerV04 from "./GearAndTowerV04";

export type GearAndTowerTab = "overview" | "architecture" | "automation" | "governance" | "v04";
type ActiveGearTab = "overview" | "automation" | "governance" | "v04";

interface GearAndTowerClientProps {
  initialTab?: GearAndTowerTab;
}

function normalizeTab(tab?: GearAndTowerTab): ActiveGearTab {
  if (!tab || tab === "architecture" || tab === "overview") {
    return "overview";
  }
  return tab;
}

export default function GearAndTowerClient({
  initialTab = "overview",
}: GearAndTowerClientProps) {
  const [activeTab, setActiveTab] = useState<ActiveGearTab>(normalizeTab(initialTab));
  const [zoomImage, setZoomImage] = useState<{ src: string; alt: string } | null>(null);

  useEffect(() => {
    setActiveTab(normalizeTab(initialTab));
  }, [initialTab]);

  useEffect(() => {
    if (!zoomImage) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setZoomImage(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [zoomImage]);

  const handleTabChange = (tabId: ActiveGearTab) => {
    setActiveTab(tabId);
    if (typeof window !== "undefined") {
      window.history.pushState(null, "", `/projects/gearandtower/${tabId}/`);
    }
  };

  const tabs: { id: ActiveGearTab; label: string }[] = [
    { id: "overview", label: "기획서 (시스템 개편)" },
    { id: "automation", label: "기술서 (코드 및 데이터)" },
    { id: "governance", label: "개발일지 (밸런싱 및 출시)" },
    { id: "v04", label: "v0.4.0 업데이트 (개발 중)" },
  ];

  const planToc = [
    { id: "plan-bg", tag: "리뉴얼 배경과 AI 효율" },
    { id: "plan-compare", tag: "전후 화면 비교" },
    { id: "plan-hub", tag: "출격 대기실과 도감" },
    { id: "plan-armory", tag: "무기고와 훈련소" },
    { id: "plan-ingame", tag: "단기 보상과 특성 트리" },
    { id: "plan-wave", tag: "웨이브와 도전 모드" },
    { id: "plan-tutorial", tag: "튜토리얼 개선" },
  ];

  const techToc = [
    { id: "tech-split", tag: "대형 스크립트 분리" },
    { id: "tech-trigger", tag: "전투 이벤트와 최적화" },
    { id: "tech-excel", tag: "엑셀 연동과 다국어 지원" },
  ];

  const devlogToc = [
    { id: "log-balance", tag: "밸런스 문제 해결" },
    { id: "log-workflow", tag: "에디터와 모듈 규칙" },
    { id: "log-status", tag: "출시 준비 현황" },
  ];

  const moduleSplits = [
    {
      name: "CodexUI (도감 UI)",
      before: "3,614줄 (단일 파일)",
      after: "6개 파일 / 2,003줄",
      detail: "메인, 탭 제어, 장비 탭, 세트 탭, 몬스터 탭 및 도감 데이터 분리",
    },
    {
      name: "CastleTrainingDummyUI (훈련소)",
      before: "단일 대형 스크립트",
      after: "4개 파일 / 3,675줄",
      detail: "측정 로직, UI 레이아웃, 스탯 툴팁, 타워 드래그 처리 분리",
    },
    {
      name: "WaitingRoomDeckUI (무기고/덱)",
      before: "2,381줄 (단일 파일)",
      after: "4개 파일 / 1,693줄",
      detail: "메인, 탭, 패널, 슬롯 분리 및 장비 강화 패널 UI 별도 신설",
    },
    {
      name: "AbyssStarChartUI (특성 트리)",
      before: "1,591줄 (단일 파일)",
      after: "2개 파일 / 2,158줄",
      detail: "특성 트리 렌더링 및 노드 표시와 드래그, 줌, 입력 제어 분리",
    },
    {
      name: "TowerWeapon (타워 공격)",
      before: "573줄 (단일 파일)",
      after: "3개 파일 + 계산기",
      detail: "본체, 전투 판정, 업그레이드 및 독립 피해량 계산기(DamageCalculator) 분리",
    },
    {
      name: "WeightedRandomReward (웨이브 보상)",
      before: "456줄 (단일 파일)",
      after: "3개 파일 + 생성기",
      detail: "메인 제어, 카드 UI 생성, 보상 적용 및 보상 풀 생성기(RewardFactory) 분리",
    },
    {
      name: "WaveSystem & GameManager",
      before: "핵심 루프 과밀 (1,102줄)",
      after: "전담 모듈 5종 분리",
      detail: "WaveSystem, 적 스폰 팩토리, 클리어 보상, GameManager, 도전 모드 컨트롤러 분리",
    },
  ];

  const excelSheets = [
    { sheet: "Localization (다국어 텍스트)", rows: "1,249행 / 1,249키", target: "전 도메인·UI·몬스터 도감·보상·튜토리얼 한/영 실시간 JSON 테이블" },
    { sheet: "Equipments (장비 데이터)", rows: "122행", target: "장비 능력치, 등급, 아이콘, 다국어 설명 데이터" },
    { sheet: "EquipmentSets (세트 효과)", rows: "12행", target: "2축(공격 형태·데미지 속성) 12종 세트 시너지 데이터" },
    { sheet: "AbyssNodes (특성 트리 노드)", rows: "30행", target: "4계열 장기 특성 트리 노드 효과 및 비용 데이터" },
    { sheet: "EnemyScaling (웨이브 성장)", rows: "26행", target: "웨이브별 체력·방어력 배율 및 도전 모드 계단식 곡선" },
    { sheet: "Enemies (몬스터 21종)", rows: "21행", target: "테마 몬스터 20종(BST) + 킹 슬라임 및 도감 정렬 순서(CodexOrder)" },
    { sheet: "Upgrades (공방 강화)", rows: "13행", target: "전투 중 물리·마법 업그레이드 수치 데이터" },
    { sheet: "StoryDialogue (스토리 대사)", rows: "8행", target: "대사 테이블 (출시 우선순위 조정으로 미배치)" },
    { sheet: "Towers (타워 6종)", rows: "6행", target: "타워 6종 2축 분류(AttackCategory×DamageType) 및 기본 스탯" },
    { sheet: "DropRates (장비 드롭 확률)", rows: "8행", target: "8단계(노말·하드) 5등급 장비 드롭 확률 데이터" },
  ];

  return (
    <main className="mx-auto max-w-6xl px-4 py-16 space-y-12 text-gray-800 antialiased selection:bg-blue-100 selection:text-blue-900">
      {/* 상단 메타 헤더 (RogueTower와 통일) */}
      <section className="grid gap-8 md:grid-cols-2 items-stretch">
        <div className="rounded-xl overflow-hidden shadow-sm flex items-center justify-center bg-gray-50 border border-gray-200">
          <ImgPrefixed
            src="/images/gearandtower/title.png"
            alt="Gear and Tower 메인 로고"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex flex-col justify-between">
          <div>
            <h1 className="text-4xl font-bold underline decoration-blue-500 underline-offset-8">
              Gear &amp; Tower{" "}
              <span className="text-xl font-normal text-gray-400">(구 RogueTower)</span>
            </h1>
            <p className="text-sm sm:text-[15px] text-gray-600 mt-3 font-medium">
              RPG 성장 요소를 대폭 강화한 2D 픽셀 아트 로그라이트 타워 디펜스 (스팀 출시 리뉴얼)
            </p>

            <dl className="grid grid-cols-[120px_1fr] gap-x-4 gap-y-5 text-gray-800 mt-7 text-sm sm:text-[15px]">
              <dt className="font-semibold text-gray-600">ROLE</dt>
              <dd>기획, 개발, 디자인</dd>

              <dt className="font-semibold text-gray-600">DURATION</dt>
              <dd>2026.11 ~</dd>

              <dt className="font-semibold text-gray-600">TEAM</dt>
              <dd>1인 개발</dd>

              <dt className="font-semibold text-gray-600">PLATFORM</dt>
              <dd>PC (Windows · Steam 출시 준비)</dd>
            </dl>
          </div>

          <div className="mt-6 flex flex-wrap gap-4">
            <Link
              href="/projects/roguetower"
              className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold
                         bg-blue-100 text-blue-800 hover:bg-blue-200 transition"
            >
              초기 베타: RogueTower 보기 -&gt;
            </Link>
            <a
              href="https://github.com/WooGeun-Nam/RogueTower-Code"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold
                         bg-gray-200 text-gray-900 hover:bg-gray-300 transition"
            >
              RogueTower GitHub Source
            </a>
          </div>
        </div>
      </section>

      {/* 탭 바 */}
      <nav className="w-full border-b border-gray-200">
        <div className="grid grid-cols-2 sm:grid-cols-4 w-full text-center">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleTabChange(tab.id)}
                className={`py-3.5 px-1 text-xs sm:text-sm lg:text-base font-bold transition-all cursor-pointer ${
                  isActive
                    ? "text-blue-600 border-b-2 border-blue-500 bg-blue-50/40"
                    : "text-gray-500 hover:text-gray-900 hover:bg-gray-50/60"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </nav>

      {/* v0.3.1 기록 안내: 앞의 세 탭은 리뉴얼 시점의 기록입니다 */}
      {activeTab !== "v04" && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50/60 px-4 py-3 text-xs sm:text-sm text-amber-900">
          <p>
            이 탭은 <strong>v0.3.1 리뉴얼</strong> 시점의 기록입니다. v0.4.0에서 세트 효과, 장신구 각인, 성좌 제단은 유물과 시작 정수로 바뀌었고 모드가 네 가지로 늘었습니다.
          </p>
          <button
            type="button"
            onClick={() => handleTabChange("v04")}
            className="shrink-0 rounded-full bg-amber-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-amber-700 transition"
          >
            v0.4.0 업데이트 보기
          </button>
        </div>
      )}

      {/* =================================================================== */}
      {/* TAB 1: 기획서 (시스템 개편)                                            */}
      {/* =================================================================== */}
      {activeTab === "overview" && (
        <article className="space-y-16">
          {/* 기획 핵심 요약 박스 */}
          <section className="p-6 rounded-2xl bg-blue-50/40 border border-blue-200/80 space-y-4">
            <div className="flex items-center justify-between border-b border-blue-200/70 pb-3">
              <h3 className="font-bold text-blue-950 text-base sm:text-lg">기획 핵심 요약</h3>
              <span className="text-xs font-semibold text-blue-700 bg-white px-2.5 py-1 rounded-full border border-blue-200">
                시스템 기획 &amp; UX 리뉴얼
              </span>
            </div>
            <div className="grid sm:grid-cols-2 gap-4 pt-1">
              <div className="p-4 sm:p-5 rounded-xl bg-white border border-blue-200/80 space-y-1.5">
                <span className="text-sm sm:text-base font-bold text-blue-900 block">AI 협업 기반 RPG 대개편</span>
                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                  모델 이원화, 병렬 에이전트, MCP 활용으로 속도를 확보해 대기실, 도감, 훈련소 신설
                </p>
              </div>
              <div className="p-4 sm:p-5 rounded-xl bg-white border border-blue-200/80 space-y-1.5">
                <span className="text-sm sm:text-base font-bold text-blue-900 block">단기 및 장기 이원화 성장</span>
                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                  판당 조합하는 전술 보상(단기)과 장비 강화, 4갈래 특성 트리(장기) 결합
                </p>
              </div>
              <div className="p-4 sm:p-5 rounded-xl bg-white border border-blue-200/80 space-y-1.5">
                <span className="text-sm sm:text-base font-bold text-blue-900 block">무기고와 훈련소 연계</span>
                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                  확장성을 고려한 선택형 타워 덱 편성과 훈련소 실시간 데미지 측정
                </p>
              </div>
              <div className="p-4 sm:p-5 rounded-xl bg-white border border-blue-200/80 space-y-1.5">
                <span className="text-sm sm:text-base font-bold text-blue-900 block">웨이브 보상과 도전 모드</span>
                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                  전술 카드와 리롤 도입, 단계별 난이도와 계단식 도전 모드 재설계
                </p>
              </div>
            </div>
          </section>

          {/* 미니 목차 */}
          <div className="flex flex-wrap items-center gap-2 pb-2 border-b border-gray-200/70 text-xs sm:text-[13px]">
            <span className="font-bold text-gray-400 mr-1 text-[11px] uppercase tracking-wider">목차</span>
            {planToc.map((item, idx) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gray-100 hover:bg-blue-50 hover:text-blue-600 text-gray-700 transition font-medium"
              >
                <span className="text-[10px] font-bold text-blue-500">0{idx + 1}</span>
                <span>{item.tag}</span>
              </a>
            ))}
          </div>

          {/* 01. 리뉴얼 배경과 AI 활용 방법론 */}
          <section id="plan-bg" className="scroll-mt-14 space-y-6">
            <header className="space-y-1">
              <span className="text-xs font-bold text-blue-600">01 / 리뉴얼 배경과 AI 효율</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
                리뉴얼 배경과 AI 활용 방법론
              </h2>
            </header>

            <div className="p-6 rounded-2xl bg-blue-50/35 border border-blue-200/80 text-sm text-gray-700 leading-relaxed space-y-2 shadow-sm">
              <div className="font-bold text-blue-950 text-base">
                타워 디펜스 베타에서 RPG 성장 확장으로
              </div>
              <p>
                초기 베타(RogueTower v0.2.4)에서는 1인 개발 시간 제약 때문에 핵심 전투를 빠르게 구현하려고 타워 디펜스 루프에만 집중했습니다. 이후 AI 도구를 작업 방식에 맞게 최적화해 제작 속도를 끌어올리면서, 미뤄두었던 <strong>RPG 성장과 수집 요소</strong>(상호작용 대기실, 장비 강화와 세트 파밍, 4갈래 장기 특성 트리, 몬스터 도감, 훈련소)를 온전히 구현하기 위해 스팀 출시 목표로 리뉴얼을 진행했습니다.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs sm:text-sm leading-relaxed">
              <div className="p-5 rounded-2xl bg-gray-50 border border-gray-200 space-y-2 shadow-sm">
                <div className="font-bold text-blue-700">1. 난이도별 모델 이원화</div>
                <p className="text-gray-600">
                  기획과 전체 구조 설계처럼 기반이 중요한 작업에는 고수준 추론 모델을 사용하고, 단순 반복이나 개별 구현은 경량 모델로 배분해 속도와 품질 균형을 맞췄습니다.
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-gray-50 border border-gray-200 space-y-2 shadow-sm">
                <div className="font-bold text-blue-700">2. 역할별 채팅 세션 분리</div>
                <p className="text-gray-600">
                  기획, 디자인, 개발 채팅 세션을 목적별로 분리해 독립된 기록을 유지함으로써, 한 대화 안에 여러 주제가 섞여 작업 방향이 흔들리는 혼선을 방지했습니다.
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-gray-50 border border-gray-200 space-y-2 shadow-sm">
                <div className="font-bold text-blue-700">3. 병렬 서브에이전트 활용</div>
                <p className="text-gray-600">
                  대량 코드 작업 시 고수준 모델로 먼저 수정 파일이 중복되지 않도록 작업 단위를 나누어 계획한 뒤, 저수준 모델 서브에이전트에게 코드 구현만 병렬 할당했습니다.
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-gray-50 border border-gray-200 space-y-2 shadow-sm">
                <div className="font-bold text-blue-700">4. 명령어 기반 작업 가속</div>
                <p className="text-gray-600">
                  grill-me로 기획 빈틈을 먼저 점검하고, plan과 boost 명령어로 단계별 계획과 심층 검증을 자동화해 불필요한 수정 반복을 크게 줄였습니다.
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-gray-50 border border-gray-200 space-y-2 shadow-sm sm:col-span-2 lg:col-span-2">
                <div className="font-bold text-blue-700">5. Unity MCP 에디터 반복 작업 위임</div>
                <p className="text-gray-600">
                  Unity MCP(Unity AI Assistant)를 에디터에 연결해 인스펙터 컴포넌트 바인딩, UI 배치 정렬, 애니메이션 상태 연결 등 수작업 비중이 큰 단순 반복 작업을 에이전트에게 직접 할당해 개발 효율을 높였습니다.
                </p>
              </div>
            </div>
          </section>

          <hr className="border-gray-200/80" />

          {/* 02. 전후 화면 비교 */}
          <section id="plan-compare" className="scroll-mt-14 space-y-4">
            <header className="space-y-1">
              <span className="text-xs font-bold text-blue-600">02 / 전후 화면 비교</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
                전후 화면 비교 (v0.2.4 -&gt; v0.3.1)
              </h2>
            </header>
            <BeforeAfterSlider />
          </section>

          <hr className="border-gray-200/80" />

          {/* 03. 출격 대기실과 도감 신설 */}
          <section id="plan-hub" className="scroll-mt-14 space-y-6">
            <header className="space-y-1">
              <span className="text-xs font-bold text-blue-600">03 / 출격 대기실과 도감</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
                출격 대기실과 도감 신설
              </h2>
            </header>

            <div className="space-y-5">
              <div className="w-full rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 grid lg:grid-cols-[1.55fr_1fr] gap-6 items-center shadow-sm">
                <ZoomableImage
                  src="/images/gearandtower/lobby-right.png"
                  alt="상호작용 대기실과 튜토리얼"
                  onZoom={setZoomImage}
                />
                <div className="space-y-2">
                  <span className="inline-block text-[11px] font-bold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded">
                    출격 대기실
                  </span>
                  <h3 className="text-lg font-bold text-gray-900">
                    상호작용 대기실과 튜토리얼
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    단일 팝업에 장비와 시작 버튼만 있던 구버전 대기실을 개편해, 캐릭터가 직접 이동하며 무기고, 훈련소, 상점, 도감, 특성 제단, 성문을 이용하는 거점 공간으로 구성했습니다. 단일 재화였던 경제 구조도 뽑기 중심의 심연의 주화와 강화 중심의 심연의 가루로 분리하고, 초보 유저가 자연스럽게 익힐 수 있도록 전투와 대기실 튜토리얼을 추가했습니다.
                  </p>
                </div>
              </div>

              <div className="w-full rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 grid lg:grid-cols-[1.55fr_1fr] gap-6 items-center shadow-sm">
                <ZoomableImage
                  src="/images/gearandtower/codex-monster.png"
                  alt="몬스터 도감 및 세트 도감 추가"
                  onZoom={setZoomImage}
                />
                <div className="space-y-2">
                  <span className="inline-block text-[11px] font-bold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded">
                    신규 도감 시스템
                  </span>
                  <h3 className="text-lg font-bold text-gray-900">
                    몬스터 도감 및 세트 도감 추가
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    v0.2.4에서는 보유 장비 목록만 단순 확인할 수 있었으나, 세트 효과를 모아 보는 세트 도감과 누적 처치 수에 따라 몬스터의 외형, 특성, 방어 비율이 단계별로 해금되는 몬스터 도감을 새로 추가해 수집과 공략 정보 확인의 재미를 더했습니다.
                  </p>
                </div>
              </div>

              <div className="w-full rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 grid lg:grid-cols-[1.55fr_1fr] gap-6 items-center shadow-sm">
                <ZoomableImage
                  src="/images/gearandtower/codex-set.png"
                  alt="세트 효과 도감 및 보유 현황 UI"
                  onZoom={setZoomImage}
                />
                <div className="space-y-2">
                  <span className="inline-block text-[11px] font-bold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded">
                    세트 도감 (v0.3.1)
                  </span>
                  <h3 className="text-lg font-bold text-gray-900">
                    12종 고대 세트 도감과 보유 현황 추적
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    용암지대(노말) 정복 이후 해금되는 세트 도감 탭에서 해금된 조합법의 세트 능력치와 부위별 장비 보유·장착 상태를 실시간으로 확인할 수 있습니다. 미해금 조합법은 하드 난이도 최초 클리어와 도전 모드 고대 레시피 문서를 통해 수집할 수 있습니다.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <hr className="border-gray-200/80" />

          {/* 04. 무기고와 훈련소 연계 */}
          <section id="plan-armory" className="scroll-mt-14 space-y-6">
            <header className="space-y-1">
              <span className="text-xs font-bold text-blue-600">04 / 무기고와 훈련소</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
                무기고와 훈련소 연계
              </h2>
            </header>

            <div className="space-y-5">
              <div className="w-full rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 grid lg:grid-cols-[1.55fr_1fr] gap-6 items-center shadow-sm">
                <ZoomableImage
                  src="/images/gearandtower/armory-equip.png"
                  alt="동등 티어 세트와 장비 강화"
                  onZoom={setZoomImage}
                />
                <div className="space-y-2">
                  <span className="inline-block text-[11px] font-bold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded">
                    장기 성장
                  </span>
                  <h3 className="text-lg font-bold text-gray-900">
                    12종 2축 세트 시너지와 장비 강화
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    전설·장신구를 배제한 일반~서사 장비 조합 2·3·5피스 12종 세트를 구성하고, 공격 형태(근접·원거리)와 데미지 속성(물리·마법·복합 50% 분배) 2축을 독립 연산하도록 설계했습니다. 노말 최종 지역 정복 후 세트 도감이 열리며 하드 스테이지 최초 클리어마다 미해금 조합법을 1종씩 확정 획득하고 대장간 강화와 연계해 성장할 수 있습니다.
                  </p>
                </div>
              </div>

              <div className="w-full rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 grid lg:grid-cols-[1.55fr_1fr] gap-6 items-center shadow-sm">
                <ZoomableImage
                  src="/images/gearandtower/armory-enhance.png"
                  alt="대장간 장비 강화 UI"
                  onZoom={setZoomImage}
                />
                <div className="space-y-2">
                  <span className="inline-block text-[11px] font-bold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded">
                    장비 강화 (v0.3.1)
                  </span>
                  <h3 className="text-lg font-bold text-gray-900">
                    대장간 +5강 장비 강화 및 스탯 배율 연동
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    심연 주화와 중복 장비로 얻은 심연의 가루를 소모해 일반~서사 무기·방어구를 최대 +5강까지 강화할 수 있습니다(실패 시 장비 보존, 전설 등급은 완성형 티어로 강화 제외). 강화 단계에 따라 장비 기본 옵션과 세트 시너지 배율이 함께 상승하며, 필터·정렬 탭으로 장착 장비를 손쉽게 관리할 수 있습니다.
                  </p>
                </div>
              </div>

              <div className="w-full rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 grid lg:grid-cols-[1.55fr_1fr] gap-6 items-center shadow-sm">
                <ZoomableImage
                  src="/images/gearandtower/relic-engrave.png"
                  alt="장신구 특수 효과 각인 UI"
                  onZoom={setZoomImage}
                />
                <div className="space-y-2">
                  <span className="inline-block text-[11px] font-bold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded">
                    장신구 각인 (v0.3.1)
                  </span>
                  <h3 className="text-lg font-bold text-gray-900">
                    장신구 특수 효과 각인
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    장신구의 기본 능력치와 특수 효과를 분리해 원하는 조합을 만들 수 있는 각인 시스템입니다. 용암지대(노말) 정복 후 해금되며, 보유 중인 장신구의 특수 효과(전투의 북, 피의 계약서, 토끼의 징표 등 10여 종)를 장착 중인 장신구에 자유롭게 적용할 수 있습니다.
                  </p>
                </div>
              </div>

              <div className="w-full rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 grid lg:grid-cols-[1.55fr_1fr] gap-6 items-center shadow-sm">
                <ZoomableImage
                  src="/images/gearandtower/armory-deck.png"
                  alt="선택형 타워 덱 편성"
                  onZoom={setZoomImage}
                />
                <div className="space-y-2">
                  <span className="inline-block text-[11px] font-bold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded">
                    덱 편성 시스템
                  </span>
                  <h3 className="text-lg font-bold text-gray-900">
                    선택형 타워 덱 편성
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    출격 타워를 직접 고르는 덱 편성 시스템을 구축했습니다. 기존 6종 고정 슬롯 구조를 탈피해 향후 신규 타워 추가를 수용할 수 있는 확장성을 확보했으며, 플레이어가 출격 타워 수를 조절해 인게임 보상 풀을 원하는 타워 위주로 압축할 수 있습니다.
                  </p>
                </div>
              </div>

              <div className="w-full rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 grid lg:grid-cols-[1.55fr_1fr] gap-6 items-center shadow-sm">
                <ZoomableImage
                  src="/images/gearandtower/training.png"
                  alt="실시간 데미지 측정 훈련소"
                  onZoom={setZoomImage}
                />
                <div className="space-y-2">
                  <span className="inline-block text-[11px] font-bold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded">
                    신규 시스템 / 훈련소
                  </span>
                  <h3 className="text-lg font-bold text-gray-900">
                    실시간 데미지 측정 훈련소
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    무기고에서 맞춘 장비 강화 수치와 편성한 타워 덱이 실제 전투에서 어느 정도의 효율을 내는지 출격 전에 바로 시험해 볼 수 있도록 훈련소를 새로 추가했습니다. 도감에서 해금한 몬스터를 대상으로 지정해 타워별 실시간 DPS 점유율과 디버프 효율을 측정할 수 있습니다.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <hr className="border-gray-200/80" />

          {/* 05. 단기 보상과 장기 특성 트리 */}
          <section id="plan-ingame" className="scroll-mt-14 space-y-6">
            <header className="space-y-1">
              <span className="text-xs font-bold text-blue-600">05 / 단기 보상과 특성 트리</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
                단기 보상과 장기 특성 트리
              </h2>
            </header>

            <div className="space-y-5">
              <div className="w-full rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 grid lg:grid-cols-[1.55fr_1fr] gap-6 items-center shadow-sm">
                <ZoomableImage
                  src="/images/gearandtower/reward.png"
                  alt="전술 카드와 웨이브 보상"
                  onZoom={setZoomImage}
                />
                <div className="space-y-2">
                  <span className="inline-block text-[11px] font-bold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded">
                    단기 빌드 보상
                  </span>
                  <h3 className="text-lg font-bold text-gray-900">
                    전술 카드와 웨이브 보상
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    웨이브 클리어 시 단순 능력치 상승 위주였던 구버전 보상 구조에 전투 규칙을 바꾸는 전술 카드(이속·방어 감소, 피해 전이 등)와 고성능 전설 보상(전설 장비 확정·업그레이드 영구 할인 등)을 추가해 매 판 단기 빌드의 변수를 넓혔습니다. 또한 선택 기회를 넓히는 다시 뽑기(리롤)와, UI에 가려진 전장을 펼쳐 확인하는 선택창 접기 기능을 도입해 플레이 편의성을 개선했습니다.
                  </p>
                </div>
              </div>

              <div className="w-full rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 grid lg:grid-cols-[1.55fr_1fr] gap-6 items-center shadow-sm">
                <ZoomableImage
                  src="/images/gearandtower/scout-merchant.png"
                  alt="다음 웨이브 스카우트 배너, 방랑 상인, DPS 미터기"
                  onZoom={setZoomImage}
                />
                <div className="space-y-2">
                  <span className="inline-block text-[11px] font-bold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded">
                    전술 판단 &amp; 편의성 (v0.3.1)
                  </span>
                  <h3 className="text-lg font-bold text-gray-900">
                    웨이브 스카우트 · 방랑 상인 · 실시간 DPS 미터기
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    보상 화면 상단의 스카우트 배너로 다음 웨이브 적 속성과 심연 정수 지급을 예고하고, 하단의 방랑 상인으로 골드를 SP·타워 코스트·보호막·리롤 토큰과 교환할 수 있습니다. 우측 데미지 분석 패널에서는 타워별 누적 딜량과 점유율을 실시간 비교해 다음 빌드 판단에 활용할 수 있습니다.
                  </p>
                </div>
              </div>

              <div className="w-full rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 grid lg:grid-cols-[1.55fr_1fr] gap-6 items-center shadow-sm">
                <ZoomableImage
                  src="/images/gearandtower/constellation.png"
                  alt="4갈래 선택형 특성 트리"
                  onZoom={setZoomImage}
                />
                <div className="space-y-2">
                  <span className="inline-block text-[11px] font-bold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded">
                    장기 특성 축
                  </span>
                  <h3 className="text-lg font-bold text-gray-900">
                    4갈래 선택형 특성 트리
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    장비 강화가 기초 체급을 높여 준다면, 특성 트리(심연의 성좌)는 중앙 코어를 기점으로 4가지 방향성의 노드를 개방해 플레이 스타일을 결정하는 장기 성장 축입니다. 대기실의 영구 해금과 인게임 판당 투자를 연계하고, 전체 화면 드래그와 줌 제한을 적용해 조작 편의성을 높였습니다.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <hr className="border-gray-200/80" />

          {/* 06. 웨이브 구조와 도전 모드 */}
          <section id="plan-wave" className="scroll-mt-14 space-y-6">
            <header className="space-y-1">
              <span className="text-xs font-bold text-blue-600">06 / 웨이브와 도전 모드</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
                웨이브 구조와 도전 모드
              </h2>
            </header>

            <div className="space-y-5">
              <div className="w-full rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 grid lg:grid-cols-[1.55fr_1fr] gap-6 items-center shadow-sm">
                <ZoomableImage
                  src="/images/gearandtower/boss-hud.png"
                  alt="20웨이브 흑요석 패왕 보스전과 대형 체력바 · 좌상단 버프 HUD"
                  onZoom={setZoomImage}
                />
                <div className="space-y-2">
                  <span className="inline-block text-[11px] font-bold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded">
                    전투 / RPG 보스전 신설
                  </span>
                  <h3 className="text-lg font-bold text-gray-900">
                    20웨이브 테마 보스전 · 상단 대형 HP바 &amp; 좌상단 버프 HUD
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    5웨이브 단위로 네임드 몬스터가 등장하며(노말 10기 / 하드 20기), 20웨이브에는 초원·설원·사막·용암 테마별 보스전이 펼쳐집니다. 좌상단 버프 HUD(힘의 축복·토끼의 축복·솔로몬의 지혜·피의 계약서·전술 버프)와 상단 대형 보스 HP바를 통해 전투 중 핵심 버프와 보스 공략 상황을 한눈에 파악할 수 있습니다.
                  </p>
                </div>
              </div>

              <div className="w-full rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 grid lg:grid-cols-[1.55fr_1fr] gap-6 items-center shadow-sm">
                <ZoomableImage
                  src="/images/gearandtower/boss-shield-hud.png"
                  alt="흑요석 패왕 12% 보호막 스킬 예시"
                  onZoom={setZoomImage}
                />
                <div className="space-y-2">
                  <span className="inline-block text-[11px] font-bold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded">
                    보스 고유 스킬 (v0.3.1)
                  </span>
                  <h3 className="text-lg font-bold text-gray-900">
                    하드 · 도전 모드 테마 보스 고유 스킬
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    하드 및 도전 모드에서는 4개 지역 보스가 각기 다른 고유 스킬을 발동해 노말 모드와 차별화된 공략을 요구합니다. 초원 보스의 범위 타워 기절 포효, 설원 보스의 공격속도 감소 빙결 강타, 사막 보스의 사거리 감소 모래폭풍 소환, 그리고 예시 화면처럼 용암 보스 흑요석 패왕이 주기적으로 전개하는 최대 체력 12% 흑요석 보호막까지 지역별 기믹에 맞춘 배치가 필요합니다.
                  </p>
                </div>
              </div>

              <div className="w-full rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 space-y-5 shadow-sm">
                <div className="grid md:grid-cols-2 gap-4">
                  <ZoomableImage
                    src="/images/gearandtower/gate-difficulty-normal.png"
                    alt="성문 노말 난이도 마우스 오버 정보 카드"
                    caption="노말 난이도 마우스 오버 정보 카드"
                    onZoom={setZoomImage}
                  />
                  <ZoomableImage
                    src="/images/gearandtower/gate-difficulty-hard.png"
                    alt="성문 하드 난이도 마우스 오버 정보 카드"
                    caption="하드 난이도 마우스 오버 정보 카드"
                    onZoom={setZoomImage}
                  />
                </div>
                <div className="space-y-2">
                  <span className="inline-block text-[11px] font-bold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded">
                    난이도 재설계 · 성문 UI
                  </span>
                  <h3 className="text-lg font-bold text-gray-900">
                    8단계 난이도(노말·하드) 개편 및 마우스 오버 정보 카드
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    초원·설원·사막·용암 4개 지역을 노말(일반 50·네임드 10, 보스 스킬 비활성)과 하드(일반 100·네임드 20, 보스 스킬 활성, 최초 클리어 시 세트 조합법 지급) 총 8단계로 구성했습니다. 성문 출진 패널에서는 지역별 보스, 체력·방어 배율, 권장 장비 등급, 최초 클리어 보상을 마우스 오버로 바로 비교할 수 있습니다.
                  </p>
                </div>
              </div>

              <div className="w-full rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 grid lg:grid-cols-[1.55fr_1fr] gap-6 items-center shadow-sm">
                <ZoomableImage
                  src="/images/gearandtower/stage-clear.png"
                  alt="심연의 용암지대 하드 승리 결과 점수표"
                  onZoom={setZoomImage}
                />
                <div className="space-y-2">
                  <span className="inline-block text-[11px] font-bold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded">
                    1080p 결과 정산 (v0.3.1)
                  </span>
                  <h3 className="text-lg font-bold text-gray-900">
                    스테이지 결과 점수표 및 보상·재화 자동 정산
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    클리어 시 1080p 전용 결과 오버레이에서 클리어 난이도, 남은 체력, 처치 수, 최종 점수와 함께 드롭 장비(중복 시 심연의 가루 자동 변환) 및 심연의 주화 보상 내역을 즉시 확인할 수 있습니다.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <hr className="border-gray-200/80" />

          {/* 07. 튜토리얼 개선 */}
          <section id="plan-tutorial" className="scroll-mt-14 space-y-6">
            <header className="space-y-1">
              <span className="text-xs font-bold text-blue-600">07 / 튜토리얼 개선</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
                튜토리얼 개선
              </h2>
            </header>

            <div className="space-y-5">
              <div className="w-full rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 grid lg:grid-cols-[1.55fr_1fr] gap-6 items-center shadow-sm">
                <ZoomableImage
                  src="/images/gearandtower/tutorial-combat.png"
                  alt="실전 연계 3웨이브 전투 튜토리얼"
                  onZoom={setZoomImage}
                />
                <div className="space-y-2">
                  <span className="inline-block text-[11px] font-bold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded">
                    전투 튜토리얼 (v0.3.1)
                  </span>
                  <h3 className="text-lg font-bold text-gray-900">
                    실전 연계 3웨이브 전투 튜토리얼
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    단순 텍스트 나열 대신 타워 배치, 강화, 웨이브 보상, 성좌 코어 공명, 보스전 등 핵심 시스템을 실제 게임 이벤트와 연결해 단계별로 익히도록 개편했습니다. 강조 스포트라이트로 시선을 집중시키고 하단 UI 접기, 맵 확대·이동, 데미지 미터기까지 자연스럽게 학습할 수 있습니다.
                  </p>
                </div>
              </div>

              <div className="w-full rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 grid lg:grid-cols-[1.55fr_1fr] gap-6 items-center shadow-sm">
                <ZoomableImage
                  src="/images/gearandtower/tutorial-waitingroom.png"
                  alt="8단계 대기실 거점 안내 투어"
                  onZoom={setZoomImage}
                />
                <div className="space-y-2">
                  <span className="inline-block text-[11px] font-bold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded">
                    대기실 튜토리얼 (v0.3.1)
                  </span>
                  <h3 className="text-lg font-bold text-gray-900">
                    8단계 대기실 거점 안내 투어
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    전투 튜토리얼을 마치면 대기실로 이동해 상단 2종 재화와 무기고, 훈련소, 상점, 도감, 성좌 제단, 성문을 순서대로 안내하는 8단계 투어가 이어집니다. 무기고와 성좌 직접 조작 실습을 함께 구성해 새로 추가된 성장 시스템을 부담 없이 익힐 수 있도록 설계했습니다.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 하단 탭 전환 배너 */}
          <div className="p-6 bg-gradient-to-r from-blue-50/70 to-indigo-50/40 border border-blue-200/80 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="font-bold text-gray-900 text-sm sm:text-base">
                코드 아키텍처와 엑셀 및 다국어 자동화 구조가 궁금하신가요?
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 mt-1">
                대형 스크립트 분할, 전투 이벤트 구조, 엑셀 데이터 동기화 및 한국어와 영어 지원 구조를 확인할 수 있습니다.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                handleTabChange("automation");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold rounded-xl transition shrink-0 shadow-sm cursor-pointer"
            >
              기술서 (코드 및 데이터)로 이동 -&gt;
            </button>
          </div>
        </article>
      )}

      {/* =================================================================== */}
      {/* TAB 2: 기술서 (코드 · 데이터)                                          */}
      {/* =================================================================== */}
      {activeTab === "automation" && (
        <article className="space-y-16">
          {/* 기술 핵심 요약 */}
          <section className="p-6 rounded-2xl bg-gray-50 border border-gray-200 space-y-4">
            <div className="flex items-center justify-between border-b border-gray-200 pb-3">
              <h3 className="font-bold text-gray-900 text-base sm:text-lg">기술 핵심 요약</h3>
              <span className="text-xs font-semibold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full border border-blue-200">
                클라이언트 구조 &amp; 데이터 파이프라인
              </span>
            </div>
            <div className="grid sm:grid-cols-2 gap-4 pt-1">
              <div className="p-4 sm:p-5 rounded-xl bg-white border border-gray-200 space-y-1.5">
                <span className="text-sm sm:text-base font-bold text-gray-900 block">대형 스크립트 분할</span>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  인스펙터 참조(GUID)를 유지한 채 비대해진 UI와 전투 코드를 역할별 분리
                </p>
              </div>
              <div className="p-4 sm:p-5 rounded-xl bg-white border border-gray-200 space-y-1.5">
                <span className="text-sm sm:text-base font-bold text-gray-900 block">전투 이벤트와 연산 최적화</span>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  조건문을 제거해 이벤트와 효과 모듈을 독립 연결하고 비활성 컴포넌트 연산 중단
                </p>
              </div>
              <div className="p-4 sm:p-5 rounded-xl bg-white border border-gray-200 space-y-1.5">
                <span className="text-sm sm:text-base font-bold text-gray-900 block">전투 상태 안정화 · 세이브 보안</span>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  공격 코루틴 중복 차단, 세이브 암호화·자동 백업, 튜토리얼 격리 및 배경음 볼륨 균일화 구축
                </p>
              </div>
              <div className="p-4 sm:p-5 rounded-xl bg-white border border-gray-200 space-y-1.5">
                <span className="text-sm sm:text-base font-bold text-gray-900 block">엑셀 연동 &amp; 실시간 다국어 지원</span>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  통합 엑셀 자동 동기화 및 한국어와 영어 전환과 누락 점검 구축
                </p>
              </div>
            </div>
          </section>

          {/* 미니 목차 */}
          <div className="flex flex-wrap items-center gap-2 pb-2 border-b border-gray-200/70 text-xs sm:text-[13px]">
            <span className="font-bold text-gray-400 mr-1 text-[11px] uppercase tracking-wider">목차</span>
            {techToc.map((item, idx) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gray-100 hover:bg-blue-50 hover:text-blue-600 text-gray-700 transition font-medium"
              >
                <span className="text-[10px] font-bold text-blue-500">0{idx + 1}</span>
                <span>{item.tag}</span>
              </a>
            ))}
          </div>

          {/* 01. 대형 스크립트 분할 */}
          <section id="tech-split" className="scroll-mt-14 space-y-4">
            <header className="space-y-1">
              <span className="text-xs font-bold text-blue-600">01 / 대형 스크립트 분리</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
                대형 스크립트 역할 분할
              </h2>
              <p className="text-sm text-gray-600">
                인스펙터 직렬화 참조(GUID)를 유지한 채 도감, 훈련소, 대기실, 특성 트리, 타워, 보상 등 비대해진 스크립트(전체 219개 `.cs` 규모)를 역할별 파일(partial class)로 분리했습니다.
              </p>
            </header>

            <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
              <table className="w-full text-left text-xs sm:text-sm divide-y divide-gray-200">
                <thead className="bg-gray-50 text-gray-700 font-semibold">
                  <tr>
                    <th className="py-3 px-4">대상 모듈</th>
                    <th className="py-3 px-4">개편 전 (v0.2.4)</th>
                    <th className="py-3 px-4">개편 후 (v0.3.1)</th>
                    <th className="py-3 px-4">세부 파일 구성</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 bg-white">
                  {moduleSplits.map((row) => (
                    <tr key={row.name}>
                      <td className="py-3 px-4 font-bold text-gray-900">{row.name}</td>
                      <td className="py-3 px-4 text-gray-600">{row.before}</td>
                      <td className="py-3 px-4 font-semibold text-blue-700">{row.after}</td>
                      <td className="py-3 px-4 text-gray-600">{row.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <hr className="border-gray-200/80" />

          {/* 02. 이벤트 분리 & 최적화 (전체 가로폭 세로 배치) */}
          <section id="tech-trigger" className="scroll-mt-14 space-y-6">
            <header className="space-y-1">
              <span className="text-xs font-bold text-blue-600">02 / 전투 이벤트와 최적화</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
                전투 이벤트와 연산 최적화
              </h2>
            </header>

            <div className="space-y-4">
              <div className="w-full p-6 rounded-2xl bg-gray-50 border border-gray-200 space-y-2.5 shadow-sm">
                <h3 className="text-lg font-bold text-gray-900">
                  전투 이벤트 분리 구조 (CombatTriggerManager)
                </h3>
                <p className="text-sm text-gray-700 leading-relaxed">
                  전투 코드 곳곳에 흩어져 있던 조건문을 해체하고 <strong>CombatTriggerManager</strong>(16종 이벤트)와 <strong>TriggerEffectRegistry</strong>(특성 및 전술 독립 효과 모듈 19종) 구조로 전환해, 기존 전투 코드를 수정하지 않고 신규 효과를 추가할 수 있도록 개선했습니다.
                </p>
              </div>

              <div className="w-full p-6 rounded-2xl bg-gray-50 border border-gray-200 space-y-2.5 shadow-sm">
                <h3 className="text-lg font-bold text-gray-900">
                  연산 분리 및 프레임 부하 감소
                </h3>
                <p className="text-sm text-gray-700 leading-relaxed">
                  발사 시점 스탯을 불변 구조체(<strong>AttackPayload</strong>)로 전달해 타워 파괴 후 참조 오류를 차단하고, 합연산 버킷과 독립 곱연산을 분리(<strong>DamageCalculator</strong>)했습니다. 또한 비활성 오라와 전술 버프 컴포넌트는 대기 상태에서 업데이트를 중단(<code className="font-mono text-xs">enabled = false</code>)해 불필요한 프레임 부하를 제거했습니다.
                </p>
              </div>

              <div className="w-full p-6 rounded-2xl bg-gray-50 border border-gray-200 space-y-2.5 shadow-sm">
                <h3 className="text-lg font-bold text-gray-900">
                  타워 공격 코루틴 중복 차단과 타겟 소실 처리
                </h3>
                <p className="text-sm text-gray-700 leading-relaxed">
                  <code className="font-mono text-xs">ChangeState()</code>가 빠르게 재호출될 때 이전 공격 코루틴이 겹쳐 비정상 속도로 연타되던 문제를 상태 전환 횟수(<code className="font-mono text-xs">_stateGeneration</code>) 비교 로직(<code className="font-mono text-xs">RunStateCoroutine</code>)으로 원천 차단했습니다. 또한 공격 선딜(<code className="font-mono text-xs">AttackHitRatio</code>) 중 광역 타워 처치 등으로 단일 타워의 대상이 사라지면 즉시 최선두 적(<code className="font-mono text-xs">CurrentWaypointIndex</code>)을 재탐색·회전하거나 탐색 상태로 조기 복귀해 타겟 소실 문제를 해결했고, <code className="font-mono text-xs">TransparencySortMode.CustomAxis (0, 1, 0)</code>으로 Y축 타워 겹침 순서를 교정했습니다.
                </p>
              </div>

              <div className="w-full p-6 rounded-2xl bg-gray-50 border border-gray-200 space-y-2.5 shadow-sm">
                <h3 className="text-lg font-bold text-gray-900">
                  세이브 암호화 · 자동 백업 및 튜토리얼 격리
                </h3>
                <p className="text-sm text-gray-700 leading-relaxed">
                  <strong>SaveFileUtility</strong>에 AES-256-CBC 암호화 및 HMAC-SHA256 위변조 검증, 임시 파일 교체 방식의 안전한 저장, 최근 5개 자동 백업·복구를 적용하고 계정 설정(<code className="font-mono text-xs">options.json</code>)과 기기 화면 설정(<code className="font-mono text-xs">local/deviceOptions.json</code>)을 분리했습니다. 튜토리얼 세션은 <code className="font-mono text-xs">IsTutorialSession</code>과 <code className="font-mono text-xs">IsTutorialEquipmentBypass</code>로 대기실 난이도·장착 장비·커스텀 덱 영향이 섞이지 않도록 완전히 격리했습니다.
                </p>
              </div>

              <div className="w-full p-6 rounded-2xl bg-gray-50 border border-gray-200 space-y-2.5 shadow-sm">
                <h3 className="text-lg font-bold text-gray-900">
                  전투 · UI 편의성 개선 및 배경음 볼륨 균일화
                </h3>
                <p className="text-sm text-gray-700 leading-relaxed">
                  <strong>InGameDamageMeter</strong>를 <code className="font-mono text-xs">EnemyHP.TakeDamage</code> 단일 집계로 일원화하고, 인게임 성좌도 비활성 그래프 사전 예열(<code className="font-mono text-xs">PrewarmStarChartInGameCoroutine</code>)로 첫 오픈 지연과 레이어 겹침을 해소했습니다. <strong>NumberFormatter</strong>에서 보유 골드(0~9,999G 정수·이상 내림)와 업그레이드 비용(10,000G+ 올림) 표기 기준을 분리해 비교 오차를 없애고, 12종 배경음의 실제 음량을 측정해 기준 볼륨 테이블(<strong>BgmNormalizedVolumes</strong>)로 장면 간 소리 편차를 통일했습니다.
                </p>
              </div>
            </div>
          </section>

          <hr className="border-gray-200/80" />

          {/* 03. 엑셀 연동과 다국어 지원 */}
          <section id="tech-excel" className="scroll-mt-14 space-y-6">
            <header className="space-y-1">
              <span className="text-xs font-bold text-blue-600">03 / 엑셀 연동과 다국어 지원</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
                엑셀 연동과 실시간 다국어 지원
              </h2>
              <p className="text-sm text-gray-600">
                밸런스 수치와 장비, 몬스터, 특성, 번역 데이터를 MasterGameData.xlsx에서 통합 관리하며, 저장 시 파이썬 스크립트와 에디터 감시기가 JSON 및 유니티 에셋에 자동 반영합니다.
              </p>
            </header>

            <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
              <table className="w-full text-left text-xs sm:text-sm divide-y divide-gray-200">
                <thead className="bg-gray-50 text-gray-700 font-semibold">
                  <tr>
                    <th className="py-3 px-4">엑셀 시트명</th>
                    <th className="py-3 px-4 text-center">데이터 규모</th>
                    <th className="py-3 px-4">자동 반영 대상</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 bg-white">
                  {excelSheets.map((item) => (
                    <tr key={item.sheet}>
                      <td className="py-2.5 px-4 font-bold text-gray-900">{item.sheet}</td>
                      <td className="py-2.5 px-4 text-center text-blue-700 font-medium">{item.rows}</td>
                      <td className="py-2.5 px-4 text-xs text-gray-600">{item.target}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="space-y-4">
              <div className="w-full p-5 rounded-2xl bg-gray-50 border border-gray-200 space-y-2 shadow-sm">
                <div className="text-xs font-bold text-blue-600">LocalizationManager · 단일 원천화</div>
                <h3 className="text-base font-bold text-gray-900">실시간 언어 전환 및 C# 텍스트 하드코딩 제거</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  통합 번역 테이블(1,249키)을 기반으로 재시작 없이 한국어·영어를 즉시 전환합니다. 몬스터 도감(MonsterCodexCatalog), 웨이브 보상, 전술 버프, 튜토리얼, 무기고·훈련소·성좌도 등 모든 런타임 UI 문구를 코드에서 분리해 MasterGameData.xlsx로 통합했습니다.
                </p>
              </div>
              <div className="w-full p-5 rounded-2xl bg-gray-50 border border-gray-200 space-y-2 shadow-sm">
                <div className="text-xs font-bold text-blue-600">UI와 폰트 규격</div>
                <h3 className="text-base font-bold text-gray-900">영문 레이아웃 및 픽셀 폰트 규격화</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  영문 전환 시 단어 길이 차이로 발생하는 넘침을 막기 위해 버튼과 툴팁 여백을 확보하고, 픽셀 폰트(Galmuri) 정수 크기 규칙을 통일했습니다.
                </p>
              </div>
              <div className="w-full p-5 rounded-2xl bg-gray-50 border border-gray-200 space-y-2 shadow-sm">
                <div className="text-xs font-bold text-blue-600">자동 점검 스크립트</div>
                <h3 className="text-base font-bold text-gray-900">미번역 텍스트 누락 점검</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  씬과 프리팹 내 UI 텍스트 컴포넌트의 번역 키 연결 여부와 테이블 공백을 파이썬 스크립트로 자동 점검해 누락을 방지했습니다.
                </p>
              </div>
              <div className="w-full p-5 rounded-2xl bg-gray-50 border border-gray-200 space-y-2 shadow-sm">
                <div className="text-xs font-bold text-blue-600">GameJsonDatabase · RuntimeAssetRegistry</div>
                <h3 className="text-base font-bold text-gray-900">빌드 데이터 패킹 · 동적 에셋 레지스트리 및 변조 방지</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  마스터 JSON 7종과 플랫폼 설정을 GameJsonDatabase에 통합 패킹해 평문 JSON 노출을 차단하고, 킹 슬라임 분열체·피라미드 거상 모래폭풍 등 런타임 동적 보스 소환 프리팹도 RuntimeAssetRegistry로 직접 참조해 릴리스 빌드 누락을 방지했습니다.
                </p>
              </div>
            </div>
          </section>

          <hr className="border-gray-200/80" />

          {/* 07. 튜토리얼 개선 */}
          <section id="plan-tutorial" className="scroll-mt-14 space-y-6">
            <header className="space-y-1">
              <span className="text-xs font-bold text-blue-600">07 / 튜토리얼 개선</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
                튜토리얼 개선
              </h2>
            </header>

            <div className="space-y-5">
              <div className="w-full rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 grid lg:grid-cols-[1.55fr_1fr] gap-6 items-center shadow-sm">
                <ZoomableImage
                  src="/images/gearandtower/tutorial-combat.png"
                  alt="실전 연계 3웨이브 전투 튜토리얼"
                  onZoom={setZoomImage}
                />
                <div className="space-y-2">
                  <span className="inline-block text-[11px] font-bold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded">
                    전투 튜토리얼 (v0.3.1)
                  </span>
                  <h3 className="text-lg font-bold text-gray-900">
                    실전 연계 3웨이브 전투 튜토리얼
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    단순 텍스트 나열 대신 타워 배치, 강화, 웨이브 보상, 성좌 코어 공명, 보스전 등 핵심 시스템을 실제 게임 이벤트와 연결해 단계별로 익히도록 개편했습니다. 강조 스포트라이트로 시선을 집중시키고 하단 UI 접기, 맵 확대·이동, 데미지 미터기까지 자연스럽게 학습할 수 있습니다.
                  </p>
                </div>
              </div>

              <div className="w-full rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 grid lg:grid-cols-[1.55fr_1fr] gap-6 items-center shadow-sm">
                <ZoomableImage
                  src="/images/gearandtower/tutorial-waitingroom.png"
                  alt="8단계 대기실 거점 안내 투어"
                  onZoom={setZoomImage}
                />
                <div className="space-y-2">
                  <span className="inline-block text-[11px] font-bold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded">
                    대기실 튜토리얼 (v0.3.1)
                  </span>
                  <h3 className="text-lg font-bold text-gray-900">
                    8단계 대기실 거점 안내 투어
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    전투 튜토리얼을 마치면 대기실로 이동해 상단 2종 재화와 무기고, 훈련소, 상점, 도감, 성좌 제단, 성문을 순서대로 안내하는 8단계 투어가 이어집니다. 무기고와 성좌 직접 조작 실습을 함께 구성해 새로 추가된 성장 시스템을 부담 없이 익힐 수 있도록 설계했습니다.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 하단 탭 전환 배너 */}
          <div className="p-6 bg-gradient-to-r from-blue-50/70 to-indigo-50/40 border border-blue-200/80 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="font-bold text-gray-900 text-sm sm:text-base">
                밸런싱 문제 해결 과정과 출시 준비 현황이 궁금하신가요?
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 mt-1">
                테스트 기반 밸런스 조정 사례, 에디터 안정성 규칙 및 스팀 출시 마무리 현황을 확인할 수 있습니다.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                handleTabChange("governance");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold rounded-xl transition shrink-0 shadow-sm cursor-pointer"
            >
              개발일지 (밸런싱 및 출시)로 이동 -&gt;
            </button>
          </div>
        </article>
      )}

      {/* =================================================================== */}
      {/* TAB 3: 개발일지 (밸런싱 · 출시)                                        */}
      {/* =================================================================== */}
      {activeTab === "governance" && (
        <article className="space-y-16">
          {/* 요약 박스 */}
          <section className="p-6 rounded-2xl bg-gray-50 border border-gray-200 space-y-4">
            <div className="flex items-center justify-between border-b border-gray-200 pb-3">
              <h3 className="font-bold text-gray-900 text-base sm:text-lg">밸런싱 &amp; 개발 기록 요약</h3>
              <span className="text-xs font-semibold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full border border-blue-200">
                문제 해결 &amp; 출시 준비
              </span>
            </div>
            <div className="grid md:grid-cols-3 gap-4 pt-1">
              <div className="p-4 sm:p-5 rounded-xl bg-white border border-gray-200 space-y-1.5">
                <span className="text-sm sm:text-base font-bold text-gray-900 block">수식 · 실플레이 기반 밸런스 교정</span>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  보스 연속 기절, 중장갑 유효 체력 폭증, 홀/짝 저항 폐지 및 스킬 고관통화 등 다각도 튜닝
                </p>
              </div>
              <div className="p-4 sm:p-5 rounded-xl bg-white border border-gray-200 space-y-1.5">
                <span className="text-sm sm:text-base font-bold text-gray-900 block">전투 버그 · UX · 데이터화 개선</span>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  공격 코루틴 중첩과 2차 타겟 소실 해결, 골드 표기·랜덤 타워 보상 개선 및 번역 데이터화
                </p>
              </div>
              <div className="p-4 sm:p-5 rounded-xl bg-white border border-gray-200 space-y-1.5">
                <span className="text-sm sm:text-base font-bold text-gray-900 block">스팀 출시 막바지 점검</span>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  에디터 클린 컴파일·전수 검증 완료 후 실 SDK 연동 및 정식 빌드 완주 QA 대기
                </p>
              </div>
            </div>
          </section>

          {/* 미니 목차 */}
          <div className="flex flex-wrap items-center gap-2 pb-2 border-b border-gray-200/70 text-xs sm:text-[13px]">
            <span className="font-bold text-gray-400 mr-1 text-[11px] uppercase tracking-wider">목차</span>
            {devlogToc.map((item, idx) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gray-100 hover:bg-blue-50 hover:text-blue-600 text-gray-700 transition font-medium"
              >
                <span className="text-[10px] font-bold text-blue-500">0{idx + 1}</span>
                <span>{item.tag}</span>
              </a>
            ))}
          </div>

          {/* 01. 테스트 기반 밸런스 · 문제 해결 */}
          <section id="log-balance" className="scroll-mt-14 space-y-6">
            <header className="space-y-1">
              <span className="text-xs font-bold text-blue-600">01 / 밸런스 문제 해결</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
                테스트 기반 밸런스 · 문제 해결
              </h2>
            </header>

            <div className="space-y-4">
              <div className="w-full p-6 rounded-2xl border border-gray-200 bg-white space-y-3 shadow-sm">
                <h3 className="text-base font-bold text-gray-900">
                  다수 타워 배치 시 보스 연속 기절 해결
                </h3>
                <div className="space-y-2 text-sm">
                  <p className="text-gray-600 leading-relaxed">
                    <span className="font-bold text-rose-600 mr-2">[문제]</span>
                    타워가 많이 쌓일수록 타격 확률 기반 기절이 면역 해제 직후 다시 걸려 보스와 네임드 몬스터가 사실상 계속 멈추는 문제를 확인했습니다.
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    <span className="font-bold text-blue-700 mr-2">[해결]</span>
                    타워 수와 무관하게 4.5초마다 무작위 적 3기에게만 기절이 발동되는 고정 주기 방식으로 개편하고, 보스 상태이상 면역과 네임드 50% 저항 규칙을 통일했습니다.
                  </p>
                </div>
              </div>

              <div className="w-full p-6 rounded-2xl border border-gray-200 bg-white space-y-3 shadow-sm">
                <h3 className="text-base font-bold text-gray-900">
                  초반 난이도 불균형 조정
                </h3>
                <div className="space-y-2 text-sm">
                  <p className="text-gray-600 leading-relaxed">
                    <span className="font-bold text-rose-600 mr-2">[문제]</span>
                    무장비 노말(푸른 초원) 테스트에서 전설 장비 확정·업그레이드 영구 할인 같은 고성능 전설 보상과 초반 자원이 겹쳐 후반까지 과도하게 쉽게 풀리는 현상을 발견했습니다.
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    <span className="font-bold text-blue-700 mr-2">[해결]</span>
                    단일 보상을 과도하게 하향하는 대신 전설 보상 판당 1회 제한, 특성 트리 및 전술 수치 보정, 초반 웨이브 자원(100-&gt;80), 보스 체력 배율(3.5x-&gt;4.8x)을 나누어 조정했습니다.
                  </p>
                </div>
              </div>

              <div className="w-full p-6 rounded-2xl border border-gray-200 bg-white space-y-3 shadow-sm">
                <h3 className="text-base font-bold text-gray-900">
                  초반 체력 곡선과 훈련소 계산 보정
                </h3>
                <div className="space-y-2 text-sm">
                  <p className="text-gray-600 leading-relaxed">
                    <span className="font-bold text-rose-600 mr-2">[문제]</span>
                    초반 웨이브 몬스터가 한 방에 처치되어 장비 성장 체감이 낮아지고, 훈련소 DPS 계산에서 창술사(4타겟), 궁수(광역), 마법사(공속 비례 타격) 특성이 빠져 있었습니다.
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    <span className="font-bold text-blue-700 mr-2">[해결]</span>
                    초반 비-원샷 체력 곡선과 도전 모드 20웨이브 단위 계단식 상승 곡선을 적용하고, 훈련소 계산식에 타워별 다중 타격과 타격 빈도 공식을 반영했습니다.
                  </p>
                </div>
              </div>

              <div className="w-full p-6 rounded-2xl border border-gray-200 bg-white space-y-3 shadow-sm">
                <h3 className="text-base font-bold text-gray-900">
                  중장갑 유효 체력 폭증과 웨이브 리젠 압박 정상화
                </h3>
                <div className="space-y-2 text-sm">
                  <p className="text-gray-600 leading-relaxed">
                    <span className="font-bold text-rose-600 mr-2">[문제]</span>
                    비보스 몬스터 방어력(PDef/MDef) 계산에 <code className="font-mono text-xs">sp_ratio</code>가 이중 곱셈되고 체력 속도 보정이 과도해 용암 하드 등 중장갑 몬스터의 유효 체력이 제곱 수준으로 폭증했으며, 일반 웨이브 스폰 간격까지 촘촘해 후반 난이도가 클리어 불가능 수준으로 치솟았습니다.
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    <span className="font-bold text-blue-700 mr-2">[해결]</span>
                    <code className="font-mono text-xs">sync_master_data.py</code>에서 방어력 이중 속도 보정을 제거하고 체력 속도 보정을 완화(<code className="font-mono text-xs">(1.5 / speed)^0.40</code>, 상한 1.05x)했으며, 4대 중장갑 체력 비중·스테이지 배율(용암 하드 10.0x→7.5x)·일반 스폰 간격(노말 0.60s / 하드 0.48s)을 함께 재조정했습니다.
                  </p>
                </div>
              </div>

              <div className="w-full p-6 rounded-2xl border border-gray-200 bg-white space-y-3 shadow-sm">
                <h3 className="text-base font-bold text-gray-900">
                  홀/짝 고정 저항 폐지 · 스킬 고관통화 · 사제 스플래시 개편
                </h3>
                <div className="space-y-2 text-sm">
                  <p className="text-gray-600 leading-relaxed">
                    <span className="font-bold text-rose-600 mr-2">[문제]</span>
                    홀수·짝수 웨이브별 기계적 방어 배율은 공략 직관성이 떨어졌고, 공격 스킬(화살비·벼락폭풍)과 창술사/감속 유틸 스킬은 후반 고방어 적에게 체감 위력이 부족했습니다. 또한 사제 타워는 느린 공속과 좁은 범위 탓에 100기 웨이브에서 방깎 시너지를 제대로 전파하지 못했습니다.
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    <span className="font-bold text-blue-700 mr-2">[해결]</span>
                    홀/짝 저항을 폐지하고 몬스터 20종 고유 물·마방 개성과 다음 웨이브 스카우트 예고로 전환했습니다. 화살비·벼락폭풍에는 스킬 고유 방어 무시 60% + 고정 관통 150 + 등급별 최대 체력 비례 저점을, 봉인의 창·감속 타워에는 보스 포함 방깎 -30%·취약 +15%를 부여했으며, 사제 타워는 공속 상향(45→55)과 2.8타일 반경 최대 5기 70% 스플래시(3.5s 방깎 전파)로 개편했습니다.
                  </p>
                </div>
              </div>

              <div className="w-full p-6 rounded-2xl border border-gray-200 bg-white space-y-3 shadow-sm">
                <h3 className="text-base font-bold text-gray-900">
                  타워 공격 코루틴 중첩 수정과 2차 타겟 소실 문제 해결
                </h3>
                <div className="space-y-2 text-sm">
                  <p className="text-gray-600 leading-relaxed">
                    <span className="font-bold text-rose-600 mr-2">[문제]</span>
                    상태 전환이 겹치며 타워 공격 코루틴이 중복 실행되던 비정상 연타 버그를 막은 뒤, 이번에는 광역 타워가 적을 처치하는 타이밍에 단일 타워가 선딜 중 대상을 잃고 실제 타격 없이 공격 모션만 반복하는 2차 타겟 소실 문제가 나타났습니다.
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    <span className="font-bold text-blue-700 mr-2">[해결]</span>
                    1차로 상태 전환 횟수(<code className="font-mono text-xs">_stateGeneration</code>)를 확인해 이전 코루틴이 중복 실행되지 않도록 차단하고, 이어서 <code className="font-mono text-xs">ExecuteAttackTiming()</code> 선딜 직후 단일 타워의 대상이 사망·이탈했을 경우 즉시 최선두 적을 재탐색·회전해 타격하거나 유효 대상이 없으면 후딜 없이 탐색 상태로 조기 복귀하도록 수정했습니다.
                  </p>
                </div>
              </div>

              <div className="w-full p-6 rounded-2xl border border-gray-200 bg-white space-y-3 shadow-sm">
                <h3 className="text-base font-bold text-gray-900">
                  골드 표기 개선, 장신구 리워크 및 랜덤 타워 보상 배치 개선
                </h3>
                <div className="space-y-2 text-sm">
                  <p className="text-gray-600 leading-relaxed">
                    <span className="font-bold text-rose-600 mr-2">[문제]</span>
                    보유 골드가 <code className="font-mono text-xs">1K</code> 단위로 버림 축약되어 업그레이드 비용과 비교하기 어려웠고, 피의 계약서·토끼의 징표·과부하 코어 등 일부 장신구는 선택 가치가 낮았습니다. 또한 웨이브 랜덤 타워 보상(106)이 외곽이나 경로와 먼 임의 타일에 생성돼 기대값이 지나치게 낮았습니다.
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    <span className="font-bold text-blue-700 mr-2">[해결]</span>
                    9,999G까지 정수로 표기하고 10,000G 이상은 보유 골드 내림·업그레이드 비용 올림으로 분리했으며 전 구간 선형 골드·비용 곡선을 적용했습니다. 피의 계약서는 체력 15% 대가 사용형 버프·자원 장신구로, 토끼의 징표는 전용 보상 풀 2장 선택형으로, 과부하 코어는 SP 순환·스킬 특화 장신구로 리워크했고, 랜덤 타워 보상은 외곽 장식 타일을 제외한 뒤 경로 1~2타일 인접 빈 타일에 우선 배치하도록 개선했습니다.
                  </p>
                </div>
              </div>

              <div className="w-full p-6 rounded-2xl border border-gray-200 bg-white space-y-3 shadow-sm">
                <h3 className="text-base font-bold text-gray-900">
                  UI · 도감 텍스트의 하드코딩 제거 및 번역 데이터화
                </h3>
                <div className="space-y-2 text-sm">
                  <p className="text-gray-600 leading-relaxed">
                    <span className="font-bold text-rose-600 mr-2">[문제]</span>
                    기능을 빠르게 확장하는 과정에서 몬스터 도감(<code className="font-mono text-xs">MonsterCodexCatalog</code>), 웨이브 보상, 튜토리얼, 무기고·훈련소 등 다수 스크립트 내부에 한국어·영어 문구가 하드코딩되어 있어 언어 전환 시 누락이 발생하고 문구 수정 때마다 코드를 열어야 하는 유지보수 문제가 있었습니다.
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    <span className="font-bold text-blue-700 mr-2">[해결]</span>
                    50여 스크립트와 도감 데이터에 흩어져 있던 런타임 UI 문구를 코드에서 분리해 <code className="font-mono text-xs">MasterGameData.xlsx</code>(1,249키) 기반 테이블로 전면 데이터화했습니다. 스크립트는 키 조회(<code className="font-mono text-xs">LocalizationManager</code>)로 문구를 바인딩하는 구조로 통일해 한/영 실시간 전환과 유지보수 효율을 함께 확보했습니다.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <hr className="border-gray-200/80" />

          {/* 02. 에디터와 모듈 안정성 규칙 */}
          <section id="log-workflow" className="scroll-mt-14 space-y-6">
            <header className="space-y-1">
              <span className="text-xs font-bold text-blue-600">02 / 에디터와 모듈 규칙</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
                에디터와 모듈 안정성 규칙
              </h2>
            </header>

            <div className="space-y-4">
              <div className="w-full p-6 rounded-2xl bg-gray-50 border border-gray-200 space-y-2 shadow-sm">
                <h3 className="text-base font-bold text-gray-900">
                  씬과 프리팹 참조 손상 차단
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  유니티 씬이나 프리팹 파일을 텍스트로 직접 수정할 때 인스펙터 참조가 깨지는 문제를 겪은 뒤, 에디터 조작은 Unity MCP를 경유하고 코드 분할은 메타 GUID를 유지하는 방식으로 고정했습니다.
                </p>
              </div>

              <div className="w-full p-6 rounded-2xl bg-gray-50 border border-gray-200 space-y-2 shadow-sm">
                <h3 className="text-base font-bold text-gray-900">
                  신규 기능의 독립 모듈 분리
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  유랑상인이나 도감, 훈련소 같은 신규 시스템을 기존 보상 스크립트에 덧붙이지 않고 독립 모듈로 분리해 기능 추가 시 기존 루프와 충돌하지 않도록 설계했습니다.
                </p>
              </div>
            </div>
          </section>

          <hr className="border-gray-200/80" />

          {/* 03. 스팀 출시 준비 현황 */}
          <section id="log-status" className="scroll-mt-14 space-y-6">
            <header className="space-y-1">
              <span className="text-xs font-bold text-blue-600">03 / 출시 준비 현황</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
                스팀 출시 준비 현황
              </h2>
            </header>

            <div className="space-y-4 text-sm">
              <div className="w-full p-6 rounded-2xl bg-gray-50 border border-gray-200 space-y-2.5 shadow-sm">
                <div className="font-bold text-blue-700">[구현 및 에디터 검증 완료]</div>
                <ul className="list-disc pl-5 space-y-1.5 text-gray-700 leading-relaxed">
                  <li>전투 및 특성 3웨이브 튜토리얼과 대기실 8단계 안내 투어 연결 완료</li>
                  <li>대장간 장비 강화, 확장성 기반 선택형 타워 덱, 12종 2축 세트 장비 및 하드 조합법 해금 완료</li>
                  <li>보스 대형 체력 바와 실드 바, 전술 버프 화면, 세트 도감 및 몬스터 도감 완료</li>
                  <li>장신구 특수 효과 각인, 세이브 암호화·자동 백업, 12종 배경음 볼륨 균일화 완료</li>
                  <li>훈련소 DPS 측정기, 1,249키 엑셀 기반 한영 실시간 전환, 번역 데이터화 및 콘솔 0에러·클린 빌드 달성</li>
                </ul>
              </div>

              <div className="w-full p-6 rounded-2xl bg-gray-50 border border-gray-200 space-y-2.5 shadow-sm">
                <div className="font-bold text-amber-700">[기획 의도에 따른 보류]</div>
                <ul className="list-disc pl-5 space-y-1.5 text-gray-700 leading-relaxed">
                  <li><strong>수동 장비 분해 UI:</strong> 중복 획득 시 심연의 가루 자동 환급으로 대체</li>
                  <li><strong>확정 장비 제작 UI:</strong> 파밍 재미 유지를 위해 내부 로직만 두고 미노출</li>
                  <li><strong>보스 대사 컷신:</strong> 출시 필수 요소가 아니므로 씬 미배치 유지</li>
                  <li><strong>신규 모험가 타워 5종:</strong> 출시 이후 확장 로드맵으로 분류</li>
                </ul>
              </div>

              <div className="w-full p-6 rounded-2xl bg-gray-50 border border-gray-200 space-y-2.5 shadow-sm">
                <div className="font-bold text-rose-700">[출시 전 마무리 항목]</div>
                <ul className="list-disc pl-5 space-y-1.5 text-gray-700 leading-relaxed">
                  <li><strong>Steamworks 실제 SDK 연동:</strong> 신분증 심사 완료 후 모의 모드 교체 예정</li>
                  <li><strong>실행 파일(.exe) 추출:</strong> 에디터 클린 컴파일 이후 정식 빌드 생성 예정</li>
                  <li><strong>완주 QA 점검:</strong> 추출된 빌드 기준 최종 난이도·보상 완주 테스트</li>
                </ul>
              </div>
            </div>
          </section>
        </article>
      )}

      {/* =================================================================== */}
      {/* TAB 4: v0.4.0 업데이트                                                */}
      {/* =================================================================== */}
      {activeTab === "v04" && <GearAndTowerV04 onZoom={setZoomImage} />}

      {zoomImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={zoomImage.alt}
          onClick={() => setZoomImage(null)}
        >
          <div
            className="relative max-w-6xl w-full flex flex-col items-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <ImgPrefixed
              src={zoomImage.src}
              alt={zoomImage.alt}
              className="max-w-full max-h-[82vh] w-auto h-auto object-contain rounded-lg shadow-2xl border border-white/10"
            />
            <div className="flex items-center justify-between gap-4 w-full max-w-4xl px-2 text-white">
              <p className="text-xs sm:text-sm text-gray-200">{zoomImage.alt}</p>
              <button
                type="button"
                onClick={() => setZoomImage(null)}
                className="shrink-0 rounded-full bg-white/90 hover:bg-white text-gray-900 px-3.5 py-1 text-xs font-semibold transition cursor-pointer"
              >
                닫기 (ESC)
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
