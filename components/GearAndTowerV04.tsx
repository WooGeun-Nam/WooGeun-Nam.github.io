"use client";

import React from "react";
import ZoomableImage, { ZoomTarget } from "./ZoomableImage";

/**
 * Gear & Tower v0.4.0 업데이트 탭.
 *
 * 그림은 public/images/gearandtower/v04/ 에 있습니다. 개발하면서 남긴 캡처와 기획 시안이라
 * 최종 화면과 다른 것은 caption에 "시안"이라고 적었습니다. FeatureCard의 image, image2에 넣으면 왼쪽에 붙습니다.
 */

type CardImage = { src: string; alt: string; caption?: string };

function SectionHeader({ no, tag, title, lead }: { no: string; tag: string; title: string; lead?: string }) {
  return (
    <header className="space-y-1">
      <span className="text-xs font-bold text-blue-600">
        {no} / {tag}
      </span>
      <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">{title}</h2>
      {lead && <p className="text-sm text-gray-600">{lead}</p>}
    </header>
  );
}

function FeatureCard({
  badge,
  title,
  image,
  image2,
  onZoom,
  children,
}: {
  badge: string;
  title: string;
  image?: CardImage;
  image2?: CardImage;
  onZoom: (img: ZoomTarget) => void;
  children: React.ReactNode;
}) {
  const body = (
    <div className="space-y-2">
      <span className="inline-block text-[11px] font-bold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded">
        {badge}
      </span>
      <h3 className="text-lg font-bold text-gray-900">{title}</h3>
      <div className="text-sm text-gray-600 leading-relaxed space-y-2">{children}</div>
    </div>
  );

  if (!image) {
    return (
      <div className="w-full rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 shadow-sm">{body}</div>
    );
  }
  return (
    <div className="w-full rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 grid lg:grid-cols-[1.55fr_1fr] gap-6 items-center shadow-sm">
      <div className="space-y-3">
        <ZoomableImage src={image.src} alt={image.alt} caption={image.caption} onZoom={onZoom} />
        {image2 && (
          <ZoomableImage src={image2.src} alt={image2.alt} caption={image2.caption} onZoom={onZoom} />
        )}
      </div>
      {body}
    </div>
  );
}

function TechCard({ label, title, children }: { label?: string; title: string; children: React.ReactNode }) {
  return (
    <div className="w-full p-6 rounded-2xl bg-gray-50 border border-gray-200 space-y-2.5 shadow-sm">
      {label && <div className="text-xs font-bold text-blue-600">{label}</div>}
      <h3 className="text-lg font-bold text-gray-900">{title}</h3>
      <div className="text-sm text-gray-700 leading-relaxed space-y-2">{children}</div>
    </div>
  );
}

function Code({ children }: { children: React.ReactNode }) {
  return <code className="font-mono text-xs">{children}</code>;
}

const toc = [
  { id: "v04-bg", tag: "업데이트 배경" },
  { id: "v04-modes", tag: "네 가지 모드" },
  { id: "v04-expedition", tag: "원정" },
  { id: "v04-rift", tag: "심연의 균열" },
  { id: "v04-trial", tag: "심연의 시련" },
  { id: "v04-outgame", tag: "걷어낸 것과 이유" },
  { id: "v04-ui", tag: "UI와 UX 개편" },
  { id: "v04-code", tag: "코드와 데이터" },
  { id: "v04-ops", tag: "검증과 운영" },
  { id: "v04-process", tag: "진행 방식과 현황" },
];

const modes = [
  {
    name: "원정",
    role: "처음 하는 사람이 따라가는 4장 캠페인",
    detail: "갈림길 지도에서 칸을 골라 진행합니다. 동료 타워가 합류하고, 장을 클리어할 때마다 다른 모드가 열립니다.",
    scene: "Expedition, ExpeditionBattle",
  },
  {
    name: "성소 수호",
    role: "스테이지 공략 (기존 노말과 하드 8단계)",
    detail: "길을 따라 오는 적을 20웨이브 동안 막는 정통 방어전입니다. 0.3의 일반 모드를 이어받았습니다.",
    scene: "Game",
  },
  {
    name: "심연의 균열",
    role: "장비 파밍 전용 20웨이브",
    detail: "적이 길을 계속 도는 순환 맵에서, 판 안에서 얻은 장비로 타워를 키웁니다. 20웨이브 뒤에는 무한 연소가 이어집니다.",
    scene: "AbyssalRift",
  },
  {
    name: "심연의 시련",
    role: "시즌 순위와 커스텀 맵",
    detail: "14일 시즌 동안 모두가 같은 맵과 같은 규칙으로 도달 웨이브를 겨룹니다. 직접 만든 맵으로도 도전할 수 있습니다.",
    scene: "Game (시즌 컨트롤러)",
  },
];

const removed = [
  {
    what: "12종 세트 효과",
    why: "아웃게임 장비는 예측할 수 있는 기초 능력치만 맡기고, 조합의 재미는 전투 안과 유물로 옮기기로 했습니다.",
    how: "세트를 없애면 서사 이하 구성만 약해져 등급 격차가 벌어지므로, 전설 장비를 함께 낮추고 단계별 적 배율을 권장 장비의 공격력 합 기준으로 다시 계산했습니다.",
  },
  {
    what: "장비의 상태이상 확률 옵션 43종",
    why: "확률로 터지는 옵션은 장비의 가치를 읽기 어렵게 만들었습니다.",
    how: "파쇄는 방어 무시 %, 빙결은 적 이동 속도 감소 %로 바꾸고, 나머지는 부위별 주력 능력치로 치환했습니다. 두 능력치는 가장 높은 값 하나만 적용하고 보스와 네임드에는 일부만 적용합니다.",
  },
  {
    what: "장신구 특수 효과 각인",
    why: "균열이 없던 시절의 효과라 SP, 타워 판매, 보상 카드처럼 한 모드에만 있는 것을 참조했습니다.",
    how: "유물 슬롯으로 바꾸고, 유물 21종을 처치, 타격, 스킬, 보스, 골드, 성벽처럼 모든 모드에 있는 것만 쓰는 효과로 다시 만들었습니다. 장신구는 능력치만 가진 보석 10종을 더했습니다.",
  },
  {
    what: "대기실의 성좌 제단 (영구 투자)",
    why: "미리 고정해 둔 투자가 매 판을 같은 모양으로 만들었습니다.",
    how: "계정이 모은 정수는 그대로 두고 매 판 시작할 때 지급합니다. 판마다 빈 성좌도에서 다르게 투자합니다.",
  },
];

