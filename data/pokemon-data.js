// 포켓몬 자연사 박물관 — 4개 전시관 · 24마리 전설/환상 위주 도감 데이터

export const TYPE_THEMES = {
  psychic: {
    ko: '에스퍼',
    color: '#e85d9e',
    accent: '#c084fc',
    bgStart: '#1f1135',
    bgMid: '#3a1c5c',
    bgEnd: '#190e2b',
    roomLabel: '신비의 성운 전시실',
    icon: '🔮',
    particleType: 'psychic'
  },
  ice: {
    ko: '얼음',
    color: '#0891b2',
    accent: '#bae6fd',
    bgStart: '#0c273d',
    bgMid: '#154e73',
    bgEnd: '#0b1e30',
    roomLabel: '만년설 빙하 전시실',
    icon: '❄️',
    particleType: 'ice'
  },
  electric: {
    ko: '전기',
    color: '#ca8a04',
    accent: '#fde047',
    bgStart: '#1e1b0d',
    bgMid: '#3f340e',
    bgEnd: '#141208',
    roomLabel: '뇌전 에너지 전시실',
    icon: '⚡',
    particleType: 'electric'
  },
  fire: {
    ko: '불꽃',
    color: '#fb923c',
    accent: '#f87171',
    bgStart: '#2d110a',
    bgMid: '#632010',
    bgEnd: '#1f0c08',
    roomLabel: '화산 용암 전시실',
    icon: '🔥',
    particleType: 'fire'
  },
  dragon: {
    ko: '드래곤',
    color: '#818cf8',
    accent: '#34d399',
    bgStart: '#101936',
    bgMid: '#1f3266',
    bgEnd: '#0b1124',
    roomLabel: '고대 천공 신전실',
    icon: '🐉',
    particleType: 'dragon'
  },
  water: {
    ko: '물',
    color: '#38bdf8',
    accent: '#2dd4bf',
    bgStart: '#082538',
    bgMid: '#0e4c6b',
    bgEnd: '#061a29',
    roomLabel: '심해 수족관 전시실',
    icon: '🌊',
    particleType: 'water'
  },
  grass: {
    ko: '풀',
    color: '#4ade80',
    accent: '#a3e635',
    bgStart: '#0e2918',
    bgMid: '#1d4f2e',
    bgEnd: '#0a1f12',
    roomLabel: '햇살 유리 온실관',
    icon: '🌿',
    particleType: 'grass'
  },
  ground: {
    ko: '땅',
    color: '#d97706',
    accent: '#f59e0b',
    bgStart: '#29190b',
    bgMid: '#543214',
    bgEnd: '#1c1108',
    roomLabel: '태초 대지 암석실',
    icon: '⛰️',
    particleType: 'ground'
  },
  steel: {
    ko: '강철',
    color: '#94a3b8',
    accent: '#38bdf8',
    bgStart: '#121b26',
    bgMid: '#243547',
    bgEnd: '#0c131c',
    roomLabel: '시공 메탈릭 전시실',
    icon: '⚙️',
    particleType: 'steel'
  },
  normal: {
    ko: '노말',
    color: '#c98a1c',
    accent: '#fef3c7',
    bgStart: '#241d10',
    bgMid: '#4f3f1d',
    bgEnd: '#1a140b',
    roomLabel: '창조의 황금 성소',
    icon: '✨',
    particleType: 'divine'
  },
  ghost: {
    ko: '고스트',
    color: '#a855f7',
    accent: '#f43f5e',
    bgStart: '#180d24',
    bgMid: '#311647',
    bgEnd: '#11081a',
    roomLabel: '반전세계 미궁실',
    icon: '👻',
    particleType: 'ghost'
  },
  dark: {
    ko: '악',
    color: '#6366f1',
    accent: '#c026d3',
    bgStart: '#0d0b1a',
    bgMid: '#1e1738',
    bgEnd: '#080712',
    roomLabel: '초승달 월식 전시실',
    icon: '🌙',
    particleType: 'dark'
  },
  flying: {
    ko: '비행',
    color: '#7dd3fc',
    accent: '#e0f2fe',
    bgStart: '#0e2840',
    bgMid: '#1b4d75',
    bgEnd: '#091b2e',
    roomLabel: '구름 전망대',
    icon: '🪶',
    particleType: 'wind'
  }
};

