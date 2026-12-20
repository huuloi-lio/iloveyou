/**
 * =====================================================================
 * FILE CẤU HÌNH DỄ CHỈNH SỬA — DÀNH RIÊNG CHO BẠN
 * Chỉnh sửa số lần phá băng, lời chúc, ảnh treo cây thông, nhạc nền và chữ ký tại đây.
 * =====================================================================
 */

export type DoodleMood = 'curious' | 'happy' | 'cheeky' | 'waving' | 'shy' | 'excited';

export interface GreetingLine {
  text: string;
  subtext?: string;
  mood: DoodleMood;
  durationMs: number;
}

export interface WishItem {
  text: string;
  mood: DoodleMood;
  durationMs: number;
}

export interface WishChapter {
  id: 'fun' | 'care' | 'flirt';
  title: string;
  subtitle: string;
  items: WishItem[];
}

export interface TreePhotoItem {
  src: string;
  alt: string;
  /** Căn vị trí ảnh bên trong khung */
  objectPosition?: string;
  /** Phóng nhẹ để cắt bỏ viền thừa nếu có (như ảnh chụp màn hình) */
  scale?: number;
  /** Vị trí treo trên cây thông (%) */
  topPct: number;
  leftPct: number;
  /** Góc nghiêng nhẹ tự nhiên như khung ảnh treo trên cành thông */
  rotateDeg: number;
  /** Độ trễ xuất hiện sau khi cây thông bùng sáng */
  delayMs: number;
}