const sheetGroups = [
  { group: "성소 수호", sheets: "StageBalance, SanctuaryBalance, EnemyScaling, Upgrades, DropRates", note: "단계별 적 배율, 스킬 계수, 떠돌이 상인, 점수 공식" },
  { group: "심연의 균열", sheets: "RiftBalance, RiftWaves, RiftGears, RiftMaps, RiftTowers, RiftRewards", note: "값 385개, 장비 110종, 맵 4종, 웨이브 20개" },
  { group: "심연의 시련", sheets: "SeasonSettings, SeasonRules", note: "시즌 길이와 시즌 규칙 6종" },
  { group: "장비와 유물", sheets: "Equipments, EquipmentEconomy, Relics", note: "장비 142종, 강화와 제작 비용, 유물 21종의 모드별 수치" },
  { group: "공통", sheets: "Localization, Towers, Enemies, AbyssNodes", note: "한국어와 영어 문구 2,087키" },
];

export default function GearAndTowerV04({ onZoom }: { onZoom: (img: ZoomTarget) => void }) {
  return (
    <article className="space-y-16">
      {/* 요약 */}
      <section className="p-6 rounded-2xl bg-blue-50/40 border border-blue-200/80 space-y-4">
        <div className="flex items-center justify-between border-b border-blue-200/70 pb-3">
          <h3 className="font-bold text-blue-950 text-base sm:text-lg">v0.4.0 핵심 요약</h3>
          <span className="text-xs font-semibold text-blue-700 bg-white px-2.5 py-1 rounded-full border border-blue-200">
            개발 중 (2026.12)
          </span>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-1">
          <div className="p-4 sm:p-5 rounded-xl bg-white border border-blue-200/80 space-y-1.5">
            <span className="text-sm sm:text-base font-bold text-blue-900 block">모드 1개에서 4개로</span>
            <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
              캠페인(원정), 파밍(심연의 균열), 시즌 경쟁(심연의 시련)을 더해 역할이 다른 네 모드로 확장
            </p>
          </div>
          <div className="p-4 sm:p-5 rounded-xl bg-white border border-blue-200/80 space-y-1.5">
            <span className="text-sm sm:text-base font-bold text-blue-900 block">만든 것을 걷어내는 결정</span>
            <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
              0.3에서 만든 세트, 각인, 성좌 제단을 없애고 유물과 시작 정수로 대체, 난이도는 계산으로 재조정
            </p>
          </div>
          <div className="p-4 sm:p-5 rounded-xl bg-white border border-blue-200/80 space-y-1.5">
            <span className="text-sm sm:text-base font-bold text-blue-900 block">모드가 늘어도 섞이지 않는 구조</span>
            <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
              씬과 어셈블리 분리, 전투 코드 공용화, 화면은 프리팹, 문구와 수치는 엑셀 한 곳
            </p>
          </div>
          <div className="p-4 sm:p-5 rounded-xl bg-white border border-blue-200/80 space-y-1.5">
            <span className="text-sm sm:text-base font-bold text-blue-900 block">검증과 운영 준비</span>
            <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
              에디터 테스트 399개, 패치해도 등록을 바꾸지 않는 분석 수집, 게임 안 버그 신고
            </p>
          </div>
          <div className="p-4 sm:p-5 rounded-xl bg-white border border-blue-200/80 space-y-1.5">
            <span className="text-sm sm:text-base font-bold text-blue-900 block">UI와 UX 전면 개편</span>
            <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
              공용 부품과 화면 규칙을 먼저 정하고 대기실, 전투, 결과 화면까지 전체를 다시 구성
            </p>
          </div>
          <div className="p-4 sm:p-5 rounded-xl bg-white border border-blue-200/80 space-y-1.5">
            <span className="text-sm sm:text-base font-bold text-blue-900 block">시안을 먼저 보고 결정</span>
            <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
              연출과 화면 배치는 여러 안을 그림으로 나란히 놓고 비교한 뒤 구현
            </p>
          </div>
        </div>
      </section>

      {/* 목차 */}
      <div className="flex flex-wrap items-center gap-2 pb-2 border-b border-gray-200/70 text-xs sm:text-[13px]">
        <span className="font-bold text-gray-400 mr-1 text-[11px] uppercase tracking-wider">목차</span>
        {toc.map((item, idx) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gray-100 hover:bg-blue-50 hover:text-blue-600 text-gray-700 transition font-medium"
          >
            <span className="text-[10px] font-bold text-blue-500">{String(idx + 1).padStart(2, "0")}</span>
            <span>{item.tag}</span>
          </a>
        ))}
      </div>

      {/* 01 */}
      <section id="v04-bg" className="scroll-mt-14 space-y-6">
        <SectionHeader no="01" tag="업데이트 배경" title="0.3에서 확인한 문제와 0.4의 목표" />

        <div className="p-6 rounded-2xl bg-blue-50/35 border border-blue-200/80 text-sm text-gray-700 leading-relaxed space-y-2 shadow-sm">
          <div className="font-bold text-blue-950 text-base">성장은 넣었지만 성장을 체감하는 속도가 느렸습니다</div>
          <p>
            v0.3.1에서 장비 강화, 도감, 훈련소 같은 RPG 성장 요소를 넣은 뒤 직접 플레이하며 두 가지 문제를 확인했습니다. 한 판이 10분에서 20분인데 한 판에서 얻는 장비 기대값은 2개 안팎이라 수집에 반복이 지나치게 많이 필요했고, 무한 도전 모드는 내 장비 수준에 맞는 구간까지 올라가는 데만 25분쯤 걸렸습니다.
          </p>
          <p>
            v0.4.0은 이 두 문제를 수치 조정이 아니라 <strong>모드의 역할 분리</strong>로 풀었습니다. 장비를 빠르게 모으는 모드와 실력을 겨루는 모드를 따로 두고, 처음 하는 사람은 캠페인을 따라가며 모드를 하나씩 열게 했습니다.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-4 text-xs sm:text-sm leading-relaxed">
          <div className="p-5 rounded-2xl bg-gray-50 border border-gray-200 space-y-2 shadow-sm">
            <div className="font-bold text-blue-700">파밍이 느리다</div>
            <p className="text-gray-600">
              장비 파밍 전용 모드 심연의 균열을 새로 만들었습니다. 20웨이브 한 판 안에서 장비를 뽑고 키우는 과정 자체가 플레이가 됩니다.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-gray-50 border border-gray-200 space-y-2 shadow-sm">
            <div className="font-bold text-blue-700">도전 모드의 앞부분이 지루하다</div>
            <p className="text-gray-600">
              무한 모드를 시즌제 심연의 시련으로 바꾸고, 높은 웨이브에서 넉넉한 자원으로 시작하는 압축 스타트를 넣었습니다.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-gray-50 border border-gray-200 space-y-2 shadow-sm">
            <div className="font-bold text-blue-700">시스템이 한꺼번에 열린다</div>
            <p className="text-gray-600">
              원정 캠페인을 첫 진입점으로 두었습니다. 장을 클리어할 때마다 성소 수호, 심연의 균열, 심연의 시련이 차례로 열립니다.
            </p>
          </div>
        </div>
      </section>

      <hr className="border-gray-200/80" />

      {/* 02 */}
      <section id="v04-modes" className="scroll-mt-14 space-y-4">
        <SectionHeader
          no="02"
          tag="네 가지 모드"
          title="역할이 다른 네 가지 모드"
          lead="모드마다 씬과 진행 규칙을 따로 두고, 타워와 몬스터, 장비 그림 같은 기존 자원은 그대로 다시 썼습니다."
        />

        <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
          <table className="w-full text-left text-xs sm:text-sm divide-y divide-gray-200">
            <thead className="bg-gray-50 text-gray-700 font-semibold">
              <tr>
                <th className="py-3 px-4">모드</th>
                <th className="py-3 px-4">역할</th>
                <th className="py-3 px-4">진행 방식</th>
                <th className="py-3 px-4">씬</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 bg-white">
              {modes.map((row) => (
                <tr key={row.name}>
                  <td className="py-3 px-4 font-bold text-gray-900 whitespace-nowrap">{row.name}</td>
                  <td className="py-3 px-4 font-semibold text-blue-700">{row.role}</td>
                  <td className="py-3 px-4 text-gray-600">{row.detail}</td>
                  <td className="py-3 px-4 text-gray-600 font-mono text-xs">{row.scene}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="max-w-3xl mx-auto">
          <ZoomableImage
            src="/images/gearandtower/v04/mode-unlock.png"
            alt="출격 화면의 모드 목록과 개방 조건"
            caption="개발 중 화면: 원정의 장을 클리어할 때마다 다음 모드가 열립니다"
            onZoom={onZoom}
          />
        </div>
      </section>

      <hr className="border-gray-200/80" />

      {/* 03 */}
      <section id="v04-expedition" className="scroll-mt-14 space-y-6">
        <SectionHeader
          no="03"
          tag="원정"
          title="원정: 갈림길 지도를 따라가는 캠페인"
          lead="타워 디펜스의 규칙을 조금씩 바꾼 전투를 지도 위에 늘어놓고, 플레이어가 길을 고르게 했습니다."
        />

        <div className="space-y-5">
          <FeatureCard badge="진행 구조" title="12종 칸으로 이루어진 갈림길 지도"
            image={{ src: "/images/gearandtower/v04/expedition-map.png", alt: "원정 1장 갈림길 지도", caption: "개발 중 화면: 칸마다 전투의 종류, 전장 규칙, 보상이 표시됩니다" }}
            onZoom={onZoom}
          >
            <p>
              한 장은 여러 갈래의 길로 이루어진 지도이고, 칸마다 하는 일이 다릅니다. 전투 칸은 방어전, 정예전, 유인전, 소탕전, 길들이기, 봉쇄전, 보스 토벌 일곱 가지이고, 정비 칸은 상점, 야영지, 과열 모루, 별자리, 사건 다섯 가지입니다.
            </p>
            <p>
              장을 클리어하면 동료, 장비, 골드, 업그레이드가 다음 장으로 이어지고, 착용한 방어구 하나를 계정의 무기고로 가져갑니다. 합류한 동료 타워만 다른 모드의 덱에 편성할 수 있어, 캠페인 진행이 곧 타워 수집이 됩니다.
            </p>
          </FeatureCard>

          <FeatureCard badge="전투 변형" title="같은 타워로 하는 서로 다른 전투"
            image={{ src: "/images/gearandtower/v04/expedition-lure.png", alt: "유인전에서 길을 내는 화면", caption: "개발 중 화면: 유인전에서 차원문부터 성소까지 길을 직접 냅니다" }}
            image2={{ src: "/images/gearandtower/v04/expedition-lure-themes.png", alt: "유인전 네 지역 시안", caption: "시안: 네 지역의 유인전 전장과 지형물" }}
            onZoom={onZoom}
          >
            <p>
              <strong>유인전</strong>은 차원문에서 성소까지 적이 지나갈 길을 플레이어가 직접 냅니다. <strong>소탕전</strong>은 길을 도는 적 100마리를 60초 안에 최대한 처치하고, <strong>봉쇄전</strong>은 움직이지 않는 문지기를 처치할 때까지 점점 빨라지는 증원을 버팁니다. <strong>길들이기</strong>는 몬스터 한 마리를 체력 25% 이하로 굴복시켜 펫으로 삼습니다.
            </p>
            <p>
              방어전에는 보급, 질주, 무리, 거구, 현상금, 지형 여섯 가지 전장 규칙이 붙어 적의 수와 체력, 보상의 균형을 바꿉니다. 보스 토벌은 보호막을 깨면 보스가 멈추고 받는 피해가 50% 늘어나는 구조이고, 지역마다 돌진, 눈보라, 모래 폭풍, 잠식 가운데 하나의 패턴을 씁니다.
            </p>
          </FeatureCard>

          <FeatureCard badge="성장" title="전직, 별자리 퍼즐, 펫"
            image={{ src: "/images/gearandtower/v04/expedition-stars.jpg", alt: "별자리 퍼즐 화면", caption: "개발 중 화면: 별을 끌어 점선과 겹치게 놓으면 성좌가 완성됩니다" }}
            image2={{ src: "/images/gearandtower/v04/pet-idle.gif", alt: "펫 대기 동작 전후 비교", caption: "시안: 펫의 대기 동작을 제자리 걷기에서 숨쉬기로 바꾼 전후 비교" }}
            onZoom={onZoom}
          >
            <p>
              타워는 무기 성장과 함께 파쇄자, 저격수, 화염술사 같은 12종 전직 가운데 하나를 골라 역할이 갈립니다. 별자리 칸에서는 별을 끌어 자리를 바꿔 성좌를 완성한 뒤 정수로 별을 켜고, 그 효과가 원정이 끝날 때까지 유지됩니다.
            </p>
            <p>
              길들인 펫은 길 위에 서서 적을 공격하며 들이받기, 연타, 포효 세 가지 특색 가운데 하나를 가집니다. 펫은 성소 수호와 심연의 시련에도 데려갈 수 있습니다.
            </p>
          </FeatureCard>
        </div>
      </section>

      <hr className="border-gray-200/80" />

      {/* 04 */}
      <section id="v04-rift" className="scroll-mt-14 space-y-6">
        <SectionHeader
          no="04"
          tag="심연의 균열"
          title="심연의 균열: 뽑고 키우는 과정이 곧 전투"
          lead="아웃게임에서 하던 장비 파밍을 20웨이브 한 판 안으로 옮긴 모드입니다."
        />

        <div className="space-y-5">
          <FeatureCard badge="전장 규칙" title="순환 맵과 과밀"
            image={{ src: "/images/gearandtower/v04/rift-maps.png", alt: "균열의 네 티어 순환 맵", caption: "시안: 초원, 설원, 사막, 마그마 네 티어의 순환 맵" }}
            onZoom={onZoom}
          >
            <p>
              적은 성소로 들어오지 않고 섬을 둘러싼 길을 계속 돕니다. 처치하지 못한 적이 쌓여 과밀이 90을 넘으면 성벽이 주기적으로 피해를 입습니다. 일반 적은 1, 네임드는 5, 보스는 15의 과밀을 차지하므로, 지금 화력으로 무엇을 먼저 잡을지가 판단의 중심이 됩니다.
            </p>
            <p>
              보스는 5웨이브마다 등장하고 65초 안에 처치하지 못하면 광폭화해 성벽을 계속 공격합니다. 맵은 초원, 설원, 사막, 마그마 네 티어이고 배치 칸의 크기, 특수 칸, 적 체력 배율(1배에서 3.2배)이 다릅니다.
            </p>
          </FeatureCard>

          <FeatureCard badge="장비 경제" title="과열 모루와 연소 화로"
            image={{ src: "/images/gearandtower/v04/rift-anvil.png", alt: "과열 모루 화면 시안", caption: "기획 시안: 두드리기의 성공 확률과 실패 결과, 화로 게이지를 한 줄에 표시 (수치와 이름은 최종본과 다릅니다)" }}
            onZoom={onZoom}
          >
            <p>
              골드를 내면 보조 장비 후보 3개가 나오고, 고르기 전에 모루를 두드려 5단계까지 등급을 올릴 수 있습니다. 성공하면 남은 후보가 모두 한 등급 오르고 실패하면 후보 하나가 깨집니다. 욕심을 낼수록 잃을 것이 생기는 구조입니다.
            </p>
            <p>
              실패는 버려지지 않습니다. 두드리기와 제련의 실패, 소각한 후보가 연소 화로의 게이지를 채우고, 가득 차면 다음 뽑기가 높은 등급만 나오는 완전 연소로 바뀝니다. 확률 실패의 불쾌함을 천장으로 되돌려주는 장치입니다.
            </p>
          </FeatureCard>

          <FeatureCard badge="빌드" title="무기 효과 6종과 타워별 세트 8종"
            image={{ src: "/images/gearandtower/v04/rift-gear-visual.png", alt: "장비와 세트 단계의 전장 표현 시안", caption: "기획 시안: 장착한 무기와 세트 단계가 전장에서 보이도록 한 연출" }}
            onZoom={onZoom}
          >
            <p>
              타워마다 무기 1개와 보조 장비 3개를 장착합니다. 무기는 검, 둔기, 지팡이, 창, 활, 책 여섯 계열이고, 계열마다 집중, 거대화, 폭발, 가속, 다중, 연쇄 가운데 하나의 특수 공격을 타워의 공격에 더합니다. 무기 효과는 등급, 제련, 연마에 따라 8단계까지 성장합니다.
            </p>
            <p>
              탐욕, 연마, 치명, 과부하, 일격, 파쇄, 공명, 수확 여덟 세트는 진영 전체가 아니라 <strong>타워마다 따로</strong> 계산하고 2, 4, 6, 8개에서 효과가 켜집니다. 4단계부터는 수치가 아니라 전투 규칙이 바뀝니다. 예를 들어 치명 4단계는 치명타마다 무기 효과를 한 번 더 발동하고, 100%를 넘는 치명 확률을 치명 피해로 바꿉니다.
            </p>
            <p>
              재발동 효과가 서로를 다시 부르는 무한 반복을 막기 위해, 재발동으로 생긴 공격은 추가 재발동을 일으키지 않게 표시를 달아 처리합니다.
            </p>
          </FeatureCard>

          <FeatureCard badge="무기 수급" title="현상금, 무기 제작, 각성"
            image={{ src: "/images/gearandtower/v04/rift-supply.png", alt: "현상금과 무기 제작 화면 시안", caption: "기획 시안: 현상금 표적 선택과 무기 제작 (수치와 이름은 최종본과 다릅니다)" }}
            onZoom={onZoom}
          >
            <p>
              무기는 모루에서 나오지 않습니다. 보스를 처치하면 현상금 기회를 얻고, 원하는 등급의 표적을 불러 30초 안에 처치하면 무기 후보를 받습니다. 실패하면 성벽 체력을 잃습니다. 운이 따르지 않을 때는 적을 처치해 모은 무기 조각으로 원하는 무기를 만들 수 있습니다.
            </p>
            <p>
              전설 무기는 뽑아서 얻지 않습니다. 제련을 끝까지 올린 서사 무기가 무기 효과와 세트를 그대로 지닌 채 같은 계열의 전설 무기로 각성합니다. 내 무기를 키운다는 감각을 지키기 위한 결정입니다. 한 타워에서 세트 효과를 6개 단계까지 올리면 그 세트가 집중 세트로 열리고, 다음 판부터 출격 전에 골라 등장 확률을 높일 수 있습니다.
            </p>
          </FeatureCard>
        </div>
      </section>

      <hr className="border-gray-200/80" />

      {/* 05 */}
      <section id="v04-trial" className="scroll-mt-14 space-y-6">
        <SectionHeader
          no="05"
          tag="심연의 시련"
          title="심연의 시련: 같은 조건에서 겨루는 시즌"
          lead="끝없이 올라가던 무한 모드를 14일 단위 시즌으로 바꿨습니다."
        />

        <div className="space-y-5">
          <FeatureCard badge="시즌제" title="모두에게 같은 맵, 같은 웨이브, 같은 규칙" onZoom={onZoom}>
            <p>
              시즌 번호에서 만든 시드로 길, 테마, 타일, 웨이브 구성, 시즌 규칙을 정합니다. 시즌마다 질풍, 마력 환류, 광란의 군주, 강철의 시대, 마력의 시대, 거인 사냥 여섯 규칙 가운데 하나가 적용되어 유리한 편성이 달라집니다.
            </p>
            <p>
              압축 스타트로 높은 웨이브에서 골드와 타워 코스트를 넉넉히 받고 시작하므로, 앞부분을 반복하지 않고 바로 빌드 경쟁에 들어갑니다. 기록은 시즌별 순위표에 따로 남습니다.
            </p>
          </FeatureCard>

          <FeatureCard badge="커스텀 맵" title="직접 그리고 코드로 공유하는 맵 편집기"
            image={{ src: "/images/gearandtower/v04/trial-editor.png", alt: "커스텀 맵 편집기", caption: "개발 중 화면: 길을 찍으면 이동 거리와 꺾임 수, 출격 가능 여부가 바로 표시됩니다" }}
            image2={{ src: "/images/gearandtower/v04/trial-custom.png", alt: "커스텀 맵 목록", caption: "개발 중 화면: 만든 맵과 코드로 받은 맵의 목록" }}
            onZoom={onZoom}
          >
            <p>
              포털에서 성까지 길을 찍어 맵을 만들고, 테마와 난이도, 등장할 몬스터를 고릅니다. 되돌리기와 다시 하기, 길을 따라가는 미리 보기, 시험 출격을 지원합니다.
            </p>
            <p>
              이동 거리, 구간 수, 같은 칸을 지나는 횟수, 포털과 성의 진입 방향을 검사해 출격할 수 없는 맵은 이유와 함께 알려 줍니다. 완성한 맵은 짧은 코드로 복사해 다른 사람에게 전할 수 있고, 커스텀 맵의 기록은 계정 보상과 시즌 순위에 반영하지 않습니다.
            </p>
          </FeatureCard>
        </div>
      </section>

      <hr className="border-gray-200/80" />

      {/* 06 */}
      <section id="v04-outgame" className="scroll-mt-14 space-y-6">
        <SectionHeader
          no="06"
          tag="걷어낸 것과 이유"
          title="0.3에서 만든 것을 걷어낸 결정"
          lead="모드가 늘어나자 한 모드만 보고 만든 성장 요소가 맞지 않게 되었습니다. 고쳐 쓰는 대신 없애고 다시 만들었습니다."
        />

        <div className="space-y-4">
          {removed.map((item) => (
            <div key={item.what} className="w-full p-6 rounded-2xl border border-gray-200 bg-white space-y-3 shadow-sm">
              <h3 className="text-base font-bold text-gray-900">{item.what}</h3>
              <div className="space-y-2 text-sm">
                <p className="text-gray-600 leading-relaxed">
                  <span className="font-bold text-rose-600 mr-2">[이유]</span>
                  {item.why}
                </p>
                <p className="text-gray-700 leading-relaxed">
                  <span className="font-bold text-blue-700 mr-2">[대체]</span>
                  {item.how}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="p-6 rounded-2xl bg-blue-50/35 border border-blue-200/80 text-sm text-gray-700 leading-relaxed space-y-2 shadow-sm">
          <div className="font-bold text-blue-950 text-base">유물은 모드를 모른 채 동작합니다</div>
          <p>
            유물 21종은 성소 수호, 원정, 심연의 균열에서 같은 규칙으로 동작하고, 균열처럼 수치의 크기가 다른 모드는 엑셀에 값을 따로 둡니다. 유물 코드는 전장에 요청하는 창구(<Code>ICombatHost</Code>)만 알고, 각 모드가 그 창구를 구현합니다. 유물은 화력 차이가 아니라 플레이 방식을 바꾸는 선택으로 두었고, 하나만 장착합니다.
          </p>
        </div>
      </section>

      <hr className="border-gray-200/80" />

      {/* 07 */}
      <section id="v04-ui" className="scroll-mt-14 space-y-6">
        <SectionHeader
          no="07"
          tag="UI와 UX 개편"
          title="화면마다 따로 만들던 것을, 같은 규칙과 같은 부품으로"
          lead="0.3.1까지는 화면을 하나씩 만들어 붙였습니다. 모드가 넷으로 늘면 그 방식으로는 화면마다 틀과 글자, 조작이 달라지므로, 0.4에서는 공용 부품과 화면 규칙을 먼저 정하고 대기실부터 전투, 결과 화면까지 전체를 다시 만들었습니다."
        />

        <div className="space-y-5">
          <FeatureCard
            badge="대기실"
            title="성문 창에서 다섯 탭과 3열 출격 화면으로"
            image={{ src: "/images/gearandtower/gate-difficulty-normal.png", alt: "v0.3.1 성문 창", caption: "v0.3.1: 대기실 그림 위에 뜨는 성문 창에서 난이도와 지역을 선택" }}
            image2={{ src: "/images/gearandtower/v04/trial-custom.png", alt: "v0.4.0 출격 화면", caption: "v0.4.0 개발 중 화면: 모드, 스테이지, 상세 정보를 세 열로 나눈 출격 화면" }}
            onZoom={onZoom}
          >
            <p>
              0.3.1의 대기실은 그림 속 시설을 눌러 창을 여는 방식이었고, 스테이지는 성문 창 하나에서 골랐습니다. 모드가 넷이 되면 그 창에 다 담을 수 없어, 대기실을 출격, 무기고, 훈련소, 상점, 도감 다섯 탭으로 정리하고 키보드로 오갈 수 있게 했습니다. 출격 화면은 모드, 스테이지, 상세 정보 세 열로 나누어 네 모드를 같은 틀에서 고릅니다.
            </p>
            <p>
              잠긴 스테이지의 보스와 아직 얻지 못한 도감 항목은 검은 윤곽으로만 보여 주고 이름을 가려, 열어 보고 싶은 대상으로 남겼습니다.
            </p>
          </FeatureCard>

          <FeatureCard badge="규칙" title="공용 부품과 화면 규칙" onZoom={onZoom}>
            <p>
              팝업 틀(크기 세 가지), 확인 창, 키 안내 표시, 단축키, 버튼 반응을 공용 부품으로 만들어 모든 화면이 같은 것을 씁니다. Esc는 열린 창의 순서를 한 곳에서 관리해 어느 화면에서나 가장 위의 창부터 닫히고, 확인 창의 버튼은 확인이 왼쪽, 취소가 오른쪽으로 통일했습니다.
            </p>
            <p>
              글자 크기는 60, 42, 36, 30, 24, 18 여섯 단계만 쓰고, 어두운 틀 위에는 밝은 글자, 밝은 틀 위에는 어두운 글자를 쓰는 규칙을 도구로 검사해 프리팹과 씬에 적용했습니다. 틀은 창과 장식 패널을 3배로, 버튼과 탭처럼 누르는 요소는 원본 굵기로 그리고, 32px 아이콘은 정수 배율로만 키워 픽셀이 뭉개지지 않게 했습니다.
            </p>
          </FeatureCard>

          <FeatureCard
            badge="아이콘"
            title="등급은 칸의 빛과 색으로, 아이콘은 그림만"
            image={{ src: "/images/gearandtower/v04/icon-outline.png", alt: "전설 장비 아이콘의 외곽선 제거 전후", caption: "전설 장비 아이콘 전후 비교: 왼쪽이 노란 외곽선이 있던 그림, 오른쪽이 지운 그림" }}
            onZoom={onZoom}
          >
            <p>
              장비 아이콘을 모두 32x32, 포인트 필터로 통일했습니다. 전설 장비 24종의 아이콘에 그려져 있던 노란 외곽선은 지우고, 등급은 장비 칸 안쪽의 빛과 색으로 표시합니다. 아이콘이 등급 표시까지 맡지 않으니 어느 화면에 놓아도 같은 그림으로 읽힙니다.
            </p>
          </FeatureCard>

          <FeatureCard badge="정보" title="고르기 전에 결과가 보이는 화면" onZoom={onZoom}>
            <p>
              무기고 목록은 지금 낀 장비와의 차이를 함께 보여 주고, 효과 요약은 2열 표로 정리했습니다. 상점 카드에는 등급별 확률과 가격, 모자란 재화를 표시합니다. 균열에서는 장비를 집으면 타워마다 전투력이 얼마나 달라지는지 표시되고, 타워를 눌러 바로 장착합니다. 출격 화면에는 균열 티어마다 적 체력, 배치 칸, 지형 효과, 보상 차이를 적었습니다.
            </p>
          </FeatureCard>

          <FeatureCard
            badge="안내"
            title="모드별 안내서와 영역별 도움말"
            image={{ src: "/images/gearandtower/v04/guide-weapon.png", alt: "균열 안내서의 무기 쪽", caption: "개발 중 화면: 균열 안내서의 무기 쪽" }}
            onZoom={onZoom}
          >
            <p>
              모드가 늘어난 만큼 설명도 늘었습니다. 대기실에 모드별 안내서를 두고, 전투 화면의 도움말 버튼은 화면의 각 영역이 무엇인지 짚어 주는 방식으로 바꿨습니다. 균열 안내서는 기본 규칙, 모루와 장비, 세트 효과, 제련과 연마, 무기, 조작 여섯 쪽이고, 적힌 수치는 밸런스 표에서 읽어 와 값을 바꾸면 안내서도 함께 바뀝니다.
            </p>
            <p>
              게임 안의 모든 문구는 설명서 문체로 통일하고 같은 대상을 같은 낱말로 부르도록 용어 표를 만들어 지켰습니다.
            </p>
          </FeatureCard>

          <FeatureCard
            badge="연출"
            title="시안을 나란히 놓고 고른 치명타 연출"
            image={{ src: "/images/gearandtower/v04/crit-fx.gif", alt: "치명타 연출 시안 네 가지 비교", caption: "시안: 치명타 연출 네 가지를 같은 장면에서 비교" }}
            onZoom={onZoom}
          >
            <p>
              화면을 가리던 피해 숫자를 치명타에만 남기면서, 치명타가 났다는 것을 숫자 말고도 알릴 방법이 필요했습니다. 금색 꼬리, 발사 순간의 반짝임, 적에게 남는 금색 잔상, 낱말 표시 네 가지를 같은 장면에 나란히 놓고 비교한 뒤 금색 잔상으로 정했습니다.
            </p>
            <p>
              글로 설명하기 어려운 연출과 화면 배치는 이렇게 시안 그림을 먼저 만들어 보고 정했습니다. 장비 아이콘, 펫의 동작, 모루 화면도 같은 방식으로 여러 안을 비교했습니다.
            </p>
          </FeatureCard>

          <FeatureCard badge="전투와 설정" title="전투 화면 구역 재배치, 결과 화면, 설정" onZoom={onZoom}>
            <p>
              전투 화면은 정보를 구역별로 다시 배치하고 메뉴와 도움말, Esc 처리를 하나로 합쳤습니다. 균열 전투 화면은 늘 떠 있는 요소를 줄여, 유물은 아이콘과 툴팁으로 바꾸고 정보 탭은 접힌 채로 시작하게 했습니다. 결과 화면에는 도달 웨이브와 피해량 상위 타워, 다시 하기를 넣었습니다. 설정에는 볼륨 숫자 표시, 화면 방식 세 가지, 화면 변경 뒤 10초 안에 되돌리는 확인을 추가했습니다.
            </p>
            <p>
              21:9와 16:10 화면에서 어긋나던 배경과 하단 HUD, 팝업의 기준점을 고쳤고, 편집 상태에서 세 해상도로 화면을 찍어 비교하는 도구를 만들어 확인했습니다.
            </p>
          </FeatureCard>

          <FeatureCard badge="검수" title="플레이하며 적은 피드백을 차수별로 반영" onZoom={onZoom}>
            <p>
              화면을 만든 뒤에는 직접 플레이하며 어색한 곳을 적고 차수별로 묶어 고쳤습니다. 1차에 UI 13건, 2차에 4건을 반영했고, 그 뒤로도 모드별 피드백을 이어서 반영하고 있습니다.
            </p>
          </FeatureCard>
        </div>
      </section>

      <hr className="border-gray-200/80" />

      {/* 08 */}
      <section id="v04-code" className="scroll-mt-14 space-y-6">
        <SectionHeader
          no="08"
          tag="코드와 데이터"
          title="모드가 늘어도 섞이지 않는 코드와 데이터"
          lead="스크립트는 219개에서 562개로, 엑셀 시트는 10개에서 23개로, 문구 키는 1,249개에서 2,087개로 늘었습니다. 늘어난 만큼 경계를 먼저 정했습니다."
        />

        <div className="space-y-4">
          <TechCard label="모드 격리" title="씬 분리와 엔진 참조 없는 계산 어셈블리">
            <p>
              원정과 심연의 균열은 성소 수호의 관리자 없이 자기 씬 안에서 돌아갑니다. 균열의 규칙과 계산은 Unity 엔진을 참조하지 않는 별도 어셈블리(<Code>RogueTower.Rift.Core</Code>, <Code>noEngineReferences</Code>)에 두어, 전투 공식, 모루 확률, 세트 계산을 씬 없이 테스트할 수 있습니다.
            </p>
          </TechCard>

          <TechCard label="전투 공용화" title="새 모드가 기존 전투 코드를 그대로 쓰도록">
            <p>
              처음에는 균열을 기존 코드와 완전히 떼어 만들었지만, 같은 타워와 같은 몬스터의 코드가 두 벌이 되었습니다. 세 단계에 걸쳐 균열의 적과 타워가 성소 수호와 같은 적 코드와 무기 코드를 쓰게 합치고, 공용 코드에 남은 모드 분기는 모드별 프로필 클래스로 빼냈습니다. 보스 스킬 다섯 가지도 하나의 공용 흐름으로 실행합니다.
            </p>
          </TechCard>

          <TechCard label="시즌 난수" title="기기가 달라도 같은 결과가 나오는 난수">
            <p>
              시즌 맵은 모든 플레이어에게 같아야 하므로 런타임의 난수 구현에 기대지 않고 SplitMix64를 직접 구현했습니다. 길, 테마, 타일, 장식, 웨이브, 시즌 규칙이 각자의 난수 줄기를 써서, 한 곳의 호출 횟수가 바뀌어도 다른 곳의 결과가 달라지지 않습니다.
            </p>
          </TechCard>

          <TechCard label="화면" title="코드로 조립하던 화면을 프리팹과 씬으로">
            <p>
              에이전트와 작업하면 화면을 코드로 만드는 쪽으로 기울기 쉽습니다. 씬 전체를 코드로 다시 만들던 에디터 빌더 10개(약 3,700줄)가 쌓였고, 다시 실행하면 에디터에서 손으로 고친 배치를 덮어썼습니다. 빌더를 모두 지우고 화면은 프리팹과 씬에만 두었으며, 이름 문자열로 오브젝트를 찾던 코드는 인스펙터 참조로 바꿨습니다.
            </p>
          </TechCard>

          <TechCard label="문구와 수치" title="문구는 키로, 수치는 엑셀로">
            <p>
              번역 관리 코드 안에 따로 있던 한글과 영문 표 250줄을 지우고 모든 문구를 엑셀의 키로만 찾게 했습니다. 번역 관리 코드는 923줄에서 381줄로 줄었고, 쓰이지 않는 키 104개를 정리했습니다. 스킬 계수, 떠돌이 상인, 점수 공식처럼 코드에 상수로 있던 수치도 엑셀로 옮겼습니다.
            </p>
            <p>
              개발 중인 기능은 코드에서 값을 빠르게 바꿔 보고, 기능이 굳으면 엑셀로 옮기는 순서를 지켰습니다. 그래서 원정의 밸런스 수치는 아직 코드에 남아 있고, 개발이 끝난 뒤 옮길 대상으로 목록을 만들어 두었습니다.
            </p>
          </TechCard>

          <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
            <table className="w-full text-left text-xs sm:text-sm divide-y divide-gray-200">
              <thead className="bg-gray-50 text-gray-700 font-semibold">
                <tr>
                  <th className="py-3 px-4">영역</th>
                  <th className="py-3 px-4">엑셀 시트</th>
                  <th className="py-3 px-4">담는 것</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 bg-white">
                {sheetGroups.map((row) => (
                  <tr key={row.group}>
                    <td className="py-2.5 px-4 font-bold text-gray-900 whitespace-nowrap">{row.group}</td>
                    <td className="py-2.5 px-4 text-xs text-blue-700 font-medium">{row.sheets}</td>
                    <td className="py-2.5 px-4 text-xs text-gray-600">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <TechCard label="구조 정리" title="분석 코드에서 게임 상태 분리, 큰 클래스 분할">
            <p>
              전체 코드를 점검하며 분석 수집 코드가 전투 화면의 데이터를 쥐고 있는 것을 발견했습니다. 피해 순위와 결과 화면이 타워별 피해를 분석 관리자에서 읽고 있어, 새 모드는 그 값을 비우려고 분석 세션을 시작해야 했습니다. 피해 기록을 별도 클래스로 떼어 내고 분석은 전투가 끝날 때 읽기만 하게 했습니다. 타워를 표시 이름으로 구분하던 곳은 ID로 통일해, 언어를 바꿔도 기록이 갈라지지 않습니다.
            </p>
            <p>
              1,000줄 안팎이던 장비, 성좌, 튜토리얼 관리자와 성좌 화면은 동작을 바꾸지 않고 역할별 파일로 나눴습니다. 어디에서도 참조하지 않는 스크립트, 프리팹, 도구는 참조를 따라가 확인한 뒤 지웠고, 다시 만들기 어려운 그림 원본은 남겼습니다.
            </p>
          </TechCard>
        </div>
      </section>

      <hr className="border-gray-200/80" />

      {/* 09 */}
      <section id="v04-ops" className="scroll-mt-14 space-y-6">
        <SectionHeader no="09" tag="검증과 운영" title="테스트, 분석 수집, 버그 신고" />

        <div className="space-y-4">
          <TechCard label="테스트" title="에디터 테스트 399개와 계산으로 하는 밸런스 확인">
            <p>
              규칙과 계산을 화면에서 떼어 둔 덕분에 에디터 테스트 399개(35개 파일)로 균열의 전투 공식, 모루와 화로, 세트, 보상, 시즌 난수의 결정성, 맵 코드, 유물, 모드 개방 조건을 확인합니다. 균열은 기준 빌드로 한 판을 계산해 웨이브별 목표 화력과 비교하는 테스트를 두어, 수치를 바꿨을 때 어긋난 웨이브를 플레이 전에 찾습니다.
            </p>
            <p>
              엑셀을 게임 데이터로 내보낼 때는 검사 스크립트가 먼저 등급, 강화 단계, 능력치 규칙을 확인하고, 어긋나면 내보내지 않습니다. 계산으로 볼 수 없는 것은 플레이 확인 목록에 적고, 플레이하며 나온 의견은 차수를 나누어 반영했습니다.
            </p>
          </TechCard>

          <TechCard label="분석 수집" title="패치해도 대시보드를 건드리지 않는 수집 구조">
            <p>
              베타에서는 PlayFab으로 전투 기록을 모아 타워 밸런스를 조정했습니다. 0.4에서는 Unity Analytics로 옮기면서, 수집 항목마다 이벤트와 파라미터를 등록하던 방식을 버렸습니다. 이벤트는 <Code>game_log</Code> 하나, 파라미터는 기록 종류, 게임 버전, 모드, 결과, 상세 JSON 다섯 개뿐입니다. 새 모드나 새 항목이 생겨도 상세 JSON의 내용만 달라지므로 대시보드 등록을 바꿀 필요가 없고, 내려받은 기록을 그대로 분석에 넘길 수 있습니다.
            </p>
            <p>
              기록 종류는 전투 요약, 균열 한 판 요약, 원정 전투와 선택, 유물 획득, 코드 오류, 계정 상태, 버그 신고 등 아홉 가지입니다. 장비 채택률과 도감 수집률 같은 계정 상태는 장착할 때마다 보내지 않고 게임을 정상 종료할 때 한 번만 보냅니다. 에디터와 개발 빌드의 기록은 배포 기록과 섞이지 않게 환경을 나눴습니다.
            </p>
          </TechCard>

          <TechCard label="동의와 신고" title="정보 제공 동의와 게임 안 버그 신고">
            <p>
              정보 제공 동의는 첫 실행뿐 아니라 설정에서도 바꿀 수 있고, 안내문에는 실제로 수집하는 항목을 적었습니다. 설정 화면의 버그 신고는 같은 수집 경로를 쓰므로 동의하지 않으면 보낼 수 없게 막고 이유를 알려 줍니다.
            </p>
            <p>
              세트와 제단처럼 사라진 요소가 많아 0.4 이전의 저장 파일은 불러올 때 초기화하고, 옮겨 주던 예전 코드는 지웠습니다. 정식 출시 전이라 지킬 기록이 없다는 판단이었습니다.
            </p>
          </TechCard>
        </div>
      </section>

      <hr className="border-gray-200/80" />

      {/* 10 */}
      <section id="v04-process" className="scroll-mt-14 space-y-6">
        <SectionHeader no="10" tag="진행 방식과 현황" title="진행 방식과 현재 상태" />

        <div className="grid sm:grid-cols-2 gap-4 text-xs sm:text-sm leading-relaxed">
          <div className="p-5 rounded-2xl bg-gray-50 border border-gray-200 space-y-2 shadow-sm">
            <div className="font-bold text-blue-700">1. 하나의 기준 문서</div>
            <p className="text-gray-600">
              초안과 추가 기획, 합의한 내용을 인계서 한 장으로 합치고, 확정한 것과 초안을 구분해 적었습니다. 미확정 항목은 따로 모아 구현 중에 임의로 가정하지 않게 했습니다.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-gray-50 border border-gray-200 space-y-2 shadow-sm">
            <div className="font-bold text-blue-700">2. 되돌릴 수 있는 단계</div>
            <p className="text-gray-600">
              0.3.2를 별도 폴더에 그대로 두고 0.4는 다른 브랜치에서 진행했습니다. 서로 엮인 변경은 한 번에 출시하되 개발은 단계별로 커밋해, 문제가 생기면 직전 단계로 돌아갈 수 있게 했습니다.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-gray-50 border border-gray-200 space-y-2 shadow-sm">
            <div className="font-bold text-blue-700">3. 기능별 병렬 작업과 총괄 점검</div>
            <p className="text-gray-600">
              원정, 균열, 그림처럼 기능별로 AI 작업을 나누어 병렬로 진행하고, 전체를 보는 점검을 따로 두어 코드 구조, 코드로 만든 화면, 코드에 박힌 문구, 코드에 박힌 수치 네 가지를 검사했습니다.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-gray-50 border border-gray-200 space-y-2 shadow-sm">
            <div className="font-bold text-blue-700">4. 사람이 정하는 것</div>
            <p className="text-gray-600">
              무엇을 없앨지, 어느 화면이 어색한지, 수집 구조를 어디까지 단순하게 할지는 직접 플레이하고 정했습니다. AI에게는 엑셀 먼저, 화면은 프리팹, 문구는 키라는 규칙을 주고 구현과 점검을 맡겼습니다.
            </p>
          </div>
        </div>

        <div className="space-y-4 text-sm">
          <div className="w-full p-6 rounded-2xl bg-gray-50 border border-gray-200 space-y-2.5 shadow-sm">
            <div className="font-bold text-blue-700">[구현한 것]</div>
            <ul className="list-disc pl-5 space-y-1.5 text-gray-700 leading-relaxed">
              <li>원정 4장, 심연의 균열 4티어와 무한 연소, 심연의 시련 시즌과 커스텀 맵 편집기</li>
              <li>유물 21종과 유물 슬롯, 보석 장신구 10종, 세트와 제단 제거, 상태이상 옵션 치환과 난이도 재계산</li>
              <li>다섯 탭 대기실, 3열 출격 화면, 모드별 안내서, 프리팹 기반 화면 전환</li>
              <li>분석 수집 단일 이벤트 구조, 설정의 정보 제공 동의, 게임 안 버그 신고</li>
              <li>2026년 12월 23일부터 단계별로 남긴 커밋 260개</li>
            </ul>
          </div>

          <div className="w-full p-6 rounded-2xl bg-gray-50 border border-gray-200 space-y-2.5 shadow-sm">
            <div className="font-bold text-amber-700">[확인하고 있는 것]</div>
            <ul className="list-disc pl-5 space-y-1.5 text-gray-700 leading-relaxed">
              <li>균열과 원정의 밸런스 수치는 초안이 섞여 있어 플레이하며 조정하고 있습니다</li>
              <li>새 분석 수집 경로는 대시보드에서 실제 수신을 확인하는 단계입니다</li>
              <li>원정의 밸런스 수치를 엑셀로 옮기는 작업은 원정 개발이 끝난 뒤로 미뤘습니다</li>
            </ul>
          </div>
        </div>
      </section>
    </article>
  );
}
