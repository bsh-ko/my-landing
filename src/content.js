const content = {
  brand: '한끼반찬',
  navigation: {
    home: '한끼반찬 홈',
    label: '페이지 메뉴',
    cta: '오픈 소식',
    links: [
      { href: '#concerns', label: '고민 공감' },
      { href: '#solution', label: '서비스 소개' },
      { href: '#how-it-works', label: '이용 방법' },
      { href: '#faq', label: '자주 묻는 질문' },
    ],
  },
  hero: {
    eyebrow: '오늘 저녁, 집밥처럼 든든하게',
    title: '퇴근길에 만나는,\n혼자 먹기 좋은 반찬',
    description: '1인분 소포장 반찬을 고르고, 퇴근 시간에 맞춰 받아보세요.',
    cta: '이용 방법 보기',
    note: '내가 고른 메뉴로 차리는 오늘의 한 끼',
    visualLabel: '밥과 정갈한 반찬으로 차린 한 끼',
    visual: {
      riceLabel: '밥',
      topIcon: '☀',
      topLabel: '오늘 저녁도 든든하게',
      bottomIcon: '♡',
      bottomLabel: '혼자 먹기 딱 좋은 양',
    },
  },
  concerns: {
    eyebrow: '매일의 한 끼',
    title: '이런 날, 익숙하신가요?',
    description: '혼자 먹을 한 끼를 챙기는 일이 매일의 고민이 되지 않도록.',
    items: [
      { icon: '🥬', text: '장을 봐도 식재료가 남아요' },
      { icon: '🕰️', text: '퇴근하고 요리할 시간이 부족해요' },
      { icon: '🍜', text: '간편식만 자꾸 찾게 돼요' },
    ],
  },
  solution: {
    eyebrow: '한끼반찬이 준비했어요',
    title: '혼자 먹는 한 끼에 맞춘 반찬',
    description: '필요한 만큼 고르고, 편한 시간에 받아보세요.',
    items: [
      {
        icon: '🥣',
        title: '1인분 소포장',
        description: '혼자 먹기 좋은 양으로 준비해요',
      },
      {
        icon: '🛵',
        title: '퇴근 시간 맞춤 배송',
        description: '퇴근 시간에 맞춰 받아볼 수 있어요',
      },
      {
        icon: '🗓️',
        title: '주간 메뉴 선택',
        description: '이번 주 메뉴를 직접 골라요',
      },
    ],
  },
  steps: {
    eyebrow: '이용 방법',
    title: '이용 방법은 간단해요',
    description: '원하는 메뉴를 고르면 저녁 준비가 한결 가벼워져요.',
    items: [
      { icon: '☑', title: '주간 메뉴를 골라요', description: '이번 주 먹고 싶은 반찬을 선택해요.' },
      { icon: '🥘', title: '반찬을 준비해요', description: '고른 반찬을 정성껏 준비해요.' },
      { icon: '🏡', title: '퇴근 시간에 맞춰 받아요', description: '집에 도착할 시간에 맞춰 전달해요.' },
    ],
  },
  faq: {
    eyebrow: '자주 묻는 질문',
    title: '궁금한 점을 모았어요',
    description: '한끼반찬에 대해 자주 궁금해하시는 내용을 확인해 보세요.',
    items: [
      {
        question: '혼자 먹기 좋은 양으로 주문할 수 있나요?',
        answer: '네. 한끼반찬은 1인분 소포장 반찬을 중심으로 준비해요.',
      },
      {
        question: '반찬은 언제 받아볼 수 있나요?',
        answer: '퇴근 시간에 맞춰 받아보실 수 있도록 배송을 준비하고 있어요.',
      },
      {
        question: '이번 주 반찬 메뉴를 직접 고를 수 있나요?',
        answer: '네. 주간 메뉴 중에서 먹고 싶은 반찬을 직접 선택할 수 있어요.',
      },
    ],
  },
  waitlist: {
    eyebrow: '곧 만나요',
    title: '한끼반찬 소식을 가장 먼저 받아보세요',
    description: '오픈 소식을 이메일로 안내해 드릴게요.',
    emailLabel: '이메일 주소',
    emailPlaceholder: '이메일 주소를 입력해 주세요',
    submit: '등록하기',
    error: '이메일 주소 형식을 확인해 주세요.',
    duplicate: '이미 등록된 이메일 주소예요.',
    done: '대기자로 등록되었어요. 오픈 소식을 이메일로 안내해 드릴게요.',
    storageError: '등록 정보를 저장하지 못했어요. 잠시 후 다시 시도해 주세요.',
    count: '이 브라우저에서 등록된 대기자: {count}명',
  },
  footer: {
    copy: '혼자 먹는 저녁도 따뜻하고 든든하게.',
  },
}

export default content
