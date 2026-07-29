<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>대방건설 · 충남내포신도시 디에트르 에듀시티</title>
<meta name="description" content="대방건설 충남내포신도시 디에트르 에듀시티 분양안내 및 옵션/대출 계산기">
<link rel="stylesheet" href="style.css">
</head>
<body>

<div class="nav">
  <div class="nav-inner">
    <div class="brand"><span class="dot"></span>대방건설</div>
    <div class="nav-links">
      <a href="#features">현장 소개</a>
      <a href="#calc">옵션/대출 계산기</a>
      <a href="#location">입지</a>
      <a href="#contact">문의</a>
    </div>
    <a class="nav-cta" href="#calc">계산기 바로가기</a>
  </div>
</div>

<div class="hero">
  <div class="hero-inner">
    <h2>충남내포신도시 디에트르 에듀시티</h2>
    <p>분양가와 옵션 정보를 담은 계산기를 직접 확인해보세요. 타입과 층을 고르면 총 취득금액과 대출 시뮬레이션까지 바로 볼 수 있습니다.</p>
    <a class="hero-cta" href="#calc">내 예산 계산해보기 →</a>
    <div class="hero-stats">
      <div><div class="n">1,474</div><div class="l">전체 세대수</div></div>
      <div><div class="n">2025.10</div><div class="l">입주</div></div>
    </div>
  </div>
</div>

<section id="features" class="tight">
  <div class="wrap">
    <div class="section-head"><span class="section-num">01</span><h2>현장 특징</h2></div>
    <div class="feat-grid">
      <div class="feat-card"><div class="idx">A</div><h3>초·중·고 에듀타운</h3><p>단지 도보권 초·중·고 위치</p></div>
      <div class="feat-card"><div class="idx">B</div><h3>잔금유예 20%, 3년(완납 시 현금지급)</h3><p>잔금유예 정책으로 대장아파트 입주</p></div>
      <div class="feat-card"><div class="idx">C</div><h3>옵션 선납할인 500만원</h3><p>한시적 옵션할인 혜택으로 자금부담 Zero</p></div>
    </div>
  </div>
</section>

