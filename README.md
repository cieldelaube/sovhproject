/* =========================================================
   현장 데이터 설정 파일
   입주자모집공고 "공급금액 및 납부일정" 표를 그대로 옮긴 것입니다.
   가격 단위: 만원 (원본 공고는 원 단위 → 10,000으로 나눠서 저장)

   구조:
   type.groups[]        같은 층별 가격표를 공유하는 동/호(라인) 묶음
     .units[]           이 그룹에 속하는 {dong, ho} 목록
     .floorPrices[]      층구간별 {label, count, price(만원)}
   type.paidOptions[]   유상옵션 (mandatory:true = 전 세대 필수 반영, 화면 상단에 먼저 표시)
   type.includedItems[] 무상 포함 항목 (항상 체크·선택불가, 화면 하단에 표시)
   ========================================================= */
const DATA = {
  // 이 현장의 납부 정책: 계약금 1,000만원 정액 + 중도금(계약금 포함 누적 5%) + 잔금 95%
  // 잔금 중 20%는 잔금유예(3년 후 납부) 적용
  paymentPlan: {
    depositFixed: 1000,   // 계약금 (만원, 정액)
    midCumRatio: 0.05,    // 계약금+중도금 누적 비율 (= 총액의 5%)
    finalDeferRatio: 0.20, // 잔금유예 비율 (잔금 중 추후 납부하는 비율)
    finalDeferYears: 3,    // 잔금유예 기간 (년)
    deferInterestRate: 0.05, // 잔금유예를 받지 않고 즉시완납할 경우, 유예분에 대해 적용하는 연이자율(할인율)
    // 옵션할인 — 정액 500만원
    optionDiscount: { type: 'fixed', value: 500, label: '옵션할인' },
  },
  types: [
    {
      id: 'T84A',
      name: '84A',
      supply: '전용 84.9614㎡',
      groups: [
        {
          units: [ {dong:'121', ho:'1'} ],
          floorPrices: [
            { label:'1층',       count:1, price:38956 },
            { label:'2층',       count:1, price:38956 },
            { label:'3층~4층',   count:2, price:40106 },
            { label:'5층',       count:1, price:41056 },
            { label:'6층',       count:1, price:41706 },
            { label:'7층',       count:1, price:41706 },
            { label:'8층~9층',   count:2, price:42156 },
            { label:'10층 이상', count:9, price:42406 },
          ]
        },
        {
          units: [
            {dong:'102', ho:'4'}, {dong:'103', ho:'4'}, {dong:'106', ho:'3'},
            {dong:'107', ho:'4'}, {dong:'109', ho:'4'}
          ],
          floorPrices: [
            { label:'1층',              count:4,  price:39956 },
            { label:'2층',              count:4,  price:39956 },
            { label:'필로티3층(106동3호)', count:1,  price:42056 },
            { label:'3층~4층',          count:9,  price:41106 },
            { label:'5층',              count:5,  price:42056 },
            { label:'6층',              count:5,  price:42706 },
            { label:'7층',              count:5,  price:42706 },
            { label:'8층~9층',          count:10, price:43156 },
            { label:'10층 이상',        count:30, price:43406 },
          ]
        }
      ],
      paidOptions: [
        { id:'kitchen', name:'주방 상판·벽 엔지니어드스톤(상급)+고급싱크볼', price: 299, mandatory: true },
        { id:'ac',      name:'시스템 에어컨 옵션1 (거실,주방,침실1·3대)', price: 760, mandatory: true },
      ],
      includedItems: [
        { id:'wallpad',          name:'월패드(10인치)', price: 0 },
        { id:'freeFloor',        name:'기본 강마루(침실: 강마루)', price: 0 },
        { id:'refrigerator',     name:'미설치(벽: 도배/하부: 걸레받이)', price: 0 },
        { id:'cooktop',          name:'가스3구', price: 0 },
        { id:'oven',             name:'오븐 가구하부장 설치', price: 0 },
        { id:'dishwasher',       name:'식기세척기 가구하부장 설치', price: 0 },
        { id:'cBathroom',        name:'공용욕실 - 일반 비데', price: 0 },
        { id:'iBathroom',        name:'부부욕실 - 일체형 비데', price: 0 },
        { id:'iBathroomTile',    name:'부부욕실 마감 - 기본 타일 시공', price: 0 },
        { id:'artwall',          name:'아트월(폴리싱타일+포세린타일(돌출형디자인))+소파벽(폴리싱타일)+기본형문선+현관FIX판넬', price: 0 },
        { id:'hallwayWall',      name:'복도벽(시트판넬 마감) + 기본형문선 설치', price: 0 },
        { id:'porch',            name:'현관팬트리 시스템가구', price: 0 },
        { id:'bedroom',          name:'침실1 - 드레스룸도어 및 시스템선반', price: 0 },
        { id:'balconySystem',    name:'발코니 시스템가구', price: 0 },
        { id:'balconyRack',      name:'발코니 빨래건조대', price: 0 },
        { id:'alphaSliding',     name:'알파룸 - 중문(슬라이딩)', price: 0 },
        { id:'alphaVanity',      name:'알파룸 - 붙박이장, 화장대', price: 0 },
      ],
      balconyExtend: { price: 683 }
    },
    {
      id: 'T84B',
      name: '84B',
      supply: '전용 84.9635㎡',
      groups: [
        {
          units: [
            {dong:'102',ho:'1'},{dong:'104',ho:'4'},{dong:'105',ho:'3'},{dong:'110',ho:'3'},
            {dong:'111',ho:'4'},{dong:'112',ho:'3'},{dong:'113',ho:'4'},{dong:'117',ho:'3'},
            {dong:'118',ho:'3'},{dong:'119',ho:'4'},{dong:'120',ho:'4'},{dong:'122',ho:'1'},{dong:'123',ho:'1'}
          ],
          floorPrices: [
            { label:'1층',       count:9,  price:35914 },
            { label:'2층',       count:9,  price:35914 },
            { label:'필로티3층(105동3호,111동4호,117동3호,118동3호)', count:4, price:38014 },
            { label:'3층~4층',   count:22, price:37064 },
            { label:'5층',       count:13, price:38014 },
            { label:'6층',       count:13, price:38664 },
            { label:'7층',       count:13, price:38664 },
            { label:'8층~9층',   count:26, price:39114 },
            { label:'10층 이상', count:98, price:39364 },
          ]
        },
        {
          units: [
            {dong:'101',ho:'1'},{dong:'103',ho:'1'},{dong:'104',ho:'1'},{dong:'107',ho:'1'},
            {dong:'108',ho:'1'},{dong:'108',ho:'4'},{dong:'109',ho:'1'},{dong:'111',ho:'1'},
            {dong:'113',ho:'1'},{dong:'114',ho:'4'},{dong:'115',ho:'1'},{dong:'115',ho:'4'},
            {dong:'116',ho:'1'},{dong:'116',ho:'4'},{dong:'116',ho:'5'},{dong:'120',ho:'1'},
            {dong:'121',ho:'4'},{dong:'121',ho:'5'}
          ],
          floorPrices: [
            { label:'1층',       count:13,  price:36914 },
            { label:'2층',       count:13,  price:36914 },
            { label:'필로티3층(108동1호,116동4,5호,121동4,5호)', count:5, price:39014 },
            { label:'3층~4층',   count:31,  price:38064 },
            { label:'5층',       count:18,  price:39014 },
            { label:'6층',       count:18,  price:39664 },
            { label:'7층',       count:18,  price:39664 },
            { label:'8층~9층',   count:30,  price:40114 },
            { label:'10층 이상', count:121, price:40364 },
          ]
        },
        {
          units: [
            {dong:'101',ho:'4'},{dong:'114',ho:'1'},{dong:'119',ho:'1'},{dong:'123',ho:'4'},
            {dong:'124',ho:'1'},{dong:'124',ho:'4'}
          ],
          floorPrices: [
            { label:'1층',       count:6,  price:37914 },
            { label:'2층',       count:6,  price:37914 },
            { label:'3층~4층',   count:12, price:39064 },
            { label:'5층',       count:6,  price:40014 },
            { label:'6층',       count:6,  price:40664 },
            { label:'7층',       count:6,  price:40664 },
            { label:'8층~9층',   count:12, price:41114 },
            { label:'10층 이상', count:37, price:41364 },
          ]
        }
      ],
      paidOptions: [
        { id:'kitchen', name:'주방 상판·벽 엔지니어드스톤(상급)+고급싱크볼', price: 299, mandatory: true },
        { id:'ac',      name:'시스템 에어컨 옵션1 (거실,주방,침실1·3대)', price: 760, mandatory: true },
      ],
      includedItems: [
        { id:'wallpad',          name:'월패드(10인치)', price: 0 },
        { id:'freeFloor',        name:'기본 강마루(침실: 강마루)', price: 0 },
        { id:'refrigerator',     name:'미설치(벽: 도배/하부: 걸레받이)', price: 0 },
        { id:'cooktop',          name:'가스3구', price: 0 },
        { id:'oven',             name:'오븐 가구하부장 설치', price: 0 },
        { id:'dishwasher',       name:'식기세척기 가구하부장 설치', price: 0 },
        { id:'cBathroom',        name:'공용욕실 - 일반 비데', price: 0 },
        { id:'iBathroom',        name:'부부욕실 - 일체형 비데', price: 0 },
        { id:'iBathroomTile',    name:'부부욕실 마감 - 기본 타일 시공', price: 0 },
        { id:'artwall',          name:'아트월/소파벽(폴리싱타일(액자형디자인))+기본형 문선+현관FIX판넬', price: 0 },
        { id:'hallwayWall',      name:'복도벽(시트판넬 마감) + 기본형문선 설치', price: 0 },
        { id:'porch',            name:'현관팬트리 시스템가구', price: 0 },
        { id:'bedroom',          name:'드레스룸 - 화장대+드레스룸도어+시스템선반', price: 0 },
        { id:'balconySystem',    name:'발코니 시스템가구', price: 0 },
        { id:'balconyRack',      name:'발코니 빨래건조대', price: 0 },
      ],
      balconyExtend: { price: 625 }
    },
    {
      id: 'T84C',
      name: '84C',
      supply: '전용 84.9926㎡',
      groups: [
        {
          units: [
            {dong:'103',ho:'2'},{dong:'103',ho:'3'},{dong:'106',ho:'1'},{dong:'106',ho:'2'},
            {dong:'109',ho:'2'},{dong:'109',ho:'3'},{dong:'111',ho:'2'},{dong:'111',ho:'3'},
            {dong:'112',ho:'1'},{dong:'112',ho:'2'},{dong:'117',ho:'1'},{dong:'117',ho:'2'},
            {dong:'120',ho:'2'},{dong:'120',ho:'3'},{dong:'121',ho:'2'},{dong:'121',ho:'3'}
          ],
          floorPrices: [
            { label:'1층',       count:14,  price:34142 },
            { label:'2층',       count:14,  price:34142 },
            { label:'필로티3층(103동3호,109동3호)', count:2, price:36242 },
            { label:'3층~4층',   count:30,  price:35292 },
            { label:'5층',       count:16,  price:36242 },
            { label:'6층',       count:16,  price:36892 },
            { label:'7층',       count:16,  price:36892 },
            { label:'8층~9층',   count:32,  price:37342 },
            { label:'10층 이상', count:138, price:37592 },
          ]
        },
        {
          units: [
            {dong:'104',ho:'2'},{dong:'104',ho:'3'},{dong:'105',ho:'1'},{dong:'105',ho:'2'},
            {dong:'107',ho:'2'},{dong:'107',ho:'3'},{dong:'108',ho:'2'},{dong:'108',ho:'3'},
            {dong:'110',ho:'1'},{dong:'110',ho:'2'},{dong:'115',ho:'2'},{dong:'115',ho:'3'},
            {dong:'116',ho:'2'},{dong:'116',ho:'3'}
          ],
          floorPrices: [
            { label:'1층',       count:13,  price:35142 },
            { label:'2층',       count:13,  price:35142 },
            { label:'필로티3층(110동1호)', count:1, price:37242 },
            { label:'3층~4층',   count:27,  price:36292 },
            { label:'5층',       count:14,  price:37242 },
            { label:'6층',       count:14,  price:37892 },
            { label:'7층',       count:14,  price:37892 },
            { label:'8층~9층',   count:28,  price:38342 },
            { label:'10층 이상', count:144, price:38592 },
          ]
        },
        {
          units: [
            {dong:'101',ho:'2'},{dong:'101',ho:'3'},{dong:'102',ho:'2'},{dong:'102',ho:'3'},
            {dong:'113',ho:'2'},{dong:'113',ho:'3'},{dong:'114',ho:'2'},{dong:'114',ho:'3'},
            {dong:'118',ho:'1'},{dong:'118',ho:'2'},{dong:'119',ho:'2'},{dong:'119',ho:'3'},
            {dong:'122',ho:'2'},{dong:'122',ho:'3'},{dong:'123',ho:'2'},{dong:'123',ho:'3'},
            {dong:'124',ho:'2'},{dong:'124',ho:'3'}
          ],
          floorPrices: [
            { label:'1층',       count:17,  price:36142 },
            { label:'2층',       count:17,  price:36142 },
            { label:'필로티3층(122동3호)', count:1, price:38242 },
            { label:'3층~4층',   count:35,  price:37292 },
            { label:'5층',       count:18,  price:38242 },
            { label:'6층',       count:18,  price:38892 },
            { label:'7층',       count:18,  price:38892 },
            { label:'8층~9층',   count:36,  price:39342 },
            { label:'10층 이상', count:112, price:39592 },
          ]
        }
      ],
      paidOptions: [
        { id:'kitchen', name:'주방 상판·벽 엔지니어드스톤(상급)+고급싱크볼', price: 332, mandatory: true },
        { id:'ac',      name:'시스템 에어컨 옵션1(거실,주방,침실1~3)', price: 750, mandatory: true },
      ],
      includedItems: [
        { id:'wallpad',          name:'월패드(10인치)', price: 0 },
        { id:'freeFloor',        name:'기본 강마루(침실: 강마루)', price: 0 },
        { id:'refrigerator',     name:'미설치(벽: 도배/하부: 걸레받이)', price: 0 },
        { id:'cooktop',          name:'가스3구', price: 0 },
        { id:'oven',             name:'오븐 가구하부장 설치', price: 0 },
        { id:'dishwasher',       name:'식기세척기 가구하부장 설치', price: 0 },
        { id:'cBathroom',        name:'공용욕실 - 일반 비데', price: 0 },
        { id:'iBathroom',        name:'부부욕실 - 일체형 비데', price: 0 },
        { id:'iBathroomTile',    name:'부부욕실 마감 - 기본 타일 시공', price: 0 },
        { id:'artwall',          name:'아트월(폴리싱타일(평판형디자인))+소파벽(시트판넬마감)+기본형 문선', price: 0 },
        { id:'hallwayWall',      name:'복도벽(폴리싱타일 마감+시트판넬 마감)', price: 0 },
        { id:'porch',            name:'침실2 시스템가구', price: 0 },
        { id:'bedroom',          name:'드레스룸 - 화장대+드레스룸도어+시스템선반', price: 0 },
        { id:'balconySystem',    name:'발코니 시스템가구', price: 0 },
        { id:'balconyRack',      name:'발코니 빨래건조대', price: 0 },
      ],
      balconyExtend: { price: 597 }
    }
  ]
};
