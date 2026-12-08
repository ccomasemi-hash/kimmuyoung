/* =====================================================================
   🏡 우리 어린이집 홈페이지 — 내용 파일

   ✏️ 홈페이지의 글자와 사진은 모두 이 파일 하나에서 바꿉니다.
      따옴표("  ") 안의 글자만 고치세요. 따옴표·쉼표·괄호는 지우지 마세요.

   📷 사진 바꾸는 법
      images 폴더에 내 사진을 넣고, 아래 photo: "images/파일이름.jpg" 의
      파일 이름을 내 사진 이름으로 바꾸면 됩니다.
      (같은 이름으로 덮어써도 됩니다. 예: images/hero.jpg 를 내 사진으로 교체)

   🙈 칸 숨기기
      필요 없는 칸은 show: true 를 show: false 로 바꾸면 홈페이지에서 사라집니다.
   ===================================================================== */

const SITE = {
  /* ---------- 기본 정보 ---------- */
  name: "퇴계연꽃어린이집",                 // 어린이집 이름 (맨 위 왼쪽, 브라우저 탭 제목)
  subName: "국공립",                    // 이름 위 작은 글자 (없으면 "" 로 비워두기)
  logo: "images/logo.jpg",              // 로고 그림 (맨 위 왼쪽 동그라미), 없으면 "" → 🌱 표시
  logoFull: "images/logo-full.jpg",     // 큰 로고 그림 (맨 아래에 표시), 없으면 ""
  phone: "033-262-2297",
  address: "강원특별자치도 춘천시 퇴계공단1길 18",
  description: "아이의 하루가 행복한 추억이 되는 곳, 퇴계연꽃어린이집입니다.", // 카톡·검색에 보이는 소개

  /* ---------- 맨 위 큰 사진 ---------- */
  hero: {
    photo: "images/hero-garden.jpg",
    title: "아이의 하루가\n행복한 추억이 되는 곳",   // \n 은 줄바꿈
    text: "오늘도 아이들은 웃고, 놀고, 배우며\n자신만의 속도로 자랍니다.",
    button1: "입학 안내",
    button2: "우리 이야기",
  },

  /* ---------- 우리의 하루 (사진 2장) ---------- */
  day: {
    show: true,
    title: "우리의 하루",
    text: "작은 손으로 흙을 만지고, 친구와 함께 웃으며,\n자연 속에서 배우는 하루.",
    photos: ["images/building-bright.jpg", "images/playground.jpg"],
    badges: [
      { icon: "🌳", text: "자연을 느껴요" },
      { icon: "💚", text: "마음을 나눠요" },
      { icon: "🙌", text: "스스로 해봐요" },
    ],
  },

  /* ---------- 어린이집 소개 · 원장 인사말 ---------- */
  about: {
    show: true,
    title: "어린이집 소개",
    photo: "images/director.jpg",
    headline: "아이들의 웃음이 꽃피고,\n행복한 꿈이 자라는 곳",
    greeting:
      "퇴계연꽃어린이집에 오신 것을 환영합니다.\n\n" +
      "안녕하십니까?\n퇴계연꽃어린이집 원장입니다.\n\n" +
      "소중한 아이들의 첫 성장의 순간을 함께할 수 있음에 감사하며, 퇴계연꽃어린이집을 찾아주신 모든 분들을 진심으로 환영합니다.\n\n" +
      "아이들은 저마다 다른 빛깔과 속도로 자라나는 소중한 존재입니다.\n\n" +
      "우리 어린이집은 아이 한 명 한 명의 개성과 마음을 존중하며, 아이들이 주도하는 놀이 속에서 스스로 탐색하고 발견하며 배움의 즐거움을 경험할 수 있도록 지원하고 있습니다.\n\n" +
      "또한 자연과 더불어 살아가는 경험, 서로를 배려하고 존중하는 마음, 일상 속 작은 실천을 통해 건강한 인성과 지속가능한 미래를 만들어 가고자 합니다.\n\n" +
      "무엇보다 아이들이 마음껏 웃고, 안전하게 생활하며, 사랑받고 있다는 믿음 속에서 행복하게 성장할 수 있도록 따뜻한 보육환경을 만들어 가겠습니다.\n\n" +
      "아이를 키우는 일은 어린이집과 가정이 함께하는 소중한 동행이라고 생각합니다. 부모님과 끊임없이 소통하고 신뢰를 쌓으며 아이들의 오늘과 내일을 함께 응원하겠습니다.\n\n" +
      "아이들의 웃음이 꽃처럼 피어나고, 저마다의 꿈이 아름답게 자라나는 곳!\n\n" +
      "퇴계연꽃어린이집이 아이들에게는 행복한 놀이터가 되고, 부모님께는 믿고 맡길 수 있는 든든한 동반자가 되겠습니다.\n\n" +
      "감사합니다.",
    sign: "퇴계연꽃어린이집 원장 김무영 드림",
    // 자랑거리 (개원, 평가, 선정 등) — 줄을 더하거나 지워도 됩니다
    highlights: [
      { big: "1993. 12. 31", small: "퇴계연꽃어린이집 개원" },
      { big: "평가제 유지", small: "한국보육교육진흥원 어린이집평가인증" },
      { big: "열린어린이집", small: "4년 연속 선정" },
    ],
    // 소개 아래에 나오는 사진들 — 줄을 더하거나 지워도 됩니다
    gallery: [
      { photo: "images/about-autumn.jpg", text: "알록달록 단풍이 물든 가을의 우리 어린이집" },
      { photo: "images/about-winter.jpg", text: "하얀 눈꽃이 핀 겨울의 우리 어린이집" },
    ],
    // 자연환경 소개 — photos 줄을 더하거나 바꿔도 됩니다
    nature: {
      title: "자연과 함께 자라는 우리 어린이집",
      text: "퇴계연꽃어린이집 마당에는 여름마다 연꽃이 피는 연못과 아이들이 직접 가꾸는 텃밭, 열매가 열리는 과일나무가 있습니다. 연잎 위에 맺힌 빗방울, 연못가에 놀러 온 개구리, 쑥쑥 자라는 채소와 빨갛게 익는 앵두를 날마다 가까이에서 보고 만지며, 아이들은 자연의 모든 생명을 소중히 여기는 마음을 키워 갑니다.",
      points: [
        { icon: "🪷", name: "연꽃 연못", text: "연꽃과 개구리가 사는 작은 생태 연못" },
        { icon: "🥬", name: "텃밭", text: "모종을 심고 기르고 거두는 우리 밭" },
        { icon: "🍎", name: "과일나무", text: "사과·앵두가 열리는 나무 관찰" },
        { icon: "🌳", name: "사계절 마당", text: "꽃, 단풍, 눈을 계절마다 만나요" },
      ],
      photos: [
        { photo: "images/lotus.jpg", text: "여름이면 연꽃이 가득 피는 연못" },
        { photo: "images/story-pond.jpg", text: "생명이 살아 숨 쉬는 연못" },
        { photo: "images/nature-corn.jpg", text: "옥수수가 쑥쑥 자라는 우리 텃밭" },
      ],
    },
  },

  /* ---------- 우리 어린이집 캐릭터 ---------- */
  mascot: {
    show: true,
    title: "우리 어린이집 캐릭터",
    photo: "images/logo-full.jpg",
    headline: "연꽃처럼 활짝 웃는\n우리 친구들을 소개합니다",
    text: "퇴계연꽃어린이집의 캐릭터는 연꽃 모자를 쓴 두 친구예요.\n" +
      "여름이면 우리 마당 연못에 피어나는 연꽃처럼, 아이들의 웃음이 날마다 활짝 피어나기를 바라는 마음을 담았습니다.",
    // 캐릭터에 담은 뜻 — 줄을 더하거나 지워도 됩니다
    points: [
      { icon: "🌸", name: "연꽃 모자", text: "우리 마당에 피어나는 연꽃" },
      { icon: "😊", name: "활짝 웃는 얼굴", text: "아이들의 행복한 하루" },
      { icon: "🙌", name: "두 팔 벌린 모습", text: "언제나 반갑게 맞이하는 마음" },
    ],
  },

  /* ---------- 원내 시설 안내 ---------- */
  facility: {
    show: true,
    title: "원내 시설 안내",
    text: "아이들이 안전하고 즐겁게 생활할 수 있도록 깨끗하고 따뜻한 공간을 가꾸고 있습니다.",
    // 시설을 더 넣고 싶으면 { icon, name, text, photo } 한 줄을 복사해 붙이세요
    items: [
      { icon: "🏡", name: "건물 외관", text: "나무와 꽃으로 둘러싸인 우리 어린이집", photo: "images/building.jpg" },
      { icon: "🤸", name: "유희실", text: "높은 천장 아래 마음껏 뛰고 구르는 넓은 신체놀이 공간", photo: "images/fac-hall.jpg" },
      { icon: "👶", name: "영아 보육실", text: "말랑한 놀이 매트와 아늑한 쉼터가 있는 따뜻한 교실", photo: "images/fac-infant.jpg" },
      { icon: "🏠", name: "보육실", text: "작은 집과 소꿉놀이 영역에서 상상력이 자라는 교실", photo: "images/fac-toddler.jpg" },
      { icon: "🧸", name: "보육실", text: "햇살 가득한 창가에서 함께 놀고 쉬는 교실", photo: "images/fac-room2.jpg" },
      { icon: "✏️", name: "유아 보육실", text: "놀이터가 내다보이는 넓고 밝은 유아반 교실", photo: "images/fac-preschool.jpg" },
      { icon: "🍚", name: "급식실", text: "매일 깨끗하게 관리하며 정성껏 음식을 준비하는 조리실", photo: "images/fac-kitchen.jpg" },
      { icon: "🫧", name: "세면실", text: "아이 키에 맞춘 세면대에서 스스로 손을 씻어요", photo: "images/fac-washroom.jpg" },
      { icon: "🚻", name: "유아 화장실", text: "안전 손잡이와 유아용 변기를 갖춘 깨끗한 화장실", photo: "images/fac-restroom.jpg" },
      { icon: "🛝", name: "실외 놀이터", text: "미끄럼틀과 오르기 놀이를 마음껏 즐기는 곳", photo: "images/playground.jpg" },
      { icon: "🌸", name: "연꽃 정원", text: "여름이면 연꽃이 피어나는 자연 관찰 정원", photo: "images/lotus.jpg" },
      { icon: "🚌", name: "통학 차량", text: "안전하게 등원과 하원을 함께하는 차량", photo: "images/fac-bus.jpg" },
    ],
  },

  /* ---------- 교육 이야기 (특색 프로그램) ---------- */
  // 중점 과제 (연꽃 중점 추진 계획) — show: false 로 바꾸면 숨겨집니다
  focus: {
    show: true,
    title: "연꽃 중점 과제",
    text: "퇴계연꽃어린이집은 표준보육과정을 바탕으로 다양한 체험 활동과 생태 중심·명상 프로그램을 아이들의 발달과 흥미에 맞게 보육과정에 녹여 운영합니다. 아이들이 본래 가진 선하고 지혜로운 마음을 일깨우고, 나와 남을 함께 이롭게 하는 힘을 기르며, 자연의 모든 생명을 소중히 여기는 마음을 키우도록 인성교육에 힘쓰고 있습니다.",
    items: [
      { icon: "📚", name: "놀이중심 보육과정", sub: "1~2세 2024 개정 표준보육과정 · 3~5세 누리과정",
        photos: ["images/focus-play.jpg"], photoPos: "bottom",
        points: [
        "1단계 · 교사 교육과 연구로 아이들의 놀이를 깊이 이해해요",
        "2단계 · 놀이와 배움을 잇고, 다양한 지원 활동을 펼쳐요",
        "3단계 · 보육과정을 돌아보고 평가해 다음 놀이에 반영해요",
      ] },
      { icon: "🌏", name: "우주만물은 내 친구", sub: "친환경 · 인성 · 명상",
        photos: ["images/focus-walk.jpg", "images/focus-logs.jpg", "images/focus-nature-art.jpg", "images/focus-garden.jpg"],
        points: [
        "숲 유치원 체험활동 (만 4~5세)",
        "사람과 마음을 나누는 교감 명상",
        "텃밭·꽃밭 가꾸기, 동식물 기르기",
        "폐식용유로 친환경 세제 만들기",
        "매주 수요일 ‘잔반 없는 날’",
        "환경 캠페인 준비와 참여",
      ] },
      { icon: "🙇", name: "기본생활습관 지도", sub: "바른 습관이 몸에 배도록", points: [
        "도덕성과 공동체 의식을 갖춘 건강한 시민으로 자라요",
        "질서·예절·근검·절약·청결·환경 교육을 생활 속에서 실천해요",
        "골고루 바르게 먹는 식사 습관을 길러요",
      ] },
      { icon: "🪁", name: "전통문화교육", sub: "우리 것을 가까이, 즐겁게", points: [
        "우리나라 전통문화를 자주 접하며 정서적 안정과 인성 발달을 도와요",
        "다양한 교구와 전통놀이로 친숙해지고, 관심을 갖고 즐겁게 참여해요",
      ] },
      { icon: "🤝", name: "영유아 권리 존중", sub: "아이의 목소리에 귀 기울여요", points: [
        "아이 스스로 원하는 것을 말하고, 친구와 의견을 나누며 함께 정해요",
        "‘우리 반이 고른 급식 먹는 날’, ‘마음대로의 날’을 운영해요",
        "교직원은 어린이집이 밝고 행복한 안식처가 되도록 마음과 환경 모두 든든히 지원해요",
      ] },
      { icon: "👩‍🏫", name: "행복한 교사", sub: "행복한 교사가 행복한 아이를 만듭니다", points: [
        "아이들을 바르게 가르치기 위해 교사 교육과 연수를 꾸준히 이어가요",
        "배우고자 하는 교사에게 성장의 기회를 주는 어린이집이 되고자 해요",
      ] },
    ],
  },

  edu: {
    show: true,
    title: "교육 이야기",
    quote: "놀이는 아이의 본능이고, 아이들은 놀이하며 배우고 자랍니다.",
    text: "영유아·놀이중심의 표준보육과정을 바탕으로, 아이의 흥미와 관심에서 출발한 놀이 속에서 자연스럽게 배움이 일어나도록 하루를 꾸립니다.",
    // photo 를 "" 로 비우면 그림 없이 아이콘만 크게 나옵니다
    programs: [
      { icon: "🖐️", name: "오감놀이", text: "오감 발달과 정서적 안정, 사회성을 키우는 감각놀이", photo: "images/soil-play.jpg" },
      { icon: "🌲", name: "숲놀이", text: "자연을 관찰하고 자연물로 놀이하며 생태 감수성을 깨워요", photo: "images/forest-play.jpg" },
      { icon: "📖", name: "그림책놀이", text: "생각 근육과 마음 근육을 키워 주는 독서 활동", photo: "images/edu-picturebook.jpg" },
      { icon: "💚", name: "마음놀이", text: "내 마음을 알고 친구 마음을 살피는 정서 놀이", photo: "images/edu-mind-art.jpg" },
      { icon: "🪁", name: "전통문화놀이", text: "떡 만들기, 전통놀이, 세시풍속으로 우리 문화를 몸으로 느껴요", photo: "images/edu-tradition-art.jpg" },
      { icon: "🌱", name: "농사이야기", text: "씨앗을 심고 물을 주며 기르고 거두는 기쁨을 함께 나눠요", photo: "images/farm-cucumber.jpg" },
    ],
  },

  /* ---------- 하루 일과 ---------- */
  routine: {
    show: true,
    title: "우리의 하루 일과",
    items: [
      { time: "07:30", name: "등원 및 맞이하기", text: "선생님과 반갑게 인사하며 하루를 열어요" },
      { time: "09:00", name: "오전 간식", text: "손을 씻고 바르게 앉아 간식을 먹어요" },
      { time: "09:30", name: "자유놀이 · 실외활동", text: "흥미에 따라 마음껏 놀고 바깥에서 뛰놀아요" },
      { time: "11:40", name: "점심식사 · 이닦기", text: "골고루 먹고 스스로 이를 닦아요" },
      { time: "12:30", name: "휴식 · 낮잠", text: "편안하게 몸과 마음을 쉬어요" },
      { time: "15:00", name: "오후 간식 · 자유놀이", text: "간식을 먹고 좋아하는 놀이를 이어가요" },
      { time: "16:00", name: "귀가 · 연장보육", text: "기본보육 귀가, 연장보육반은 저녁까지 함께해요" },
    ],
  },

  /* ---------- 오늘의 풍경 (활동 사진) ---------- */
  story: {
    show: true,
    title: "작은 연꽃들의 이야기",
    // 처음에 보여 줄 사진 수 (나머지는 "더 보기" 단추를 누르면 나와요)
    firstShow: 12,
    // 사진을 더 넣고 싶으면 { photo: "...", text: "..." }, 한 줄을 복사해 붙이세요
    items: [
      { photo: "images/lotus.jpg", text: "여름이면 연꽃이 피는 우리 마당" },
      { photo: "images/autumn-walk.jpg", text: "알록달록 단풍길 가을 나들이" },
      { photo: "images/leaves-play.jpg", text: "바스락바스락 낙엽 놀이" },
      { photo: "images/day100.jpg", text: "우리가 함께한 100일" },
      { photo: "images/sports-day.jpg", text: "가족과 함께한 가을 운동회" },
      { photo: "images/farm-play.jpg", text: "가족과 함께한 농장 놀이 체험" },
      { photo: "images/puppet-show.jpg", text: "두근두근 인형극 보는 날" },
      { photo: "images/snow-day.jpg", text: "하얀 눈이 내린 우리 어린이집" },
      { photo: "images/garden-cucumber.jpg", text: "우리 텃밭에서 직접 딴 오이" },
      { photo: "images/story-planting.jpg", text: "텃밭에 모종을 심는 날" },
      { photo: "images/story-potato.jpg", text: "영차영차, 우리 손으로 캔 감자" },
      { photo: "images/story-blocks.jpg", text: "블록으로 만든 우리 마을 놀이" },
      { photo: "images/story-leaf-bracelet.jpg", text: "가을을 손목에 담았어요, 낙엽 팔찌 만들기" },
      { photo: "images/story-pond.jpg", text: "연못에는 누가 살고 있을까?" },
      { photo: "images/story-garden1.jpg", text: "고추·가지·감자가 자라는 우리 텃밭" },
      { photo: "images/story-garden2.jpg", text: "쑥쑥 자라는 상추와 양배추" },
      { photo: "images/story-garden3.jpg", text: "고구마·수박·참외 모종을 심었어요" },
      { photo: "images/story-cherry.jpg", text: "빨갛게 익은 앵두 따기" },
      { photo: "images/story-painting.jpg", text: "알록달록 물감 그림 놀이" },
      { photo: "images/story-farm-photo.jpg", text: "초록 목장에서 젖소 친구들과 찰칵" },
      { photo: "images/story-color-rain.jpg", text: "알록달록 색깔 비 놀이" },
      { photo: "images/story-tomato.jpg", text: "말랑말랑 토마토 촉감 놀이" },
      { photo: "images/story-dino1.jpg", text: "공룡 친구들과 놀아요" },
      { photo: "images/story-dino2.jpg", text: "커다란 공룡이 나타났어요!" },
      { photo: "images/story-sea.jpg", text: "푸른 바다에서 해녀 놀이" },
      { photo: "images/story-horse.jpg", text: "말에게 여물을 주어요" },
      { photo: "images/story-harvest.jpg", text: "황금 들판 가을 추수 놀이" },
      { photo: "images/story-cpr1.jpg", text: "심폐소생술을 배워요" },
      { photo: "images/story-cpr2.jpg", text: "119 안전 체험 교실" },
      { photo: "images/story-family1.jpg", text: "연꽃 가족운동회, 엄마 아빠와 함께 걸어요" },
      { photo: "images/story-family2.jpg", text: "연꽃 가족운동회, 출렁출렁 빨간 물결" },
      { photo: "images/story-family3.jpg", text: "연꽃 가족운동회, 다 함께 줄다리기" },
      { photo: "images/story-pool1.jpg", text: "시원한 여름 물놀이" },
      { photo: "images/story-pool2.jpg", text: "튜브 타고 첨벙첨벙" },
      { photo: "images/story-eco.jpg", text: "환경사랑 지킴이 캠페인" },
      { photo: "images/story-box-car.jpg", text: "상자 자동차 타고 출발!" },
      { photo: "images/story-day100b.jpg", text: "100일 축하 잔치" },
      { photo: "images/story-stepping.jpg", text: "알록달록 징검다리 신체 놀이" },
    ],
    moreText: "더 많은 이야기 보기",
    moreLink: "",   // 블로그·인스타 주소 (예: "https://blog.naver.com/..."), 없으면 "" → 단추 숨김
  },

  /* ---------- 입학 안내 ---------- */
  enroll: {
    show: true,
    title: "입학 안내",
    hours: [
      { name: "어린이집 운영", time: "평일 07:30 ~ 19:30" },
      { name: "기본보육", time: "09:00 ~ 16:00" },
      { name: "연장보육", time: "16:00 ~ 19:30" },
    ],
    steps: ["입소 대기 신청", "입소 상담", "구비서류 준비", "입소"],
    note: "정부지원 보육료가 적용되며, 입소 순위와 자세한 절차는 전화로 친절히 안내해 드립니다.",
  },

  /* ---------- 오시는 길 ---------- */
  location: {
    show: true,
    title: "오시는 길",
    photo: "images/gate.jpg",       // 정문 사진 (예: "images/gate.jpg"), 없으면 ""
    mapImage: "images/map.jpg",    // 약도 그림 (예: "images/map.jpg"), 넣으면 움직이는 지도 대신 이 그림이 나옵니다
    showMap: true,   // 주소로 지도를 자동으로 보여 줍니다 (지도가 이상하면 false)
  },

  /* ---------- 맨 아래 링크 (없으면 "" 로) ---------- */
  links: {
    blog: "",        // 네이버 블로그
    instagram: "",   // 인스타그램
    cafe: "",        // 네이버 카페 / 밴드
    waitlist: "https://www.childcare.go.kr",   // 임신육아종합포털 아이사랑 (입소대기)
  },
};