<section id="calc">
  <div class="wrap">
    <div class="section-head"><span class="section-num">02</span><h2>옵션 / 대출 계산기</h2><span class="hint">타입 · 층 선택 시 즉시 갱신</span></div>
    <div class="calc-shell">
      <div class="type-row" id="typeRow"></div>

      <div class="loan-grid" style="margin-bottom:14px">
        <div class="field"><label>동</label><select id="dongSelect"></select></div>
        <div class="field"><label>호(라인)</label><select id="hoSelect"></select></div>
      </div>

      <div class="elevation" id="floorRow"></div>

      <div style="margin-top:18px">
        <div class="opt-toggle mandatory">
          <div><strong>발코니 확장 <span class="tag">필수</span></strong><small>전 세대 기본 반영 · 추가선택품목 신청 가능</small></div>
          <span class="amt" id="balconyPrice">–</span>
        </div>
        <div class="opt-list show" id="optList"></div>
      </div>

      <div class="summary">
        <div><div class="label">총 취득금액 (분양가 + 옵션)</div><div class="value" id="sumTotal">–</div></div>
        <div style="text-align:right"><div class="label">선택 타입 / 층</div><div class="value" id="sumSel" style="font-size:15px;color:#fff;">–</div></div>
      </div>

      <div class="loan-grid">
        <div class="field"><label>담보 가격 (만원, 공란 시 분양가 기준)</label><input type="number" id="collateral" placeholder="예: 65000"></div>
        <div class="field"><label>잔금대출 LTV (%)</label><input type="number" id="ltv" value="70"></div>
        <div class="field"><label>잔금대출 금리 (%)</label><input type="number" id="rate" value="4.0" step="0.1"></div>
        <div class="field"><label>잔금대출 만기 (년)</label><input type="number" id="termYears" value="30"></div>
      </div>

      <div class="defer-compare">
        <div class="dc-card active">
          <div class="dc-label">잔금유예 적용 (3년 후 납부)</div>
          <div class="dc-value" id="dcWithValue">–</div>
          <div class="dc-sub" id="dcWithSub">–</div>
        </div>
        <div class="dc-card">
          <div class="dc-label">잔금유예 미적용</div>
          <div class="dc-value" id="dcWithoutValue">–</div>
          <div class="dc-sub" id="dcWithoutSub">–</div>
        </div>
      </div>

      <div class="breakdown-compare">
        <div class="bd-col">
          <div class="bd-col-head">잔금유예 적용 세대</div>
          <div class="loan-breakdown">
            <div class="bd-row"><span>총 취득금액</span><span id="wdTotal">–</span></div>
            <div class="bd-row minus"><span>(-) 옵션할인 <em id="wdOptDiscLabel">–</em></span><span id="wdOptDisc">–</span></div>
            <div class="bd-row"><span>할인 적용가</span><span id="wdDiscounted">–</span></div>
            <div class="bd-row"><span>계약금 <em>정액 1,000만원</em></span><span id="wdDeposit">–</span></div>
            <div class="bd-row"><span>중도금 <em id="wdMidLabel">총액 5% - 계약금</em></span><span id="wdMid">–</span></div>
            <div class="bd-row"><span>잔금 <em id="wdFinalLabel">총액 95%</em></span><span id="wdFinal">–</span></div>
            <div class="bd-row minus"><span>(-) 잔금유예 <em id="wdDeferLabel">잔금의 20% · 3년 후 납부</em></span><span id="wdDefer">–</span></div>
            <div class="bd-row minus"><span>(-) 잔금대출 <em id="wdLoanLabel">담보가 × LTV 70%</em></span><span id="wdLoan">–</span></div>
            <div class="bd-row total"><span>자기자본 누계 <em>계약금+중도금+(잔금-유예분) 자기부담분</em></span><span id="wdEquity">–</span></div>
            <div class="bd-row highlight"><span>잔금대출 월 상환액 <em id="wdMonthlyLabel">원리금균등 · 4.0% · 30년</em></span><span id="wdMonthly">–</span></div>
          </div>
        </div>
        <div class="bd-col">
          <div class="bd-col-head">잔금유예 미적용 세대 (즉시완납)</div>
          <div class="loan-breakdown">
            <div class="bd-row"><span>총 취득금액</span><span id="npTotal">–</span></div>
            <div class="bd-row minus"><span>(-) 옵션할인 <em id="npOptDiscLabel">–</em></span><span id="npOptDisc">–</span></div>
            <div class="bd-row"><span>할인 적용가</span><span id="npDiscounted">–</span></div>
            <div class="bd-row"><span>계약금 <em>정액 1,000만원</em></span><span id="npDeposit">–</span></div>
            <div class="bd-row"><span>중도금 <em id="npMidLabel">총액 5% - 계약금</em></span><span id="npMid">–</span></div>
            <div class="bd-row"><span>잔금 <em id="npFinalLabel">총액 95%</em></span><span id="npFinal">–</span></div>
            <div class="bd-row minus"><span>(-) 조기완납할인 <em id="npEarlyDiscLabel">유예분 20% × 연5% × 3년</em></span><span id="npEarlyDisc">–</span></div>
            <div class="bd-row minus"><span>(-) 잔금대출 <em id="npLoanLabel">담보가 × LTV 70%</em></span><span id="npLoan">–</span></div>
            <div class="bd-row total"><span>자기자본 누계 <em>계약금+중도금+(잔금-할인분) 자기부담분</em></span><span id="npEquity">–</span></div>
            <div class="bd-row highlight"><span>잔금대출 월 상환액 <em id="npMonthlyLabel">원리금균등 · 4.0% · 30년</em></span><span id="npMonthly">–</span></div>
          </div>
        </div>
      </div>

      <div class="calc-note">본 계산기는 입주자모집공고 기준 분양가·옵션 데이터를 내장한 참고용 도구입니다. 본 현장은 계약금 1,000만원 정액, 중도금(계약금 포함 누적 총액의 5%), 잔금 95% 납부 조건이며, 잔금 중 20%는 잔금유예(추후 납부)가 적용됩니다. 중도금 대출 절차 없이 잔금대출만 이용합니다. 금리·LTV는 가정 입력값이며, 실제 대출 조건은 금융기관 심사에 따라 달라질 수 있습니다. 취득세·제세공과금은 별도입니다.</div>
    </div>
  </div>
</section>

<section id="location" class="tight">
  <div class="wrap">
    <div class="section-head"><span class="section-num">03</span><h2>위치 · 교통</h2></div>
    <div class="loc-grid">
      <iframe
          class="loc-map"
          src="https://www.google.com/maps?q=충청남도+홍성군+홍북읍+신경리+1361&output=embed"
          loading="lazy"
          style="border:0;width:100%;height:260px;"
          allowfullscreen>
      </iframe>
      <ul class="loc-list">
        <li><span>교통</span><span class="t">내포역 개통 예정(2027년)</span></li>
        <li><span>학교</span><span class="t">내포초, 내포중, 홍성고 단지 도보권 위치</span></li>
        <li><span>대형마트</span><span class="t">도보 5분 거리</span></li>
      </ul>
    </div>
  </div>
</section>

<section id="contact">
  <div class="wrap">
    <div class="contact-box">
      <div>
        <h2>분양 상담이 필요하신가요?</h2>
        <p>연중무휴 09:00–18:00 · 홍보관 방문 상담 가능</p>
      </div>
      <a class="tel" href="tel:1688-6800">1688-6800</a>
    </div>
  </div>
</section>

<footer>
  ⓒ 본 홈페이지의 모든 정보는 입주자모집공고 기준이며, 실제 계약 내용과 차이가 있을 수 있습니다.
</footer>

<script src="data.js"></script>
<script src="script.js"></script>
</body>
</html>
