const content = {
  brand: {
    name: '밑빠진 독에 개인정보',
    mark: '독',
    tagline: '개인정보 대응 가이드',
  },
  navigation: {
    label: '페이지 메뉴',
    links: [
      { label: '문제 공감', href: '#problem' },
      { label: '해결 방식', href: '#solution' },
      { label: '자주 묻는 질문', href: '#faq' },
      { label: '기대 효과', href: '#benefits' },
      { label: '개인정보 안내', href: '#privacy' },
    ],
    action: '서비스 소개',
    actionHref: '#updates',
  },
  theme: {
    darkLabel: '다크 모드',
    lightLabel: '라이트 모드',
    switchToDark: '다크 모드로 전환',
    switchToLight: '라이트 모드로 전환',
  },
  hero: {
    eyebrow: '내 정보가 있는 곳부터, 대응 방법까지',
    title: '개인정보 유출, 어디서부터 대응할지 막막하다면',
    description:
      '내 정보가 있는 사이트를 모아보고 유출 여부와 가능한 대응 방법을 확인해보세요.',
    action: '대기자 등록하기',
    actionHref: '#waitlist',
    visualLabel: '한눈에 확인하는 개인정보 현황',
    visualStatus: '준비 중인 서비스 미리보기',
    siteCount: '등록된 사이트',
    siteCountValue: '한곳에서',
    leakStatus: '유출 여부',
    leakStatusValue: '차례로 확인',
    responseStatus: '대응 방법',
    responseStatusValue: '필요한 조치 찾기',
    visualFootnote: '사이트별 정보를 모아 대응의 첫걸음을 도와드려요.',
  },
  problem: {
    id: 'problem',
    eyebrow: '공감',
    title: '유출 사실을 알아도, 대응은 막막하니까',
    description:
      '내 정보가 있는 사이트가 많을수록 유출 여부를 확인하고 보상이나 대응 방법을 찾는 일이 번거로워집니다.',
    cards: [
      '내 정보가 어느 사이트에 있는지 파악하기 어려워요.',
      '사이트마다 유출 여부를 확인하기 번거로워요.',
      '보상이나 대응 방법을 일일이 찾아야 해요.',
    ],
  },
  solution: {
    id: 'solution',
    eyebrow: '해결 방식',
    title: '흩어진 정보와 대응 방법을 한곳에서',
    description:
      '내 정보를 가진 사이트부터 유출 여부, 대응 방법까지 차례로 확인할 수 있도록 준비하고 있어요.',
    steps: [
      {
        title: '사이트 모아보기',
        description: '내 개인정보를 가지고 있는 사이트를 한곳에 모아요.',
      },
      {
        title: '유출 여부 확인하기',
        description: '유출된 사이트를 정리해 확인할 수 있어요.',
      },
      {
        title: '대응 방법 살펴보기',
        description:
          '사이트별 보상이나 대응 방법을 확인하고 필요한 조치를 찾을 수 있어요.',
      },
    ],
  },
  faq: {
    id: 'faq',
    eyebrow: '자주 묻는 질문',
    title: '궁금한 점을 확인해보세요',
    items: [
      {
        question: '대기자 등록을 위해 이메일을 입력해야 하나요?',
        answer:
          '이메일을 등록하면 대기자 명단에 저장돼요. 입력한 주소는 이 브라우저의 localStorage에만 저장되며 서버로 전송되지 않습니다.',
      },
      {
        question: '어떤 정보를 한곳에서 확인할 수 있나요?',
        answer:
          '내 개인정보가 등록된 사이트와 유출 여부, 사이트별 보상이나 대응 방법을 확인할 수 있도록 서비스를 준비하고 있어요.',
      },
      {
        question: '유출 피해에 대한 보상도 받을 수 있나요?',
        answer:
          '보상을 보장하거나 대신 신청해드리는 서비스는 아니에요. 사이트별로 공개된 보상·대응 방법을 확인하고 필요한 조치를 찾도록 돕는 것을 목표로 합니다.',
      },
    ],
  },
  benefits: {
    id: 'benefits',
    eyebrow: '기대할 수 있는 도움',
    title: '찾는 시간을 줄이고, 다음에 할 일을 확인하세요',
    cards: [
      {
        title: '한곳에서 보기',
        description: '내 정보가 있는 사이트를 모아 확인해요.',
      },
      {
        title: '유출 여부 파악하기',
        description: '유출된 사이트를 정리해 살펴봐요.',
      },
      {
        title: '대응 방법 찾기',
        description: '보상이나 대응 방안을 확인해요.',
      },
    ],
  },
  privacy: {
    id: 'privacy',
    eyebrow: '이메일·개인정보 안내',
    title: '대기자 등록 전에 확인하세요',
    description:
      '대기자 등록 이메일은 이 브라우저에만 저장되며 서버로 전송되지 않습니다.',
    link: '개인정보 처리 안내',
    detailsId: 'privacy-details',
    details:
      '입력한 이메일은 대기자 등록을 위해 현재 브라우저의 localStorage에 저장됩니다. 서버로 전송되거나 다른 기기와 공유되지 않으며, 브라우저의 사이트 데이터에서 삭제할 수 있어요.',
  },
  updates: {
    id: 'updates',
    eyebrow: '서비스 준비 중',
    title: '서비스 소식을 이메일로 받아보세요',
    description:
      '서비스 소식을 받아볼 이메일을 등록해보세요. 입력한 주소는 이 브라우저에만 저장됩니다.',
    action: '대기자 등록하기',
    actionHref: '#waitlist',
  },
  waitlist: {
    id: 'waitlist',
    eyebrow: '대기자 등록',
    title: '서비스 소식을 가장 먼저 받아보세요',
    description:
      '이메일을 등록하면 이 브라우저에 저장돼요. 아직 서버로 전송되거나 알림이 발송되지는 않습니다.',
    emailLabel: '이메일 주소',
    emailPlaceholder: '이메일 주소',
    button: '등록하기',
    error: '올바른 이메일 주소를 입력해주세요.',
    done: '등록했어요. 이메일은 이 브라우저에 저장되어 있어요.',
    storageError: '브라우저 저장소를 읽거나 쓸 수 없어요. 브라우저 설정을 확인해주세요.',
    count: '이 브라우저에서 등록된 대기자: {count}명',
  },
  footer: {
    note: '개인정보 유출 대응의 첫걸음, 밑빠진 독에 개인정보',
    backToTop: '맨 위로 이동',
  },
}

export default content
