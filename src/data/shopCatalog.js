// Catalog for Roblox 3D Shop: Pets, Back Wings/Capes, Battle Power-ups, Daily Quests & Badges

export const PET_CATALOG = [
  {
    id: 'cat-scratch',
    name: 'Mèo Scratch',
    emoji: '🐱',
    price: 120,
    rarity: 'Phổ biến',
    color: '#fb923c',
    accentColor: '#fef08a',
    perk: '+15% Xu thưởng mỗi trận',
    coinBonusPct: 15,
    scoreBonusPct: 0,
    freeHint: 0,
    freeShield: 0,
    description: 'Chú mèo lập trình Scratch cực kỳ đáng yêu, giúp em nhặt thêm Xu sau mỗi trận!',
  },
  {
    id: 'robo-bit',
    name: 'Rô-bốt Bit Mini',
    emoji: '🤖',
    price: 180,
    rarity: 'Hiếm',
    color: '#38bdf8',
    accentColor: '#bae6fd',
    perk: '+20% Điểm thưởng mỗi trận',
    coinBonusPct: 0,
    scoreBonusPct: 20,
    freeHint: 0,
    freeShield: 0,
    description: 'Trợ lý công nghệ biết bay, cộng thêm 20% điểm khi trả lời đúng câu hỏi SGK!',
  },
  {
    id: 'owl-wise',
    name: 'Cú Mèo Tri Thức',
    emoji: '🦉',
    price: 250,
    rarity: 'Hiếm',
    color: '#a855f7',
    accentColor: '#fde047',
    perk: 'Tặng 1 Gợi ý 50/50 miễn phí mỗi trận',
    coinBonusPct: 10,
    scoreBonusPct: 10,
    freeHint: 1,
    freeShield: 0,
    description: 'Chú cú thông thái giúp loại bỏ 2 đáp án sai miễn phí trong mỗi lần vượt ải!',
  },
  {
    id: 'dragon-code',
    name: 'Rồng Lửa Code',
    emoji: '🐉',
    price: 400,
    rarity: 'Sử thi',
    color: '#ef4444',
    accentColor: '#facc15',
    perk: '+25% Xu & Điểm + 1 Gợi ý 50/50',
    coinBonusPct: 25,
    scoreBonusPct: 25,
    freeHint: 1,
    freeShield: 0,
    description: 'Chiến long mạnh mẽ phun lửa bảo vệ chiến binh Tin học & Công nghệ!',
  },
  {
    id: 'unicorn-solar',
    name: 'Kỳ Lân Năng Lượng',
    emoji: '🦄',
    price: 550,
    rarity: 'Huyền thoại',
    color: '#ec4899',
    accentColor: '#34d399',
    perk: '+30% Xu & Điểm + 1 Khiên miễn phí',
    coinBonusPct: 30,
    scoreBonusPct: 30,
    freeHint: 1,
    freeShield: 1,
    description: 'Thú cưng huyền thoại tỏa năng lượng xanh, vừa tăng mạnh điểm thưởng vừa tặng Khiên bảo vệ!',
  },
];

export const BACK_ITEM_CATALOG = [
  {
    id: 'hero-cape',
    name: 'Áo Choàng Siêu Nhân',
    emoji: '🦸',
    price: 150,
    rarity: 'Phổ biến',
    color: '#ef4444',
    description: 'Áo choàng đỏ tung bay phong cách siêu anh hùng Roblox!',
  },
  {
    id: 'angel-wings',
    name: 'Cánh Thiên Thần',
    emoji: '🪽',
    price: 220,
    rarity: 'Hiếm',
    color: '#f8fafc',
    description: 'Đôi cánh trắng phát sáng lấp lánh trên lưng nhân vật 3D.',
  },
  {
    id: 'dragon-wings',
    name: 'Cánh Rồng Lửa',
    emoji: '🔥',
    price: 300,
    rarity: 'Sử thi',
    color: '#f97316',
    description: 'Đôi cánh rồng rực cháy uy quyền khi xông pha đấu trường!',
  },
  {
    id: 'jetpack',
    name: 'Ba Lô Phản Lực Jetpack',
    emoji: '🚀',
    price: 360,
    rarity: 'Huyền thoại',
    color: '#06b6d4',
    description: 'Động cơ phản lực công nghệ cao cực ngầu của Kỹ sư nhí!',
  },
];

