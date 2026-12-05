export type NavId = "command" | "hub" | "fleet" | "analytics" | "reports";

export interface NavTab {
  id: NavId;
  label: string;
  href: string;
}

export const NAV_TABS: NavTab[] = [
  { id: "command", label: "فرمان", href: "/" },
  { id: "hub", label: "هاب هوشمند", href: "/hub" },
  { id: "fleet", label: "ناوگان و محوطه", href: "/fleet" },
  { id: "analytics", label: "تحلیل‌ها", href: "/analytics" },
  { id: "reports", label: "گزارش‌ها", href: "/reports" },
];

export interface CommandMetricRow {
  id: string;
  title: string;
  subtitle: string;
  value: string;
  badge?: string;
  trendUp?: boolean;
  icon: "box" | "chart" | "warehouse";
}

export const COMMAND_OVERVIEW_BY_RANGE: Record<"today" | "week" | "month", CommandMetricRow[]> = {
  today: [
    {
      id: "shipments",
      title: "محموله‌های امروز",
      subtitle: "تحویل‌های ثبت‌شده امروز",
      value: "۱۲٬۳۲۱",
      trendUp: true,
      icon: "box",
    },
    {
      id: "delivery-rate",
      title: "نرخ تحویل به‌موقع",
      subtitle: "شاخص عملکرد ناوگان",
      value: "۹۶٫۴٪",
      trendUp: true,
      icon: "chart",
    },
    {
      id: "warehouses",
      title: "انبارهای فعال",
      subtitle: "عملیات لحظه‌ای مراکز",
      value: "۶۴",
      badge: "پایدار",
      icon: "warehouse",
    },
  ],
  week: [
    {
      id: "shipments",
      title: "محموله‌های هفته",
      subtitle: "تحویل‌های ۷ روز گذشته",
      value: "۸۴٬۱۹۰",
      trendUp: true,
      icon: "box",
    },
    {
      id: "delivery-rate",
      title: "نرخ تحویل به‌موقع",
      subtitle: "میانگین هفتگی شبکه",
      value: "۹۷٫۱٪",
      trendUp: true,
      icon: "chart",
    },
    {
      id: "warehouses",
      title: "انبارهای فعال",
      subtitle: "مراکز آماده بارگیری",
      value: "۶۸",
      badge: "پایدار",
      icon: "warehouse",
    },
  ],
  month: [
    {
      id: "shipments",
      title: "محموله‌های ماه",
      subtitle: "گردش کالا در ماه جاری",
      value: "۳۴۲٬۶۰۰",
      trendUp: true,
      icon: "box",
    },
    {
      id: "delivery-rate",
      title: "نرخ تحویل به‌موقع",
      subtitle: "تطابق با برنامه زمان‌بندی",
      value: "۹۵٫۸٪",
      trendUp: true,
      icon: "chart",
    },
    {
      id: "warehouses",
      title: "انبارهای فعال",
      subtitle: "پوشش سراسری شبکه",
      value: "۷۲",
      badge: "پایدار",
      icon: "warehouse",
    },
  ],
};

export interface TrackingShipment {
  id: string;
  code: string;
  status: string;
  currentLocation: string;
  departure: string;
  arrival: string;
  progress: number;
  eta: string;
}

export const TRACKING_SHIPMENTS: TrackingShipment[] = [
  {
    id: "kpl",
    code: "#521-874-KPL",
    status: "در مسیر",
    currentLocation: "بندر شهید رجایی، بندرعباس",
    departure: "استانبول، ترکیه",
    arrival: "پایانه مرکزی، تهران",
    progress: 72,
    eta: "۴ ساعت دیگر",
  },
  {
    id: "irx",
    code: "#894-210-IRX",
    status: "در حال تخلیه",
    currentLocation: "گمرک جلفا، آذربایجان شرقی",
    departure: "ترابزون، ترکیه",
    arrival: "منطقه ویژه، اصفهان",
    progress: 86,
    eta: "۱ ساعت دیگر",
  },
];

