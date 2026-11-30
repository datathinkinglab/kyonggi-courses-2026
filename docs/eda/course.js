(() => {
  const notionCourse = "https://app.notion.com/p/3b096f1add7680049123c4b50ec2eabf";
  // 학기 진행에 맞춰 이 숫자만 바꾸면 메인 화면의 기본 차수가 함께 변경됩니다.
  const currentWeek = 1;
  const weeks = [
    {
      week: 1,
      title: "EDA의 출발점 · 4가지 원칙",
      activity: "탐색과 확증의 차이, 저항성·잔차·재표현·현시성을 살펴봅니다.",
      slide: "slides/week-01-02.html#3",
      slideCount: 10,
      printFrom: 3,
      printTo: 12,
      notion: "https://app.notion.com/p/3d196f1add768148a985d21d826ca92b",
      sessionTitle: "EDA의 질문법과<br>네 가지 탐색 원칙",
      copy: "계산보다 먼저 자료의 맥락을 살피고, 탐색과 확증을 구분하는 네 가지 관점을 익힙니다.",
      agenda: ["탐색과 확증의 차이", "저항성과 대표값", "잔차·재표현·현시성", "손계산과 해석 실습"]
    },
    {
      week: 2,
      title: "자료 구조 · 분석 명세",
      activity: "관측 단위·변수·측정척도를 구분하고, 모호한 요청을 재현 가능한 분석 명세로 바꿉니다.",
      slide: "slides/week-01-02.html#13",
      slideCount: 28,
      printFrom: 13,
      printTo: 40,
      notion: "https://app.notion.com/p/3d396f1add7680af9fbaf004faccfa7c",
      sessionTitle: "자료의 구조와<br>재현 가능한 분석 명세",
      copy: "자료의 행과 열이 의미하는 바를 정하고, 결측 처리와 출력 기준을 재현 가능한 요청으로 구체화합니다.",
      agenda: ["관측 단위·관측치·변수·값", "명목·순서·구간·비율 척도", "자료 사전과 결측 처리", "AI 분석 명세 비교 실습"]
    },
    { week: 3, title: "AI 분석 결과를 확인하고 고치는 법", activity: "AI가 요청한 조건을 지켰는지 확인하고, 자신의 말로 수정 요청을 한 뒤 실제 근거로 검증합니다.", slide: "slides/week-03.html", slideCount: 24, printFrom: 1, printTo: 24, notion: "https://app.notion.com/p/3fd96f1add76814889f5db0f5adbc6ea", sessionTitle: "AI 분석 결과를<br>확인하고 고치는 법", copy: "결과를 먼저 판단하고, 문제 발견 → 수정 요청 → 검증의 과정을 직접 수행합니다. 추가 활동은 별도 자율 실습으로 이어갑니다.", agenda: ["AI 보고서를 먼저 판단하기","원자료와 대조해 문제 발견","내 말로 수정 요청하기","실제 근거로 검증하고 기록"] },
    { week: 4, title: "분포·줄기와 잎·히스토그램의 통계 이론", activity: "분포·빈도·상대빈도·밀도와 면적·구간 선택을 설명하고 같은 자료의 그림으로 확인합니다.", slide: "slides/week-04.html", slideCount: 40, printFrom: 1, printTo: 40, notion: "https://app.notion.com/p/3fd96f1add76814ab4e0c6a9ceb60c29", sessionTitle: "분포를 이해하고<br>그림으로 설명하기", copy: "통계 이론과 직접 만든 설명 그림을 먼저 학습하고 Colab에서 확인합니다. 상세 실습은 별도 참고 슬라이드에서 이어갑니다.", agenda: ["분포·경험분포·자료의 종류","줄기와 잎·빈도·누적비율","밀도와 면적·구간 선택","이론을 AI와 Colab으로 확인"] },
    { week: 5, title: "중심위치와 저항성", activity: "평균·중앙값·최빈값·분위수·IQR의 원리를 이해하고 값 교체 실험으로 저항성을 확인합니다.", slide: "slides/week-05.html", slideCount: 21, printFrom: 1, printTo: 21, sessionTitle: "중심위치를 이해하고<br>저항성을 검증하기", copy: "대표값을 목적에 맞게 선택하고 손계산과 AI·Colab 실습으로 요약값의 변화와 근거를 확인합니다.", agenda: ["목적에 따른 대표값 선택", "저항성과 값 교체 실험", "분위수·IQR과 손계산", "프롬프트·Colab·자가 실습"] },
    { week: 6, title: "5수요약과 상자그림", activity: "5수요약·울타리·수염·이상점의 규칙을 확인하고 그룹별 분포를 비교합니다.", slide: "slides/week-06.html", slideCount: 21, printFrom: 1, printTo: 21, sessionTitle: "5수요약을 이해하고<br>상자그림으로 비교하기", copy: "상자그림의 계산 기준과 이상점의 의미를 손계산·AI·Colab으로 확인하고, 같은 축에서 그룹별 분포를 비교합니다.", agenda: ["5수요약과 상자그림의 구조", "울타리·수염·이상점의 규칙", "그룹별 분포 비교와 해석", "손계산·프롬프트·Colab 실습"] },
    { week: 7, title: "재표현: 변환의 사다리", activity: "변환 전후 분포와 왜도를 비교하고 선택 근거를 검증합니다.", slide: "slides/week-07.html", slideCount: 23, printFrom: 1, printTo: 23, sessionTitle: "자료를 다른 척도로<br>표현하고 비교하기", copy: "제곱근·로그·제곱 변환을 손계산과 Colab으로 비교하고 선택 근거를 설명합니다.", agenda: ["재표현의 목적","변환의 사다리","손계산과 분포 비교","명세·검증·해석"] },
    { week: 8, title: "표준화와 Box–Cox", activity: "표준화·로버스트 표준화·Box–Cox 변환을 다룹니다.", slide: "slides/week-08.html", slideCount: 27, printFrom: 1, printTo: 27, sessionTitle: "기준을 비교하고<br>변환을 검증하기", copy: "Z점수·최소–최대·MAD와 Box–Cox 변환을 비교하고 결과의 근거를 확인합니다.", agenda: ["세 가지 표준화","극단값과 기준 비교","Box–Cox와 λ 추정","명세·검증·해석"] },
    { week: 9, title: "확률분포와 분위수 대조도", activity: "정규분포의 이론 분위수와 관측값을 비교하고 변환 전후의 꼬리를 읽습니다.", slide: "slides/week-09.html", slideCount: 17, printFrom: 1, printTo: 17, sessionTitle: "이론 분위수와<br>관측값을 대조하기", copy: "실습은 작성 프롬프트로 시작하고 손계산과 Python은 팝업에서 대조합니다. 가상 배송시간으로 혼자 재현해 봅니다.", agenda: ["확률분포와 누적확률", "정규분포와 이론 분위수", "Q–Q 플롯과 변환 비교", "프롬프트·검증·자가 실습"] },
    { week: 10, title: "여러 분포와 플롯 진단", activity: "연속·이산분포의 꼬리와 비대칭을 진단합니다.", slide: "slides/week-10.html", slideCount: 20, printFrom: 1, printTo: 20, sessionTitle: "여러 분포와<br>플롯 진단", copy: "52분 걸린 배송 기록에서 시작해 Q–Q 플롯의 꼬리와 동점을 살펴보고, 분포 후보와 확인할 기록을 정리합니다.", agenda: ["배송시간의 오른쪽 꼬리", "연속·이산분포 비교", "모의 표본과 민감도 실습", "AI 진단 문장 교정"] },
    { week: 11, title: "이원 자료와 빈도표", activity: "주변합·비율·모자이크 플롯으로 범주형 관계를 탐색합니다.", slide: "slides/week-11.html", slideCount: 23, printFrom: 1, printTo: 23, sessionTitle: "이원 자료와<br>빈도표", copy: "지연 12건과 6건에서 시작해 방식별 주문 수를 확인하고, 교차표와 모자이크 플롯으로 건수와 비율을 비교합니다.", agenda: ["주변합과 세 가지 분모", "방식별 지연 비율", "병렬·누적 막대와 모자이크", "교차표 작성과 AI 해석 검증"] },
    { week: 12, title: "혼재변수와 심슨의 역설", activity: "배송·신장결석·버클리 사례를 통해 층화, 가중평균, 표준화와 해석의 한계를 검증합니다.", slide: "slides/week-12.html?v=c3d4869", slideCount: 29, printFrom: 1, printTo: 29, sessionTitle: "혼재변수와<br>심슨의 역설", copy: "배송 사례에서 비교의 역전을 발견하고 실제 사례와 그림, 조건별 시뮬레이션을 통해 원리와 대응 방법을 이해합니다.", agenda: ["전체·층별 지연률 비교", "구성비·가중평균·표준화", "신장결석·버클리 사례", "AI 검증 및 프로젝트 적용"] },
    { week: 13, title: "HTML 대시보드와 발표자료 만들기", activity: "분석 결과를 대시보드와 HTML 발표자료로 구성하고 검증·배포합니다.", slide: "slides/week-13.html?v=c3d4869", slideCount: 14, printFrom: 1, printTo: 14, sessionTitle: "분석 결과를<br>탐색하고 설명하는 HTML", copy: "배송 데이터를 활용해 대시보드를 직접 조작하고, What–Why–How 프롬프트로 HTML 발표자료를 만들어 검증합니다.", agenda: ["대시보드와 발표자료의 차이", "KPI·필터·Chart.js 대시보드 시연", "HTML 발표자료 제작 실습", "수치·동작 검증과 GitHub 배포"] },
    { week: 14, title: "프로젝트 클리닉", activity: "팀별 진행 발표와 분석 근거, 검증 로그를 점검합니다." },
    { week: 15, title: "최종 프로젝트 발표", activity: "팀별 최종 분석 결과를 발표하고 질의응답을 진행합니다." }
  ];

  const byId = (id) => document.getElementById(id);
  const selectedFromUrl = () => {
    const value = Number(new URLSearchParams(location.search).get("week"));
    return weeks.some((item) => item.week === value) ? value : currentWeek;
  };

  const printUrl = (item) => {
    if (!item.slide) return "#current-course";
    const url = new URL(item.slide, location.href);
    url.searchParams.set("print", "1");
    if (item.printFrom) url.searchParams.set("from", String(item.printFrom));
    if (item.printTo) url.searchParams.set("to", String(item.printTo));
    url.hash = String(item.printFrom || 1);
    return url.href;
  };

  function renderHeaderMenu(selected) {
    const select = byId("header-week-select");
    select.replaceChildren(...weeks.map((item) => {
      const option = document.createElement("option");
      option.value = item.week;
      option.textContent = item.slide ? `${item.week}차수` : `${item.week}차수 · 준비 예정`;
      option.selected = item.week === selected;
      return option;
    }));
    select.addEventListener("change", () => selectWeek(Number(select.value), true));
  }

  function renderPicker(selected) {
    byId("week-radio-list").replaceChildren(...weeks.map((item) => {
      const label = document.createElement("label");
      label.className = `week-radio${item.slide ? " available" : ""}`;
      const input = document.createElement("input");
      input.type = "radio";
      input.name = "course-week";
      input.value = item.week;
      input.checked = item.week === selected;
      input.addEventListener("change", () => selectWeek(item.week, true));
      const text = document.createElement("span");
      text.textContent = `${item.week}차수`;
      label.append(input, text);
      return label;
    }));
  }

  function renderRoadmap(selected) {
    byId("roadmap-list").replaceChildren(...weeks.map((item) => {
      const details = document.createElement("details");
      details.className = `week${item.slide ? " available" : ""}`;
      details.open = item.week === selected;
      const summary = document.createElement("summary");
      const code = document.createElement("b");
      code.textContent = `${item.week}차수`;
      const title = document.createElement("span");
      title.textContent = item.title;
      summary.append(code, title);
      summary.addEventListener("click", (event) => {
        event.preventDefault();
        selectWeek(item.week, true, true);
      });
      const body = document.createElement("div");
      body.className = "week-body";
      const copy = document.createElement("p");
      copy.textContent = item.activity;
      body.append(copy);
      if (item.slide) {
        const link = document.createElement("a");
        link.className = "button primary";
        link.href = item.slide;
        link.textContent = `${item.week}차수 슬라이드 열기 →`;
        body.append(link);
      } else {
        const pending = document.createElement("small");
        pending.textContent = "슬라이드 준비 예정";
        body.append(pending);
      }
      details.append(summary, body);
      return details;
    }));
  }

  function selectWeek(number, updateUrl = false, scrollToCurrent = false) {
    const item = weeks.find((entry) => entry.week === number) || weeks[0];
    document.querySelectorAll('input[name="course-week"]').forEach((input) => {
      input.checked = Number(input.value) === item.week;
    });
    byId("header-week-select").value = String(item.week);
    byId("current-week-label").textContent = `${item.week}차수`;
    byId("current-week-title").textContent = item.title;
    byId("current-week-activity").textContent = item.activity;
    byId("current-week-meta").textContent = item.slide ? `${item.week}차수 · ${item.slideCount} SLIDES` : `${item.week}차수 · 준비 예정`;
    byId("current-session-title").innerHTML = item.sessionTitle || item.title;
    byId("current-session-copy").textContent = item.copy || item.activity;
    byId("current-agenda").replaceChildren(...(item.agenda || ["해당 차수 강의자료를 준비하고 있습니다."]).map((text) => {
      const li = document.createElement("li");
      li.textContent = text;
      return li;
    }));

    const slideLink = byId("current-slide-link");
    slideLink.href = item.slide || "#roadmap";
    slideLink.textContent = item.slide ? `${item.week}차수 슬라이드 열기 →` : `${item.week}차수 슬라이드 준비 예정`;
    slideLink.classList.toggle("disabled", !item.slide);
    slideLink.setAttribute("aria-disabled", String(!item.slide));

    const notionLink = byId("current-notion-link");
    notionLink.href = item.notion || notionCourse;
    notionLink.textContent = item.notion ? `${item.week}차수 원문 ↗` : "전체 Notion 강의노트 ↗";
    byId("current-card-help").innerHTML = item.slide
      ? ([10, 11, 12, 13].includes(item.week) ? "방향키 이동 · O 목차 · 전체 읽기 · 화면 전체보기<br>프롬프트·Python 복사 · 실습 팝업" : item.week === 9 ? "방향키 이동 · 목차 · 전체 읽기 · 화면 전체보기<br>프롬프트 복사 · 손계산·Python 팝업 · 자가 실습" : [7, 8].includes(item.week) ? "방향키 이동 · 목차 · 전체 읽기 · 화면 전체보기<br>프롬프트·코드 복사" : [5, 6].includes(item.week) ? "방향키 이동 · M 전체 목차 · 전체 읽기 · 화면 전체보기<br>프롬프트·코드 복사 · 해설 팝업" : [3, 4].includes(item.week) ? "방향키 이동 · O 전체 목차<br>전체 읽기 · 코드 복사 · Colab 실습" : "방향키로 이동 · O 전체 목록<br>N 강사 노트 · 전체 화면 지원")
      : "해당 차수 슬라이드가 추가되면<br>이 버튼이 자동으로 활성화됩니다.";

    const headerLink = byId("header-slide-link");
    headerLink.href = item.slide || "#current-course";
    headerLink.textContent = item.slide ? "슬라이드 열기 →" : "준비 예정";
    headerLink.classList.toggle("disabled", !item.slide);
    headerLink.setAttribute("aria-disabled", String(!item.slide));

    const pdfLink = byId("header-pdf-link");
    pdfLink.href = printUrl(item);
    pdfLink.textContent = item.slide ? "PDF 출력" : "PDF 준비 예정";
    pdfLink.classList.toggle("disabled", !item.slide);
    pdfLink.setAttribute("aria-disabled", String(!item.slide));

    const heroLink = byId("hero-slide-link");
    heroLink.href = item.slide || "#current-course";
    heroLink.textContent = item.slide ? `${item.week}차수 강의 시작 →` : `${item.week}차수 준비 예정`;
    heroLink.classList.toggle("disabled", !item.slide);
    heroLink.setAttribute("aria-disabled", String(!item.slide));

    renderRoadmap(item.week);
    if (updateUrl) history.replaceState(null, "", `${location.pathname}?week=${item.week}${location.hash}`);
    if (scrollToCurrent) byId("current-course").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const initial = selectedFromUrl();
  renderHeaderMenu(initial);
  renderPicker(initial);
  selectWeek(initial);
})();