export const HALLS = [
  {
    id: 'kanto',
    number: '제1관',
    name: '관동관',
    subtitle: '태초의 전설과 신비의 홀',
    badge: '🏛️',
    stampTitle: '관동 마스터 도장',
    stampColor: '#d9534f',
    themeColor: '#c94a4a',
    ambientNote: '관동 지방의 전설의 새 삼총사와 유전자의 신비 뮤·뮤츠, 그리고 바다를 수호하는 망나뇽을 만나는 첫 번째 전시관입니다.',
    docentIntro: '호호! 어서 오세요, 꼬마 탐험가님! 이곳은 포켓몬 역사가 시작된 제1관 관동관입니다. 전설의 새들과 신비로운 뮤츠를 가까이서 살펴보세요!'
  },
  {
    id: 'johto',
    number: '제2관',
    name: '성도관',
    subtitle: '신화와 종탑의 전당',
    badge: '⛩️',
    stampTitle: '성도 마스터 도장',
    stampColor: '#d49a2a',
    themeColor: '#c78a1e',
    ambientNote: '하늘과 바다를 다스리는 칠색조·루기아, 불탄 탑의 전설 삼수, 그리고 숲의 시간을 여행하는 세레비가 전시되어 있습니다.',
    docentIntro: '호오~ 여기는 오래된 전설이 숨 쉬는 제2관 성도관이에요! 무지개 빛 칠색조와 바다의 수호신 루기아가 기다리고 있답니다.'
  },
  {
    id: 'hoenn',
    number: '제3관',
    name: '호연관',
    subtitle: '대자연과 우주의 천문관',
    badge: '🌌',
    stampTitle: '호연 마스터 도장',
    stampColor: '#2d8a68',
    themeColor: '#257d5d',
    ambientNote: '바다·대지·하늘을 창조한 초고대 전설 포켓몬과 우주에서 온 별의 포켓몬들을 감상하는 웅장한 전시관입니다.',
    docentIntro: '우와, 제3관 호연관에 도착했군요! 대지를 만든 그란돈, 바다의 가이오가, 하늘을 지키는 레쿠쟈의 엄청난 에너지를 느껴보세요!'
  },
  {
    id: 'sinnoh',
    number: '제4관',
    name: '신오관',
    subtitle: '시공과 창조의 대성전',
    badge: '⏳',
    stampTitle: '신오 마스터 도장',
    stampColor: '#5b5fc7',
    themeColor: '#4e52b5',
    ambientNote: '시간의 디아루가, 공간의 펄기아, 반전세계의 기라티나, 그리고 모든 세계를 창조한 아르세우스가 모셔진 마지막 대전시관입니다.',
    docentIntro: '드디어 마지막 제4관 신오관입니다! 시간과 공간, 그리고 온 세상을 만든 창조신 아르세우스의 신비로운 이야기를 들려드릴게요!'
  }
];

const modelUrl = (id) =>
  `https://raw.githubusercontent.com/Pokemon-3D-api/assets/main/models/opt/regular/${id}.glb`;