export const CHRISTMAS_CONFIG = {
  /**
   * 0. LỚP BẢO MẬT MỞ ĐẦU
   * - code: mật khẩu cần nhập để vào website (mặc định 313117)
   */
  passcode: {
    code: '313117',
    title: 'Món quà bí mật',
    subtitle: 'Nhập mật khẩu để mở nhé',
    wrongMessages: [
      'Sai mật khẩu rồi, thử lại nhé!',
      'Chưa đúng đâu, nhớ kỹ xem nào.',
      'Vẫn chưa phải mật khẩu này đâu!',
    ],
  },

  /**
   * 1. CẤU HÌNH PHÁ BĂNG MỞ ĐẦU
   * - hitsRequired: 5 lần nhấn (không hiện số lần ra màn hình)
   */
  iceBreak: {
    hitsRequired: 5,
    recipientLabel: 'Dành riêng cho một người rất đặc biệt',
    title: 'Christmas Is Coming',
    instruction: 'Chạm vào khối băng nhé',
    teaseLines: [
      '',
      'Nứt nhẹ rồi đó...',
      'Mạnh thêm chút nữa đi!',
      'Sắp vỡ rồi kìa...',
      'Thêm một chút nữa thôi!',
    ],
  },

  /**
   * 2. NHẠC NỀN PHÁT NGAY SAU KHI PHÁ BĂNG
   */
  musicUrl: '/assets/aistudio/christmas_7ddd6477.mp3',
  musicTitle: 'Christmas Is Coming',
  musicVolume: 0.72,

  /**
   * 3. LỜI CHÀO ĐÁNG YÊU (Tăng thời gian đọc rộng rãi)
   */
  greetingLines: [
    {
      text: 'Ê, cuối cùng cậu cũng phá được lớp băng rồi à?',
      subtext: 'Làm tớ bị đóng băng ở đây nãy giờ muốn run cầm cập luôn đó.',
      mood: 'waving',
      durationMs: 5600,
    },
    {
      text: 'Khoan đã... cậu có biết hôm nay là ngày gì không?',
      subtext: 'Gợi ý nè: trời lạnh hơn, tuyết đẹp hơn và người nào đó đáng yêu hơn.',
      mood: 'curious',
      durationMs: 5600,
    },
    {
      text: 'Đúng rồi, Giáng Sinh đến rồi đó!',
      subtext: 'Và tớ có giấu một món quà nhỏ chuẩn bị riêng cho cậu ở đây.',
      mood: 'excited',
      durationMs: 5600,
    },
    {
      text: 'Ngồi yên xem tiếp nhé...',
      subtext: 'Đừng chớp mắt, có bất ngờ nhỏ ngay sau đây đấy!',
      mood: 'cheeky',
      durationMs: 5200,
    },
  ] as GreetingLine[],

  /**
   * 4. NHỮNG LỜI CHÚC GIÁNG SINH (Gọn gàng, mỗi điều 1 câu trọn vẹn)
   */
  wishChapters: [
    {
      id: 'fun',
      title: 'Điều thứ nhất',
      subtitle: 'Vui vẻ & rạng rỡ',
      items: [
        {
          text: 'Chúc cậu một mùa Giáng Sinh thật vui, luôn gặp may mắn và ngày nào cũng có thật nhiều tiếng cười.',
          mood: 'happy',
          durationMs: 6500,
        },
      ],
    },
    {
      id: 'care',
      title: 'Điều thứ hai',
      subtitle: 'Quan tâm một chút',
      items: [
        {
          text: 'Mùa đông lạnh lắm, nhớ giữ ấm, ăn uống đầy đủ và chăm sóc bản thân thật tốt nha.',
          mood: 'curious',
          durationMs: 6500,
        },
      ],
    },
    {
      id: 'flirt',
      title: 'Điều thứ ba',
      subtitle: 'Nói khẽ một chút thôi',
      items: [
        {
          text: 'Người ta cần cây thông, cần quà thật to... còn tớ thấy chỉ cần cậu vui là Giáng Sinh này đặc biệt lắm rồi.',
          mood: 'shy',
          durationMs: 7000,
        },
      ],
    },
  ] as WishChapter[],

  /**
   * 5. LÁ THƯ BÍ MẬT TRONG HỘP QUÀ
   */
  giftLetter: {
    dateLabel: 'Đêm Giáng Sinh',
    salutation: 'Gửi cậu,',
    paragraphs: [
      'Thật ra tớ đã mất khá nhiều thời gian để ngồi nghĩ xem nên gửi tặng cậu món quà gì cho thật khác biệt một chút. Cuối cùng, tớ chọn tự tay chuẩn bị thế giới băng tuyết lấp lánh này.',
      'Cảm ơn cậu vì đã xuất hiện một cách rất tự nhiên, làm những ngày bình thường của tớ bỗng nhiên vui vẻ hơn và có thêm thật nhiều điều để mong chờ.',
      'Giáng Sinh này tớ không hứa sẽ mang tuyết thật về cho cậu được, nhưng nếu hôm nào cậu thấy mệt hay muốn tìm ai đó nói linh tinh, nhớ là vẫn có tớ ở đây sẵn sàng nghe nhé.',
    ],
    closing: 'Chúc cậu một đêm Noel thật ấm áp và an yên.',
    signature: 'Hữu Lợi',
    readDurationMs: 14500,
  },

  /**
   * 6. ẢNH TREO TRÊN CÂY THÔNG GIÁNG SINH (Bố trí thoáng rộng, không chồng lấn)
   */
  treePhotos: [
    {
      src: '/assets/aistudio/1797685995872_9180818508734647683_9180818508734647683_7949a191b39b870ce688019fbbcb5b34_e566e9f0.jpg',
      alt: 'Khoảnh khắc đáng yêu trên cây thông',
      objectPosition: '50% 35%',
      topPct: 24,
      leftPct: 50,
      rotateDeg: -2,
      delayMs: 360,
    },
    {
      src: '/assets/aistudio/1797685996611_9180818508734647683_9180818508734647683_60b645a2450cffc4815490fa4224015b_72117853.jpg',
      alt: 'Nụ cười dịu dàng trên cây thông',
      objectPosition: '50% 30%',
      topPct: 48,
      leftPct: 25,
      rotateDeg: -5,
      delayMs: 680,
    },
    {
      src: '/assets/aistudio/1797686153042_561584145105327648_4365965826321478012_3eb0e93e94846ea911d7e18f7d977454_344e4c65.jpg',
      alt: 'Bức ảnh xinh xắn trên cây thông',
      objectPosition: '46% 32%',
      topPct: 48,
      leftPct: 75,
      rotateDeg: 5,
      delayMs: 1000,
    },
    {
      src: '/assets/aistudio/1797686131693_561584145105327648_4365965826321478012_e2af1e45245f56fa8e8571a6bb60e8fd_7788c8a9.jpg',
      alt: 'Kỷ niệm sân trường rạng rỡ',
      objectPosition: '50% 46%',
      scale: 2.35,
      topPct: 74,
      leftPct: 20,
      rotateDeg: 4,
      delayMs: 1320,
    },
    {
      src: '/assets/aistudio/1797685995257_9180818508734647683_9180818508734647683_14c842373c4e2ef544beb2c987cfd249_2ecbcc1d.jpg',
      alt: 'Khoảnh khắc bình yên bên cửa sổ',
      objectPosition: '50% 42%',
      topPct: 74,
      leftPct: 80,
      rotateDeg: -4,
      delayMs: 1640,
    },
  ] as TreePhotoItem[],

  /**
   * 7. MÀN KẾT THÚC
   */
  finale: {
    title: 'Merry Christmas!',
    subtitle: 'Chúc cậu có một mùa Giáng Sinh thật tuyệt vời!',
    teaseLine: 'Quà thì mở xong trong tối nay, còn nụ cười của cậu thì nhớ để dành cho tớ cả năm sau nhé.',
    signature: 'From: Hữu Lợi ❤️',
    dedication: 'Gửi cục dàng: Tô Nguyễn Thảo Anh',
  },
};
