export type NavId =
  | "command"
  | "flow"
  | "warehouses"
  | "hub"
  | "fleet"
  | "analytics"
  | "reports"
  | "shipments"
  | "settings";

export interface NavTab {
  id: NavId;
  label: string;
  href: string;
}

export const NAV_TABS: NavTab[] = [
  { id: "command", label: "فرمان", href: "/" },
  { id: "flow", label: "جریان", href: "/flow" },
  { id: "warehouses", label: "انبارها", href: "/warehouses" },
  { id: "hub", label: "هاب هوشمند", href: "/hub" },
  { id: "fleet", label: "ناوگان", href: "/fleet" },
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

export interface DockBayStatus {
  id: string;
  bayName: string;
  truckCode: string;
  cargoTitle: string;
  progress: number;
  progressLabel: string;
  status: "در حال بارگیری" | "آماده اعزام" | "تخلیه تکمیل";
  eta: string;
}

export const DOCK_BAYS: DockBayStatus[] = [
  {
    id: "bay-1",
    bayName: "اسکله بارگیری ۰۱",
    truckCode: "TRK#45272",
    cargoTitle: "محموله کانتینری بندرعباس",
    progress: 84,
    progressLabel: "۸۴٪",
    status: "در حال بارگیری",
    eta: "۱۸ دقیقه تا حرکت",
  },
  {
    id: "bay-2",
    bayName: "اسکله بارگیری ۰۲",
    truckCode: "TRK#48109",
    cargoTitle: "قطعات صنعتی خودرو",
    progress: 100,
    progressLabel: "۱۰۰٪",
    status: "تخلیه تکمیل",
    eta: "آماده پلمپ",
  },
  {
    id: "bay-3",
    bayName: "اسکله بارگیری ۰۳",
    truckCode: "TRK#39044",
    cargoTitle: "محموله دارویی زنجیره سرد",
    progress: 48,
    progressLabel: "۴۸٪",
    status: "آماده اعزام",
    eta: "۴۲ دقیقه تا حرکت",
  },
];

export interface FlowRouteItem {
  id: string;
  code: string;
  title: string;
  origin: string;
  hub: string;
  destination: string;
  speed: string;
  progress: number;
  progressFa: string;
  fuelSaved: string;
  status: string;
  checkpoints: Array<{ place: string; time: string; done: boolean }>;
}

export const FLOW_ROUTES: FlowRouteItem[] = [
  {
    id: "flow-1",
    code: "#521-874-KPL",
    title: "کریدور ترانزیت جنوب ← مرکز",
    origin: "استانبول، ترکیه",
    hub: "بندر شهید رجایی",
    destination: "پایانه مرکزی تهران",
    speed: "۸۴ کیلومتر/ساعت",
    progress: 72,
    progressFa: "۷۲٪",
    fuelSaved: "۱۸٪ صرفه‌جویی",
    status: "در مسیر",
    checkpoints: [
      { place: "گمرک بازرگان — ترخیص الکترونیک", time: "۰۸:۱۵", done: true },
      { place: "پایانه بندر شهید رجایی — تعویض بوژی", time: "۱۳:۴۰", done: true },
      { place: "ایستگاه ریلی قم — پایش دما و پلمپ", time: "۱۷:۲۰", done: false },
      { place: "تخلیه نهایی — هاب آپرین تهران", time: "۱۹:۴۵", done: false },
    ],
  },
  {
    id: "flow-2",
    code: "#894-210-IRX",
    title: "کریدور شمال‌غرب ← اصفهان",
    origin: "ترابزون، ترکیه",
    hub: "گمرک جلفا",
    destination: "منطقه ویژه اصفهان",
    speed: "۷۶ کیلومتر/ساعت",
    progress: 86,
    progressFa: "۸۶٪",
    fuelSaved: "۲۱٪ صرفه‌جویی",
    status: "در حال تخلیه",
    checkpoints: [
      { place: "ورود به مرز جلفا — اسکن ایکس‌ری", time: "۰۶:۵۰", done: true },
      { place: "هاب تبریز — انتقال به کشنده جاده‌ای", time: "۱۱:۰۵", done: true },
      { place: "ورودی اتوبان کاشان — پلمپ تأییدشده", time: "۱۵:۱۰", done: true },
      { place: "تخلیه در انبار زنجیره سرد اصفهان", time: "۱۶:۳۰", done: false },
    ],
  },
  {
    id: "flow-3",
    code: "#YMLU 890123",
    title: "محور ریلی بندرعباس ← مشهد",
    origin: "اسکله ۵ بندرعباس",
    hub: "پایانه ریلی یزد",
    destination: "بارانداز شرق مشهد",
    speed: "۹۲ کیلومتر/ساعت",
    progress: 58,
    progressFa: "۵۸٪",
    fuelSaved: "۱۶٪ صرفه‌جویی",
    status: "بارگیری ریلی",
    checkpoints: [
      { place: "اسکله ۵ — بارگیری با جرثقیل برقی", time: "۰۹:۰۰", done: true },
      { place: "ایستگاه سیرجان — کنترل محور و وزن", time: "۱۲:۲۰", done: true },
      { place: "هاب یزد — اتصال به قطار سریع‌السیر", time: "۱۸:۰۰", done: false },
      { place: "تحویل نهایی — پایانه مشهد", time: "۲۳:۱۵", done: false },
    ],
  },
];

export interface WarehouseNode {
  id: string;
  name: string;
  city: string;
  zoneCode: string;
  capacityUsed: number;
  capacityLabel: string;
  freeSlots: string;
  temperature: string;
  activeDocks: string;
  status: "پایدار" | "پرتراکم" | "هشدار ظرفیت";
  zones: Array<{ title: string; fill: number; fillLabel: string }>;
}

export const WAREHOUSE_NODES: WarehouseNode[] = [
  {
    id: "wh-raj",
    name: "پایانه کانتینری شهید رجایی",
    city: "بندرعباس",
    zoneCode: "WH-BND-01",
    capacityUsed: 82,
    capacityLabel: "۸۲٪",
    freeSlots: "۴۱۲ جایگاه",
    temperature: "۲۲°C",
    activeDocks: "۱۴ از ۱۶ سکو",
    status: "پایدار",
    zones: [
      { title: "منطقه A — کانتینر ۴۰ فوت", fill: 86, fillLabel: "۸۶٪" },
      { title: "منطقه B — بارهای ترانزیتی", fill: 78, fillLabel: "۷۸٪" },
      { title: "منطقه C — محموله ویژه", fill: 64, fillLabel: "۶۴٪" },
    ],
  },
  {
    id: "wh-aprin",
    name: "مرکز لجستیک و ریلی آپرین",
    city: "تهران",
    zoneCode: "WH-THR-04",
    capacityUsed: 72,
    capacityLabel: "۷۲٪",
    freeSlots: "۵۳۸ جایگاه",
    temperature: "۱۹°C",
    activeDocks: "۱۱ از ۱۲ سکو",
    status: "پایدار",
    zones: [
      { title: "خط ۱ — تخلیه واگن باری", fill: 74, fillLabel: "۷۴٪" },
      { title: "خط ۲ — سورتینگ نوار نقاله", fill: 81, fillLabel: "۸۱٪" },
      { title: "خط ۳ — بسته‌بندی سریع", fill: 58, fillLabel: "۵۸٪" },
    ],
  },
  {
    id: "wh-esf",
    name: "انبار هوشمند زنجیره سرد",
    city: "اصفهان",
    zoneCode: "WH-ESF-02",
    capacityUsed: 91,
    capacityLabel: "۹۱٪",
    freeSlots: "۹۴ جایگاه",
    temperature: "۴°C",
    activeDocks: "۸ از ۸ سکو",
    status: "هشدار ظرفیت",
    zones: [
      { title: "سالن یخچالی دارویی", fill: 94, fillLabel: "۹۴٪" },
      { title: "سالن محصولات فاسدشدنی", fill: 88, fillLabel: "۸۸٪" },
      { title: "بخش قرنطینه و کنترل", fill: 72, fillLabel: "۷۲٪" },
    ],
  },
  {
    id: "wh-jolfa",
    name: "گمرک و بارانداز شمال‌غرب",
    city: "جلفا",
    zoneCode: "WH-JLF-03",
    capacityUsed: 74,
    capacityLabel: "۷۴٪",
    freeSlots: "۱۸۶ جایگاه",
    temperature: "۱۵°C",
    activeDocks: "۶ از ۸ سکو",
    status: "پرتراکم",
    zones: [
      { title: "گیت ۱ — ترانزیت ترکیه", fill: 82, fillLabel: "۸۲٪" },
      { title: "گیت ۲ — پلمپ ریلی", fill: 69, fillLabel: "۶۹٪" },
      { title: "بخش نگهداری موقت", fill: 61, fillLabel: "۶۱٪" },
    ],
  },
  {
    id: "wh-mhd",
    name: "پایانه شرق و کریدور آسیای میانه",
    city: "مشهد",
    zoneCode: "WH-MHD-05",
    capacityUsed: 56,
    capacityLabel: "۵۶٪",
    freeSlots: "۶۱۰ جایگاه",
    temperature: "۱۸°C",
    activeDocks: "۷ از ۱۰ سکو",
    status: "پایدار",
    zones: [
      { title: "محوطه کانتینر استاندارد", fill: 52, fillLabel: "۵۲٪" },
      { title: "ترمینال صادراتی شرق", fill: 65, fillLabel: "۶۵٪" },
      { title: "بخش بسته‌بندی پالت", fill: 49, fillLabel: "۴۹٪" },
    ],
  },
  {
    id: "wh-yzd",
    name: "هاب ریلی فلات مرکزی",
    city: "یزد",
    zoneCode: "WH-YZD-06",
    capacityUsed: 63,
    capacityLabel: "۶۳٪",
    freeSlots: "۳۲۰ جایگاه",
    temperature: "۲۴°C",
    activeDocks: "۵ از ۸ سکو",
    status: "پایدار",
    zones: [
      { title: "سکوهای بارگیری معدنی", fill: 71, fillLabel: "۷۱٪" },
      { title: "نگهداری کانتینر خالی", fill: 54, fillLabel: "۵۴٪" },
      { title: "ایستگاه تعمیرات واگن", fill: 60, fillLabel: "۶۰٪" },
    ],
  },
];

export interface ShipmentRecord {
  id: string;
  code: string;
  mode: "ریلی" | "جاده‌ای" | "ترکیبی";
  title: string;
  origin: string;
  destination: string;
  status: "در مسیر" | "تحویل‌شده" | "ترخیص گمرکی" | "نیاز به بازبینی";
  progress: number;
  progressFa: string;
  weight: string;
  dimensions: string;
  temp: string;
  humidity: string;
  sealId: string;
  carrier: string;
  image: string;
  eta: string;
}

export const SHIPMENT_RECORDS: ShipmentRecord[] = [
  {
    id: "sh-1",
    code: "#521-874-KPL",
    mode: "ترکیبی",
    title: "تجهیزات الکترونیک و بسته‌بندی صنعتی",
    origin: "استانبول، ترکیه",
    destination: "پایانه مرکزی تهران",
    status: "در مسیر",
    progress: 72,
    progressFa: "۷۲٪",
    weight: "۲۴٫۸ تن",
    dimensions: "۱۲٫۱۹ × ۲٫۴۴ × ۲٫۵۹ متر",
    temp: "۲۱°C",
    humidity: "۴۶٪",
    sealId: "SEAL-TR-99412",
    carrier: "ناوگان ترکیبی تراکو ۰۴",
    image: "/images/rail-containers.png",
    eta: "۴ ساعت دیگر",
  },
  {
    id: "sh-2",
    code: "#YMLU 890123",
    mode: "ریلی",
    title: "کانتینر ۴۰ فوت High Cube صادراتی",
    origin: "بندر شهید رجایی",
    destination: "پایانه آپرین تهران",
    status: "تحویل‌شده",
    progress: 100,
    progressFa: "۱۰۰٪",
    weight: "۲۸٫۲ تن",
    dimensions: "۱۲٫۱۹ × ۲٫۴۴ × ۲٫۸۹ متر",
    temp: "۲۲°C",
    humidity: "۴۸٪",
    sealId: "SEAL-IR-89012",
    carrier: "قطار باری سریع ۰۹",
    image: "/images/container-orange-mini.png",
    eta: "تحویل ثبت شد",
  },
  {
    id: "sh-3",
    code: "TRK#45272",
    mode: "جاده‌ای",
    title: "محموله سنگین کانتینری اسکله ۵",
    origin: "اسکله ۵، منطقه A",
    destination: "انبار مرکزی تهران",
    status: "ترخیص گمرکی",
    progress: 64,
    progressFa: "۶۴٪",
    weight: "۱۹٫۵ تن",
    dimensions: "۱۲٫۱۹ × ۲٫۴۴ × ۲٫۵۹ متر",
    temp: "۲۳°C",
    humidity: "۴۴٪",
    sealId: "SEAL-ZD-45272",
    carrier: "کشنده سنگین #۴۵۲۷۲",
    image: "/images/red-cargo-truck.png",
    eta: "۶ ساعت دیگر",
  },
  {
    id: "sh-4",
    code: "#TRHU 559871",
    mode: "ریلی",
    title: "محموله قطعات صنعتی و زنجیره سرد",
    origin: "پایانه ریلی یزد",
    destination: "بارانداز شرق مشهد",
    status: "نیاز به بازبینی",
    progress: 48,
    progressFa: "۴۸٪",
    weight: "۲۶٫۴ تن",
    dimensions: "۱۲٫۱۹ × ۲٫۴۴ × ۲٫۵۹ متر",
    temp: "۱۸°C",
    humidity: "۴۲٪",
    sealId: "SEAL-YZ-55987",
    carrier: "واگن باری ۰۷",
    image: "/images/container-white-mini.png",
    eta: "بازبینی فنی",
  },
];