const homeArtUrl = (id) =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/${id}.png`;

const officialArtUrl = (id) =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

export const POKEMON_LIST = [
  // ================= 제1관: 관동관 (6마리) =================
  {
    id: 150,
    hallId: 'kanto',
    name: '뮤츠',
    enName: 'Mewtwo',
    category: '유전 포켓몬',
    rarity: '전설',
    types: ['psychic'],
    height: '2.0m',
    weight: '122.0kg',
    skill: {
      name: '사이코브레이크',
      type: 'psychic',
      effect: 'psychic_burst',
      desc: '강력한 염동력을 빛의 결정체로 응축해 상대를 뒤흔드는 뮤츠의 전용 필살기!'
    },
    docentScript: '호호! 뮤츠는 과학자들이 신비로운 뮤의 유전자를 연구해 탄생시킨 전설의 포켓몬이에요. 평소에는 조용히 동굴 깊은 곳에서 힘을 모으지만, 한번 마음을 먹으면 빌딩도 가볍게 띄울 만큼 어마어마한 초능력을 발휘한답니다!',
    funFact: '전투할 때는 에너지를 아끼려고 평소엔 거의 움직이지 않고 텔레파시로 대화해요.',
    quiz: {
      q: '뮤츠는 어떤 포켓몬의 유전자를 연구해 태어났을까요?',
      options: ['뮤', '피카츄', '망나뇽'],
      answer: 0
    }
  },
  {
    id: 151,
    hallId: 'kanto',
    name: '뮤',
    enName: 'Mew',
    category: '신종 포켓몬',
    rarity: '환상',
    types: ['psychic'],
    height: '0.4m',
    weight: '4.0kg',
    skill: {
      name: '제네시스 슈퍼노바',
      type: 'psychic',
      effect: 'supernova',
      desc: '분홍빛 은하와 별빛이 폭발하며 주변을 신비한 에너지로 가득 채우는 환상의 기술!'
    },
    docentScript: '어머나, 귀여운 뮤를 발견했네요! 뮤는 몸속에 모든 포켓몬의 유전자를 품고 있어서 세상의 거의 모든 기술을 배울 수 있다고 해요. 마음이 깨끗하고 다정한 사람 앞에만 모습을 드러낸답니다!',
    funFact: '투명해지는 능력이 있어서 숲속을 날아다녀도 사람들이 눈치채기 어려워요.',
    quiz: {
      q: '뮤가 세상의 거의 모든 기술을 배울 수 있는 이유는 무엇일까요?',
      options: ['모든 포켓몬의 유전자를 가져서', '날개가 4개여서', '잠을 안 자서'],
      answer: 0
    }
  },
  {
    id: 144,
    hallId: 'kanto',
    name: '프리져',
    enName: 'Articuno',
    category: '냉동 포켓몬',
    rarity: '전설',
    types: ['ice', 'flying'],
    height: '1.7m',
    weight: '55.4kg',
    skill: {
      name: '눈보라',
      type: 'ice',
      effect: 'blizzard',
      desc: '아름다운 얼음 날개를 펼쳐 다이아몬드 더스트와 맹렬한 눈보라를 일으킵니다!'
    },
    docentScript: '브르르~ 시원한 냉기가 느껴지시나요? 프리져는 공기 중의 수분을 순식간에 얼려 눈을 내리게 하는 전설의 새예요. 눈 덮인 산에서 길을 잃은 여행자 앞에 나타나 길잡이가 되어준다는 이야기도 전해진답니다.',
    funFact: '반투명한 푸른 날개는 진짜 얼음처럼 반짝반짝 빛나요.',
    quiz: {
      q: '프리져가 하늘을 날 때 공기 중의 수분을 얼려 만들어내는 것은?',
      options: ['눈보라와 눈', '무지개 꽃잎', '모래바람'],
      answer: 0
    }
  },
  {
    id: 145,
    hallId: 'kanto',
    name: '썬더',
    enName: 'Zapdos',
    category: '전기 포켓몬',
    rarity: '전설',
    types: ['electric', 'flying'],
    height: '1.6m',
    weight: '52.6kg',
    skill: {
      name: '번개',
      type: 'electric',
      effect: 'thunderbolt',
      desc: '하늘의 먹구름을 불러 강렬한 황금빛 낙뢰를 내리꽂는 썬더의 필살기!'
    },
    docentScript: '찌릿찌릿! 썬더는 먹구름 속에서 살면서 날갯짓할 때마다 번개를 떨어뜨리는 전설의 새예요. 번개에 맞을수록 오히려 기운이 펄펄 넘쳐나는 신기한 체질을 가지고 있답니다!',
    funFact: '날개를 퍼덕일 때마다 파지직거리는 방전 소리가 울려 퍼져요.',
    quiz: {
      q: '썬더는 주로 어디에서 지내는 것으로 알려져 있을까요?',
      options: ['먹구름 속', '깊은 바닷속', '사막 동굴'],
      answer: 0
    }
  },
  {
    id: 146,
    hallId: 'kanto',
    name: '파이어',
    enName: 'Moltres',
    category: '화염 포켓몬',
    rarity: '전설',
    types: ['fire', 'flying'],
    height: '2.0m',
    weight: '60.0kg',
    skill: {
      name: '불대문자',
      type: 'fire',
      effect: 'fire_blast',
      desc: '불타오르는 깃털을 휘날리며 거대한 화염의 소용돌이를 발사합니다!'
    },
    docentScript: '후끈후끈 따뜻해지죠? 파이어는 불타는 불사조 같은 전설의 새예요. 파이어가 날아오면 추운 겨울이 끝나고 봄이 일찍 찾아온다고 해서 옛사람들이 무척 반겼다고 해요!',
    funFact: '상처를 입으면 화산의 마그마 속에 몸을 담가 치유한대요.',
    quiz: {
      q: '파이어가 나타나면 어떤 계절이 일찍 찾아온다고 전해질까요?',
      options: ['봄', '한겨울', '장마철'],
      answer: 0
    }
  },
  {
    id: 149,
    hallId: 'kanto',
    name: '망나뇽',
    enName: 'Dragonite',
    category: '드래곤 포켓몬',
    rarity: '준전설',
    types: ['dragon', 'flying'],
    height: '2.2m',
    weight: '210.0kg',
    skill: {
      name: '용성군',
      type: 'dragon',
      effect: 'draco_meteor',
      desc: '밤하늘에서 수많은 황금 유성이 쏟아져 내리는 최강의 드래곤 기술!'
    },
    docentScript: '둥글둥글 다정한 얼굴을 가진 망나뇽은 바다의 수호신으로 불리는 드래곤이에요! 큰 덩치에 작은 날개로도 지구를 16시간 만에 한 바퀴 돌 수 있고, 폭풍우에 빠진 배를 안전하게 육지로 안내해 준답니다.',
    funFact: '시속 2,500km 이상의 초음속으로 하늘을 날 수 있어요!',
    quiz: {
      q: '망나뇽이 지구를 한 바퀴 도는 데 걸리는 시간은 얼마나 될까요?',
      options: ['약 16시간', '약 16일', '약 16달'],
      answer: 0
    }
  },

  // ================= 제2관: 성도관 (6마리) =================
  {
    id: 249,
    hallId: 'johto',
    name: '루기아',
    enName: 'Lugia',
    category: '잠수 포켓몬',
    rarity: '전설',
    types: ['psychic', 'flying'],
    height: '5.2m',
    weight: '216.0kg',
    skill: {
      name: '에어로블라스트',
      type: 'water',
      effect: 'aero_blast',
      desc: '은청색 거대 회오리 바람을 압축해 폭풍처럼 쏘아 보내는 루기아의 전용기!'
    },
    docentScript: '와~ 정말 웅장하죠? 루기아는 깊은 바닷속 해구에서 잠들어 있는 바다의 신이에요. 날개를 가볍게 한 번만 흔들어도 민가가 날아갈 만큼 힘이 강해서, 다른 생명들을 다치지 않게 하려고 깊은 바닷속에 머문답니다.',
    funFact: '폭풍우 치는 밤에 하늘을 날며 거친 파도를 잠재워 준다고 해요.',
    quiz: {
      q: '루기아가 평소 조용히 머물고 있는 곳은 어디일까요?',
      options: ['깊은 바닷속 해구', '뜨거운 사막 한가운데', '높은 나무 위'],
      answer: 0
    }
  },
  {
    id: 250,
    hallId: 'johto',
    name: '칠색조',
    enName: 'Ho-Oh',
    category: '무지개색 포켓몬',
    rarity: '전설',
    types: ['fire', 'flying'],
    height: '3.8m',
    weight: '199.0kg',
    skill: {
      name: '성스러운불꽃',
      type: 'fire',
      effect: 'sacred_fire',
      desc: '칠색 무지개와 신성한 황금 화염이 하늘로 치솟는 전설의 불꽃!'
    },
    docentScript: '눈이 부실 정도로 아름답죠! 칠색조의 깃털은 빛을 받는 각도에 따라 일곱 가지 무지개색으로 빛나요. 칠색조가 날아간 자리에는 아름다운 무지개가 뜨고, 그 모습을 본 사람에게는 영원한 행복이 찾아온다고 해요!',
    funFact: '성도 지방의 오래된 방울탑 꼭대기에 내려앉았다는 전설이 있어요.',
    quiz: {
      q: '칠색조가 하늘을 날아간 뒤에는 무엇이 생긴다고 전해질까요?',
      options: ['일곱 색깔 무지개', '검은 먹구름', '얼음 다리'],
      answer: 0
    }
  },
  {
    id: 245,
    hallId: 'johto',
    name: '스이쿤',
    enName: 'Suicune',
    category: '오로라 포켓몬',
    rarity: '전설',
    types: ['water'],
    height: '2.0m',
    weight: '187.0kg',
    skill: {
      name: '하이드로펌프',
      type: 'water',
      effect: 'hydro_pump',
      desc: '맑은 북풍과 함께 고압의 푸른 물줄기와 오로라 파동을 뿜어냅니다!'
    },
    docentScript: '맑은 물소리가 들리는 것 같죠? 스이쿤은 북풍의 화신으로 불리는 전설의 포켓몬이에요. 더럽혀진 강이나 호수를 스이쿤이 밟고 지나가면 순식간에 수정처럼 깨끗하고 맑은 물로 되살아난답니다!',
    funFact: '온 대지를 바람처럼 달리며 언제나 맑은 물을 찾아 다녀요.',
    quiz: {
      q: '스이쿤이 지나간 탁한 호수에는 어떤 일이 일어날까요?',
      options: ['순식간에 맑고 깨끗해진다', '뜨거운 용암이 된다', '모래로 변한다'],
      answer: 0
    }
  },
  {
    id: 243,
    hallId: 'johto',
    name: '라이코',
    enName: 'Raikou',
    category: '우뢰 포켓몬',
    rarity: '전설',
    types: ['electric'],
    height: '1.9m',
    weight: '178.0kg',
    skill: {
      name: '와일드볼트',
      type: 'electric',
      effect: 'thunderbolt',
      desc: '등의 비구름에서 벼락을 뿜어내며 번개처럼 질주하는 전격 공격!'
    },
    docentScript: '우르르 쾅쾅! 라이코는 등에 비구름을 얹고 다니면서 원할 때마다 번개를 떨어뜨릴 수 있어요. 라이코의 우렁찬 울음소리는 마치 하늘이 갈라지는 천둥소리처럼 땅을 울린답니다!',
    funFact: '번개와 같은 속도로 초원을 달리는 전설의 포켓몬이에요.',
    quiz: {
      q: '라이코의 등에 얹혀 있는 신비한 것은 무엇일까요?',
      options: ['비구름', '얼음 왕관', '꽃바구니'],
      answer: 0
    }
  },
  {
    id: 244,
    hallId: 'johto',
    name: '앤테이',
    enName: 'Entei',
    category: '화산 포켓몬',
    rarity: '전설',
    types: ['fire'],
    height: '2.1m',
    weight: '198.0kg',
    skill: {
      name: '분화',
      type: 'fire',
      effect: 'eruption',
      desc: '용암의 열기를 한꺼번에 터뜨려 사방으로 화염 암석을 쏘아 올립니다!'
    },
    docentScript: '든든한 사자 같은 모습이죠? 앤테이는 세상에 새로운 화산이 생길 때마다 한 마리씩 태어난다는 전설이 있어요. 앤테이가 크게 포효하면 저 멀리 지구 반대편 화산이 분화할 만큼 뜨거운 열정을 품고 있답니다!',
    funFact: '마그마보다도 뜨거운 불꽃을 뿜어내며 대지를 힘차게 달려요.',
    quiz: {
      q: '앤테이는 세상에 무엇이 새로 생길 때 태어난다는 전설이 있을까요?',
      options: ['새로운 화산', '새로운 빙산', '새로운 폭포'],
      answer: 0
    }
  },
  {
    id: 251,
    hallId: 'johto',
    name: '세레비',
    enName: 'Celebi',
    category: '시간이동 포켓몬',
    rarity: '환상',
    types: ['grass', 'psychic'],
    height: '0.6m',
    weight: '5.0kg',
    skill: {
      name: '리프스톰',
      type: 'grass',
      effect: 'leaf_storm',
      desc: '싱그러운 초록 나뭇잎 회오리와 시간의 빛 알갱이가 숲처럼 휘몰아칩니다!'
    },
    docentScript: '반짝반짝 요정 같은 세레비는 숲의 수호신이자 시간을 자유롭게 넘나드는 환상의 포켓몬이에요! 세레비가 다녀간 숲은 시든 나무도 다시 푸르게 살아나고, 평화로운 시대에만 모습을 드러낸답니다.',
    funFact: '과거와 미래를 여행하며 전 세계의 아름다운 숲을 지켜줘요.',
    quiz: {
      q: '세레비가 가진 아주 특별한 초능력은 무엇일까요?',
      options: ['시간을 넘나드는 능력', '바다를 얼리는 능력', '금속을 녹이는 능력'],
      answer: 0
    }
  },

  // ================= 제3관: 호연관 (6마리) =================
  {
    id: 384,
    hallId: 'hoenn',
    name: '레쿠쟈',
    enName: 'Rayquaza',
    category: '천공 포켓몬',
    rarity: '전설',
    types: ['dragon', 'flying'],
    height: '7.0m',
    weight: '206.5kg',
    skill: {
      name: '화룡점정',
      type: 'dragon',
      effect: 'dragon_ascent',
      desc: '성층권에서 에메랄드빛 운석처럼 초고속 강하하며 하늘을 가르는 최강 필살기!'
    },
    docentScript: '고개를 들어 천장을 올려다보세요! 레쿠쟈는 구름보다 훨씬 높은 오존층에서 수억 년 동안 살아온 하늘의 제왕이에요. 가이오가와 그란돈이 크게 다툴 때 하늘에서 내려와 싸움을 멈추는 평화의 중재자랍니다!',
    funFact: '대기 중의 물과 우주에서 날아온 운석을 먹으며 에너지를 얻어요.',
    quiz: {
      q: '레쿠쟈가 평소에 날아다니며 살고 있는 아주 높은 곳은?',
      options: ['구름 위의 오존층', '지하 동굴', '깊은 바다 밑'],
      answer: 0
    }
  },
  {
    id: 382,
    hallId: 'hoenn',
    name: '가이오가',
    enName: 'Kyogre',
    category: '해저 포켓몬',
    rarity: '전설',
    types: ['water'],
    height: '4.5m',
    weight: '352.0kg',
    skill: {
      name: '근원의파동',
      type: 'water',
      effect: 'origin_pulse',
      desc: '심해의 푸른 빛을 모은 거대한 에너지 파동이 사방으로 뿜어져 나갑니다!'
    },
    docentScript: '우와, 수족관이 바다처럼 넓어졌어요! 가이오가는 폭우를 내리는 비구름을 불러 바다를 넓혔다는 신화 속 포켓몬이에요. 파란 몸에 빛나는 붉은 무늬가 심해에서 반짝일 때면 정말 장관이랍니다!',
    funFact: '그란돈과 힘을 겨룬 뒤 깊은 바다 밑바닥에서 오랫동안 잠들었어요.',
    quiz: {
      q: '호연 신화에서 가이오가가 넓혔다고 전해지는 것은 무엇일까요?',
      options: ['바다', '사막', '우주'],
      answer: 0
    }
  },
  {
    id: 383,
    hallId: 'hoenn',
    name: '그란돈',
    enName: 'Groudon',
    category: '대륙 포켓몬',
    rarity: '전설',
    types: ['ground'],
    height: '3.5m',
    weight: '950.0kg',
    skill: {
      name: '단애의칼',
      type: 'ground',
      effect: 'precipice_blades',
      desc: '대지의 에너지를 끌어올려 거대한 용암 바위 칼날을 땅에서 솟구치게 합니다!'
    },
    docentScript: '쿵! 쿵! 발소리만 들어도 묵직하죠? 그란돈은 뜨거운 빛과 열로 비구름을 날려버리고 땅을 넓혀 대륙을 만들었다고 전해지는 대지의 화신이에요. 몸무게가 무려 950kg이나 되는 듬직한 거인이랍니다!',
    funFact: '지하 깊은 곳의 뜨거운 마그마 속에서 조용히 잠을 자요.',
    quiz: {
      q: '호연 신화에서 그란돈이 넓혔다고 전해지는 것은 무엇일까요?',
      options: ['땅과 대륙', '빙하', '구름'],
      answer: 0
    }
  },
  {
    id: 385,
    hallId: 'hoenn',
    name: '지라치',
    enName: 'Jirachi',
    category: '소원 포켓몬',
    rarity: '환상',
    types: ['steel', 'psychic'],
    height: '0.3m',
    weight: '1.1kg',
    skill: {
      name: '파멸의소원',
      type: 'steel',
      effect: 'doom_desire',
      desc: '하늘의 찬란한 별빛을 하나로 모아 황금빛 혜성처럼 쏟아붓는 천체의 기술!'
    },
    docentScript: '호호! 소원을 빌어볼 시간이에요! 지라치는 1,000년에 딱 7일 동안만 깨어나는 신비한 환상의 포켓몬이에요. 머리에 달린 소원 띠에 적은 소원을 이루어주는 마법 같은 힘을 가지고 있답니다!',
    funFact: '잠들 때는 단단한 크리스탈 껍질로 몸을 감싸 안전하게 보호해요.',
    quiz: {
      q: '지라치는 1,000년 동안 며칠만 잠에서 깨어날까요?',
      options: ['딱 7일', '100일', '365일'],
      answer: 0
    }
  },
  {
    id: 380,
    hallId: 'hoenn',
    name: '라티아스',
    enName: 'Latias',
    category: '무한 포켓몬',
    rarity: '전설',
    types: ['dragon', 'psychic'],
    height: '1.4m',
    weight: '40.0kg',
    skill: {
      name: '미스트볼',
      type: 'psychic',
      effect: 'mist_ball',
      desc: '영롱한 안개와 무지갯빛 프리즘 빛 구체가 환상적으로 퍼져 나갑니다!'
    },
    docentScript: '제트기처럼 날렵한 라티아스는 사람의 마음을 아주 잘 이해하는 다정한 전설의 포켓몬이에요. 특수한 깃털로 빛을 굴절시켜서 투명하게 변신하거나 다른 모습으로 바꿀 수 있답니다!',
    funFact: '텔레파시로 사람의 감정을 느끼고, 상냥한 사람에게 마음을 열어요.',
    quiz: {
      q: '라티아스가 투명해질 수 있는 비결은 무엇을 이용하기 때문일까요?',
      options: ['깃털로 빛을 굴절시켜서', '진흙을 몸에 발라서', '바닷속에 숨어서'],
      answer: 0
    }
  },
  {
    id: 386,
    hallId: 'hoenn',
    name: '테오키스',
    enName: 'Deoxys',
    category: 'DNA 포켓몬',
    rarity: '환상',
    types: ['psychic'],
    height: '1.7m',
    weight: '60.8kg',
    skill: {
      name: '사이코부스트',
      type: 'psychic',
      effect: 'psycho_boost',
      desc: '가슴의 우주 수정에서 DNA 나선 레이저와 극강의 초능력 광선을 발사합니다!'
    },
    docentScript: '우주에서 온 신비한 손님, 테오키스예요! 우주 바이러스가 레이저 빛을 받아 돌연변이를 일으켜 포켓몬이 되었다고 해요. 상황에 따라 스피드·어택·디펜스 등 4가지 모습으로 자유롭게 변신한답니다!',
    funFact: '가슴 한가운데 빛나는 수정체가 테오키스의 뇌 역할을 해요.',
    quiz: {
      q: '테오키스는 원래 어디에서 지구로 찾아왔을까요?',
      options: ['멀고 먼 우주', '깊은 정글', '남극 빙하'],
      answer: 0
    }
  },

  // ================= 제4관: 신오관 (6마리) =================
  {
    id: 493,
    hallId: 'sinnoh',
    name: '아르세우스',
    enName: 'Arceus',
    category: '창조 포켓몬',
    rarity: '환상',
    types: ['normal'],
    height: '3.2m',
    weight: '320.0kg',
    skill: {
      name: '심판의뭉치',
      type: 'normal',
      effect: 'judgment',
      desc: '신성한 황금빛 광선이 하늘로 치솟아 천 개의 별빛으로 내려꽂히는 창조신의 기술!'
    },
    docentScript: '우와, 드디어 박물관 최고의 보물 아르세우스 앞에 섰어요! 신오 신화에서는 아무것도 없던 우주에서 태어난 아르세우스가 1,000개의 팔로 온 세상을 창조했다고 전해진답니다. 플레이트를 바꾸면 모든 타입의 힘을 쓸 수 있어요!',
    funFact: '몸을 둘러싼 황금빛 고리는 창조의 신비로운 에너지를 상징해요.',
    quiz: {
      q: '신오 신화에서 아르세우스가 세상을 만들 때 사용했다고 전해지는 것은?',
      options: ['1,000개의 팔', '100개의 망치', '10개의 마법 붓'],
      answer: 0
    }
  },
  {
    id: 483,
    hallId: 'sinnoh',
    name: '디아루가',
    enName: 'Dialga',
    category: '시간 포켓몬',
    rarity: '전설',
    types: ['steel', 'dragon'],
    height: '5.4m',
    weight: '683.0kg',
    skill: {
      name: '시간의포효',
      type: 'steel',
      effect: 'roar_of_time',
      desc: '시간을 비틀어 시계 톱니와 청록색 시공 충격파를 터뜨리는 절대 기술!'
    },
    docentScript: '똑딱똑딱~ 디아루가는 시간을 다스리는 전설의 신이에요! 디아루가가 태어나면서 세상의 시간이 흐르기 시작했고, 심장이 한 번 뛸 때마다 시간이 흘러간다는 멋진 신화가 전해진답니다!',
    funFact: '가슴의 거대한 다이아몬드가 시간 에너지를 증폭시켜요.',
    quiz: {
      q: '디아루가가 다스리는 우주의 법칙은 무엇일까요?',
      options: ['시간', '날씨', '중력'],
      answer: 0
    }
  },
  {
    id: 484,
    hallId: 'sinnoh',
    name: '펄기아',
    enName: 'Palkia',
    category: '공간 포켓몬',
    rarity: '전설',
    types: ['water', 'dragon'],
    height: '4.2m',
    weight: '336.0kg',
    skill: {
      name: '공간절단',
      type: 'dragon',
      effect: 'spacial_rend',
      desc: '주변의 공간 자체를 자홍빛 섬광으로 베어 가르는 차원의 필살기!'
    },
    docentScript: '반짝이는 진주를 어깨에 품은 펄기아는 공간을 다스리는 신이에요! 펄기아가 숨을 한 번 쉴 때마다 우리가 사는 공간이 더욱 안정된다고 해요. 먼 곳도 공간을 접어 순식간에 이동할 수 있답니다!',
    funFact: '평행한 공간의 틈새에 살며 차원의 균형을 지켜요.',
    quiz: {
      q: '펄기아가 다스리는 우주의 법칙은 무엇일까요?',
      options: ['공간', '불꽃', '음악'],
      answer: 0
    }
  },
  {
    id: 487,
    hallId: 'sinnoh',
    name: '기라티나',
    enName: 'Giratina',
    category: '반골 포켓몬',
    rarity: '전설',
    types: ['ghost', 'dragon'],
    height: '4.5m',
    weight: '750.0kg',
    skill: {
      name: '섀도다이브',
      type: 'ghost',
      effect: 'shadow_force',
      desc: '반전세계의 차원문을 열고 그림자 속으로 사라졌다가 강렬한 어둠의 일격을 날립니다!'
    },
    docentScript: '으스스하면서도 정말 멋지죠? 기라티나는 우리 세계의 반대편인 "반전세계"에 사는 전설의 포켓몬이에요. 거울이나 물에 비친 그림자 너머에서 조용히 이 세계를 지켜보고 있답니다!',
    funFact: '반전세계에서는 중력이 위아래로 뒤바뀌어 하늘을 걷듯 움직여요.',
    quiz: {
      q: '기라티나가 살고 있는 우리 세계 반대편의 신비한 세계 이름은?',
      options: ['반전세계', '사탕세계', '바다세계'],
      answer: 0
    }
  },
  {
    id: 491,
    hallId: 'sinnoh',
    name: '다크라이',
    enName: 'Darkrai',
    category: '암흑 포켓몬',
    rarity: '환상',
    types: ['dark'],
    height: '1.5m',
    weight: '50.5kg',
    skill: {
      name: '다크홀',
      type: 'dark',
      effect: 'dark_void',
      desc: '칠흑 같은 초승달의 블랙홀이 소용돌이치며 상대를 깊은 꿈속으로 끌어들입니다!'
    },
    docentScript: '조금 카리스마가 넘치죠? 다크라이는 달이 없는 그믐밤에 나타나 그림자 속을 조용히 떠다니는 환상의 포켓몬이에요. 사실은 나쁜 마음이 아니라, 스스로를 지키려고 악몽을 꾸게 만드는 외로운 친구랍니다.',
    funFact: '그믐달이 뜰 때 활동하며, 크레세리아의 초승달 날개와 짝을 이뤄요.',
    quiz: {
      q: '다크라이가 스스로를 지키기 위해 발휘하는 신비한 힘은?',
      options: ['꿈을 꾸게 만드는 힘', '꽃을 피우는 힘', '얼음성을 짓는 힘'],
      answer: 0
    }
  },
  {
    id: 492,
    hallId: 'sinnoh',
    name: '쉐이미',
    enName: 'Shaymin',
    category: '감사 포켓몬',
    rarity: '환상',
    types: ['grass'],
    height: '0.2m',
    weight: '2.1kg',
    skill: {
      name: '시드플레어',
      type: 'grass',
      effect: 'seed_flare',
      desc: '분홍빛 그라시데아 꽃잎과 맑은 초록빛 치유 에너지가 온 전시실에 폭발합니다!'
    },
    docentScript: '호호! 마지막 친구는 고슴도치처럼 앙증맞은 감사 포켓몬 쉐이미예요! 더러운 공기를 들이마셔 몸속에서 깨끗하게 정화한 뒤, 아름다운 꽃과 맑은 빛으로 돌려보내 주는 고마운 친구랍니다. "고마워!"라고 말하면 꽃이 활짝 피어나요!',
    funFact: '그라시데아 꽃이 피는 계절에 고마운 마음을 느끼면 하늘을 날 수 있는 스카이폼으로 변해요.',
    quiz: {
      q: '쉐이미가 더러운 공기를 마시면 무엇으로 바꾸어 돌려보낼까요?',
      options: ['맑은 공기와 아름다운 꽃', '뜨거운 수증기', '먹구름'],
      answer: 0
    }
  }
].map((p) => ({
  ...p,
  modelUrl: modelUrl(p.id),
  homeArtUrl: homeArtUrl(p.id),
  officialArtUrl: officialArtUrl(p.id)
}));

export function getPokemonByHall(hallId) {
  return POKEMON_LIST.filter((p) => p.hallId === hallId);
}

export function getPokemonById(id) {
  return POKEMON_LIST.find((p) => p.id === Number(id));
}

export function getHallById(hallId) {
  return HALLS.find((h) => h.id === hallId);
}