export function toFaDigits(value: string | number): string {
  const map = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
  return String(value).replace(/\d/g, (d) => map[Number(d)]);
}

export const PERFORMANCE_BARS = [
  { month: "مهر", trend: 34, shipments: 62 },
  { month: "آبان", trend: 66, shipments: 88 },
  { month: "آذر", trend: 52, shipments: 74 },
  { month: "دی", trend: 38, shipments: 58 },
  { month: "بهمن", trend: 84, shipments: 92 },
  { month: "اسفند", trend: 46, shipments: 68 },
];

export const INVENTORY_SNAPSHOT_BARS = [
  { month: "آبان", level: 22, label: "۰٫۸٪", tone: "muted" as const },
  { month: "آذر", level: 38, label: "۱٫۳٪", tone: "soft" as const },
  { month: "دی", level: 54, label: "۱٫۹٪", tone: "amber" as const },
  { month: "بهمن", level: 74, label: "۲٫۴٪", tone: "gold" as const },
  { month: "اسفند", level: 94, label: "۳٫۱٪", tone: "hatched" as const },
];

export interface ContainerUnit {
  id: string;
  code: string;
  shortCode: string;
  type: string;
  status: string;
  statusTone: "emerald" | "orange";
  location: string;
  inTransit: string;
  health: string;
  healthNote: string;
  temperature: string;
  tempNote: string;
  humidity: string;
  humidityNote: string;
  lastInspection: string;
  inspectionNote: string;
  routeOrigin: string;
  routeDest: string;
  fuelSaved: string;
  image: string;
  variant: "orange" | "white";
}

export const CONTAINER_UNITS: ContainerUnit[] = [
  {
    id: "ymlu",
    code: "#YMLU 890123",
    shortCode: "YMLU 890123 4",
    type: "۴۰ فوت High Cube",
    status: "فعال",
    statusTone: "emerald",
    location: "محوطه شمالی بندرعباس",
    inTransit: "۲ روز",
    health: "۹۲٪",
    healthNote: "پایش هوشمند",
    temperature: "۲۲°C",
    tempNote: "کنترل هوشمند",
    humidity: "۴۸٪",
    humidityNote: "بهینه‌سازی‌شده",
    lastInspection: "۲۹ اردیبهشت ۱۴۰۵",
    inspectionNote: "زمان‌بندی هوشمند",
    routeOrigin: "بندرعباس",
    routeDest: "تهران",
    fuelSaved: "۱۸٪ صرفه‌جویی سوخت",
    image: "/images/container-orange-mini.png",
    variant: "orange",
  },
  {
    id: "trhu",
    code: "#TRHU 559871",
    shortCode: "TRHU 559871 2",
    type: "۴۰ فوت استاندارد",
    status: "در مسیر",
    statusTone: "orange",
    location: "پایانه ریلی یزد",
    inTransit: "۱ روز",
    health: "۹۶٪",
    healthNote: "پایش هوشمند",
    temperature: "۱۸°C",
    tempNote: "یخچال پایدار",
    humidity: "۴۲٪",
    humidityNote: "بهینه‌سازی‌شده",
    lastInspection: "۳۱ اردیبهشت ۱۴۰۵",
    inspectionNote: "تأیید خودکار",
    routeOrigin: "یزد",
    routeDest: "مشهد",
    fuelSaved: "۲۲٪ صرفه‌جویی سوخت",
    image: "/images/container-white-mini.png",
    variant: "white",
  },
  {
    id: "fscu",
    code: "#FSCU 423198",
    shortCode: "FSCU 423198 8",
    type: "۴۰ فوت یخچالی",
    status: "فعال",
    statusTone: "emerald",
    location: "اسکله ۳، شهید رجایی",
    inTransit: "۳ روز",
    health: "۸۹٪",
    healthNote: "پایش هوشمند",
    temperature: "۴°C",
    tempNote: "زنجیره سرد",
    humidity: "۵۱٪",
    humidityNote: "تنظیم خودکار",
    lastInspection: "۲۷ اردیبهشت ۱۴۰۵",
    inspectionNote: "بازبینی دوره‌ای",
    routeOrigin: "بندرعباس",
    routeDest: "اصفهان",
    fuelSaved: "۱۵٪ صرفه‌جویی سوخت",
    image: "/images/container-orange-mini.png",
    variant: "orange",
  },
];