export const CONSUMABLE_CATALOG = [
  {
    id: 'hint5050',
    name: 'Bóng Đèn 50/50',
    emoji: '💡',
    price: 30,
    description: 'Loại bỏ ngay 2 đáp án sai khi gặp câu hỏi khó trong trận đấu!',
  },
  {
    id: 'shield',
    name: 'Khiên Bảo Vệ',
    emoji: '🛡️',
    price: 40,
    description: 'Chặn sát thương quái vật — không bị mất tim ❤️ nếu trả lời nhầm 1 lần!',
  },
  {
    id: 'heal',
    name: 'Thuốc Hồi Tim',
    emoji: '❤️',
    price: 35,
    description: 'Hồi ngay +2 tim ❤️ khi đang chiến đấu với Trùm!',
  },
  {
    id: 'doubleScore',
    name: 'Ngôi Sao x2 Điểm',
    emoji: '⚡',
    price: 60,
    description: 'Kích hoạt nhân đôi toàn bộ điểm thưởng trong suốt 1 trận vượt ải!',
  },
];

export const MYSTERY_EGG_PRICE = 140;

export const DAILY_QUESTS = [
  {
    id: 'dq-tinhoc',
    title: 'Chinh phục 1 ải Tin học',
    emoji: '💻',
    target: 1,
    metric: 'tinHocCompleted',
    rewardCoins: 60,
    rewardXp: 50,
    rewardItem: null,
  },
  {
    id: 'dq-congnghe',
    title: 'Chinh phục 1 ải Công nghệ',
    emoji: '🔧',
    target: 1,
    metric: 'congNgheCompleted',
    rewardCoins: 60,
    rewardXp: 50,
    rewardItem: null,
  },
  {
    id: 'dq-correct5',
    title: 'Trả lời đúng 5 câu hỏi hôm nay',
    emoji: '🎯',
    target: 5,
    metric: 'correctAnswers',
    rewardCoins: 50,
    rewardXp: 40,
    rewardItem: { id: 'hint5050', qty: 1, label: '+1 Bóng đèn 50/50 💡' },
  },
  {
    id: 'dq-chest',
    title: 'RƯƠNG KHO BÁU HÀNG NGÀY (Hoàn thành 2 nhiệm vụ trên)',
    emoji: '🎁',
    target: 2,
    metric: 'questsClaimed',
    rewardCoins: 120,
    rewardXp: 100,
    rewardItem: { id: 'shield', qty: 1, label: '+1 Khiên Bảo Vệ 🛡️' },
    isChest: true,
  },
];

export const BADGE_CATALOG = [
  { id: 'first-win', name: 'Chiến Binh Khởi Hành', emoji: '🌟', desc: 'Hoàn thành ải 3D đầu tiên' },
  { id: 'perfect-3star', name: 'Bất Bại 3 Sao', emoji: '👑', desc: 'Đạt 3 sao xuất sắc ở một ải' },
  { id: 'dual-subject', name: 'Song Toàn Tin – Công Nghệ', emoji: '🎓', desc: 'Vượt ải cả 2 môn Tin học và Công nghệ' },
  { id: 'pet-owner', name: 'Nhà Huấn Luyện Pet', emoji: '🐾', desc: 'Sở hữu Thú cưng 3D đầu tiên' },
  { id: 'streak-3', name: 'Chăm Chỉ 3 Ngày', emoji: '🔥', desc: 'Duy trì chuỗi học tập 3 ngày liên tiếp' },
  { id: 'raid-hero', name: 'Anh Hùng Đấu Trùm Lớp', emoji: '⚔️', desc: 'Tham gia trận Đấu Trùm Cả Lớp Realtime' },
];

export function getPetById(petId) {
  return PET_CATALOG.find((p) => p.id === petId) || null;
}

export function getBackItemById(itemId) {
  return BACK_ITEM_CATALOG.find((b) => b.id === itemId) || null;
}