export interface YardScheduleItem {
  id: string;
  code: string;
  hourSlot: "۱۷" | "۱۸" | "۱۹";
  area: string;
  dock: string;
  cargo: string;
  active?: boolean;
  offsetCols: number;
  spanCols: number;
}

export const YARD_SCHEDULES: YardScheduleItem[] = [
  {
    id: "s1",
    code: "#۲۷۱۰-۰۰۱",
    hourSlot: "۱۷",
    area: "بخش B",
    dock: "جایگاه ۲",
    cargo: "محموله اولویت‌دار",
    active: true,
    offsetCols: 0,
    spanCols: 2,
  },
  {
    id: "s2",
    code: "#۲۶۸۹-۰۰۱",
    hourSlot: "۱۸",
    area: "بخش B",
    dock: "جایگاه ۱",
    cargo: "کانتینر واحد ۰۱",
    offsetCols: 1,
    spanCols: 2,
  },
  {
    id: "s3",
    code: "#۲۶۸۹-۰۰۲",
    hourSlot: "۱۹",
    area: "بخش B",
    dock: "جایگاه ۳",
    cargo: "کانتینر واحد ۰۲",
    offsetCols: 0,
    spanCols: 1,
  },
  {
    id: "s4",
    code: "#۲۶۸۹-۰۰۳",
    hourSlot: "۱۹",
    area: "بخش B",
    dock: "جایگاه ۴",
    cargo: "کانتینر واحد ۰۳",
    offsetCols: 2,
    spanCols: 1,
  },
];

export interface ReportManifestRow {
  id: string;
  code: string;
  corridor: string;
  carrier: string;
  weight: string;
  status: "تحویل‌شده" | "در مسیر" | "ترخیص گمرکی" | "نیاز به بازبینی";
  delayRisk: string;
  updatedAt: string;
}

export const REPORT_MANIFESTS: ReportManifestRow[] = [
  {
    id: "r1",
    code: "#521-874-KPL",
    corridor: "استانبول ← بندرعباس ← تهران",
    carrier: "ناوگان ریلی تراکو ۰۴",
    weight: "۲۴٫۸ تن",
    status: "در مسیر",
    delayRisk: "کم (۴٪)",
    updatedAt: "۱۴ دقیقه پیش",
  },
  {
    id: "r2",
    code: "#YMLU-890123",
    corridor: "بندر شهید رجایی ← پایانه آپرین",
    carrier: "قطار باری سریع ۰۹",
    weight: "۲۸٫۲ تن",
    status: "تحویل‌شده",
    delayRisk: "صفر",
    updatedAt: "۳۸ دقیقه پیش",
  },
  {
    id: "r3",
    code: "#TRK-45272",
    corridor: "اسکله ۵ منطقه A ← انبار مرکزی",
    carrier: "کشنده سنگین #۴۵۲۷۲",
    weight: "۱۹٫۵ تن",
    status: "ترخیص گمرکی",
    delayRisk: "متوسط (۱۶٪)",
    updatedAt: "۱ ساعت پیش",
  },
  {
    id: "r4",
    code: "#FSCU-423198",
    corridor: "جلفا ← تبریز ← اصفهان",
    carrier: "ناوگان یخچالی ۱۲",
    weight: "۲۱٫۰ تن",
    status: "در مسیر",
    delayRisk: "کم (۷٪)",
    updatedAt: "۲ ساعت پیش",
  },
  {
    id: "r5",
    code: "#TRHU-559871",
    corridor: "یزد ← طبس ← مشهد",
    carrier: "واگن باری ۰۷",
    weight: "۲۶٫۴ تن",
    status: "نیاز به بازبینی",
    delayRisk: "هشدار (۲۸٪)",
    updatedAt: "۳ ساعت پیش",
  },
];
