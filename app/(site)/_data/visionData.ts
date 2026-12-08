export interface MemberRecord {
  id: string;
  name: string;
  department: string;
  cellGroup: string;
  status: "Active" | "First Timer" | "Visitor" | "Inactive";
  phone: string;
  email: string;
  joinedDate: string;
  totalGiven: number;
  avatarInitials: string;
  avatarColor: string;
}

export interface GivingTransaction {
  id: string;
  memberName: string;
  fund: "Tithes & offerings" | "Building fund" | "Missions" | "Welfare";
  amount: number;
  channel: "Bank Transfer" | "Paystack Card" | "Flutterwave" | "Cash";
  accountNumber: string;
  timestamp: string;
  reference: string;
}

export interface DedicatedFundAccount {
  id: string;
  fundName: "Tithes & offerings" | "Building fund" | "Missions";
  accountNumber: string;
  bankName: string;
  totalCollected: number;
  sharePercent: number;
  barColor: string;
}

export interface PrayerRequestItem {
  id: string;
  author: string;
  category: "Healing" | "Family" | "Thanksgiving" | "Guidance";
  message: string;
  submittedAt: string;
  prayedCount: number;
  status: "New" | "Prayed Over";
}

export interface CourseLesson {
  id: string;
  title: string;
  type: "Video" | "PDF" | "Quiz";
  duration: string;
  completed: boolean;
  locked?: boolean;
  previewText: string;
}

export interface MessageCampaign {
  id: string;
  title: string;
  audience: string;
  channels: ("Push" | "In-app" | "Email" | "SMS")[];
  recipients: number;
  creditsUsed: number;
  sentAt: string;
  status: "Delivered" | "Scheduled";
}

export const SCRIPTURE_LOOKUP: Record<
  string,
  { ref: string; translation: string; text: string }
> = {
  "ps 46 1": {
    ref: "Psalm 46:1",
    translation: "NKJV",
    text: "God is our refuge and strength, a very present help in trouble.",
  },
  "jn 3 16": {
    ref: "John 3:16",
    translation: "NIV",
    text: "For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life.",
  },
  "ps 23 1": {
    ref: "Psalm 23:1-2",
    translation: "NKJV",
    text: "The Lord is my shepherd; I shall not want. He makes me to lie down in green pastures; He leads me beside the still waters.",
  },
  "rom 8 28": {
    ref: "Romans 8:28",
    translation: "ESV",
    text: "And we know that for those who love God all things work together for good, for those who are called according to his purpose.",
  },
  "isa 40 31": {
    ref: "Isaiah 40:31",
    translation: "KJV",
    text: "But they that wait upon the Lord shall renew their strength; they shall mount up with wings as eagles.",
  },
};

export const INITIAL_MEMBERS: MemberRecord[] = [
  {
    id: "VIS-1041",
    name: "Deaconess Adaobi Nwosu",
    department: "Choir & Worship",
    cellGroup: "Amassoma Central Cell",
    status: "Active",
    phone: "+234 803 442 1901",
    email: "adaobi.nwosu@gmail.com",
    joinedDate: "Jan 2024",
    totalGiven: 645000,
    avatarInitials: "AN",
    avatarColor: "bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300",
  },
  {
    id: "VIS-1042",
    name: "Pastor Tunde Adeyemi",
    department: "Pastoral & Teaching",
    cellGroup: "Victoria Island Cell",
    status: "Active",
    phone: "+234 802 918 3340",
    email: "tunde.adeyemi@vision.ng",
    joinedDate: "Mar 2023",
    totalGiven: 920000,
    avatarInitials: "TA",
    avatarColor: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300",
  },
  {
    id: "VIS-1043",
    name: "Chisom Okafor",
    department: "Media & Live Studio",
    cellGroup: "Yenagoa Connect",
    status: "First Timer",
    phone: "+234 809 551 7822",
    email: "chisom.okafor@yahoo.com",
    joinedDate: "Nov 2026",
    totalGiven: 85000,
    avatarInitials: "CO",
    avatarColor: "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300",
  },
  {
    id: "VIS-1044",
    name: "Bro. Ibrahim Bello",
    department: "Ushering & Hospitality",
    cellGroup: "Ikeja GRA Fellowship",
    status: "Active",
    phone: "+234 818 220 9012",
    email: "ibrahim.bello@outlook.com",
    joinedDate: "Jul 2025",
    totalGiven: 410000,
    avatarInitials: "IB",
    avatarColor: "bg-sky-100 text-sky-700 dark:bg-sky-500/20 dark:text-sky-300",
  },
  {
    id: "VIS-1045",
    name: "Sis. Bukola Olaniyan",
    department: "Children Ministry",
    cellGroup: "Yaba House Church",
    status: "Visitor",
    phone: "+234 805 634 1189",
    email: "bukola.o@gmail.com",
    joinedDate: "Oct 2026",
    totalGiven: 35000,
    avatarInitials: "BO",
    avatarColor: "bg-fuchsia-100 text-fuchsia-700 dark:bg-fuchsia-500/20 dark:text-fuchsia-300",
  },
  {
    id: "VIS-1046",
    name: "Elder Chinedu Eze",
    department: "Welfare & Missions",
    cellGroup: "Ada-George Parish",
    status: "Active",
    phone: "+234 806 771 4405",
    email: "chinedu.eze@gmail.com",
    joinedDate: "Feb 2024",
    totalGiven: 780000,
    avatarInitials: "CE",
    avatarColor: "bg-violet-100 text-violet-700 dark:bg-violet-500/20 dark:text-violet-300",
  },
];

export const DEDICATED_ACCOUNTS: DedicatedFundAccount[] = [
  {
    id: "tithes",
    fundName: "Tithes & offerings",
    accountNumber: "9021 4471 36",
    bankName: "Providus Virtual Account",
    totalCollected: 1651000,
    sharePercent: 44.9,
    barColor: "#5B46F6",
  },
  {
    id: "building",
    fundName: "Building fund",
    accountNumber: "9021 4471 52",
    bankName: "Providus Virtual Account",
    totalCollected: 899000,
    sharePercent: 24.5,
    barColor: "#10B981",
  },
  {
    id: "missions",
    fundName: "Missions",
    accountNumber: "9021 4471 87",
    bankName: "Providus Virtual Account",
    totalCollected: 687355,
    sharePercent: 18.7,
    barColor: "#F59E0B",
  },
];

export const INITIAL_TRANSACTIONS: GivingTransaction[] = [
  {
    id: "GIV-9841",
    memberName: "Deaconess Adaobi Nwosu",
    fund: "Tithes & offerings",
    amount: 250000,
    channel: "Bank Transfer",
    accountNumber: "9021 4471 36",
    timestamp: "Sunday, 10:14 AM",
    reference: "NIP-20261129-8821",
  },
  {
    id: "GIV-9840",
    memberName: "Elder Chinedu Eze",
    fund: "Building fund",
    amount: 150000,
    channel: "Paystack Card",
    accountNumber: "9021 4471 52",
    timestamp: "Sunday, 09:45 AM",
    reference: "PSK-993104-NG",
  },
  {
    id: "GIV-9839",
    memberName: "Bro. Ibrahim Bello",
    fund: "Missions",
    amount: 75000,
    channel: "Bank Transfer",
    accountNumber: "9021 4471 87",
    timestamp: "Saturday, 04:50 PM",
    reference: "NIP-20261128-4410",
  },
  {
    id: "GIV-9838",
    memberName: "Chisom Okafor",
    fund: "Welfare",
    amount: 45000,
    channel: "Flutterwave",
    accountNumber: "9021 4471 36",
    timestamp: "Friday, 01:18 PM",
    reference: "FLW-771204-NG",
  },
];

export const INITIAL_PRAYERS: PrayerRequestItem[] = [
  {
    id: "PR-201",
    author: "Sis. Bukola Olaniyan",
    category: "Thanksgiving",
    message: "Thanking God for safe delivery and naming ceremony this coming Sunday.",
    submittedAt: "2 hours ago",
    prayedCount: 18,
    status: "Prayed Over",
  },
  {
    id: "PR-202",
    author: "Bro. Ibrahim Bello",
    category: "Guidance",
    message: "Asking the church to agree with me on my upcoming business expansion in Port Harcourt.",
    submittedAt: "45 mins ago",
    prayedCount: 9,
    status: "New",
  },
  {
    id: "PR-203",
    author: "Anonymous Member",
    category: "Healing",
    message: "Praying for complete restoration and strength for my mother recovering after surgery.",
    submittedAt: "15 mins ago",
    prayedCount: 6,
    status: "New",
  },
];

export const INITIAL_COURSE_LESSONS: CourseLesson[] = [
  {
    id: "l1",
    title: "Welcome to the family",
    type: "Video",
    duration: "12 min",
    completed: true,
    previewText: "Meet our senior pastors, understand our church vision, and find your first cell group.",
  },
  {
    id: "l2",
    title: "Who is Jesus?",
    type: "PDF",
    duration: "8 min read",
    completed: true,
    previewText: "Scriptural study guide covering the life, ministry, and redemptive work of Christ.",
  },
  {
    id: "l3",
    title: "Check your understanding",
    type: "Quiz",
    duration: "5 questions",
    completed: true,
    previewText: "Quick reflection check on salvation, grace, and New Testament foundations.",
  },
  {
    id: "l4",
    title: "Prayer and the Word",
    type: "Video",
    duration: "18 min",
    completed: false,
    previewText: "Building a consistent daily devotional habit with guided scripture meditation.",
  },
  {
    id: "l5",
    title: "Final assessment",
    type: "Quiz",
    duration: "10 questions",
    completed: false,
    locked: true,
    previewText: "Complete Lesson 4 to unlock your certificate & ministry department placement.",
  },
];

export const INITIAL_CAMPAIGNS: MessageCampaign[] = [
  {
    id: "MSG-301",
    title: "Thanksgiving Sunday & Anointing Service Reminder",
    audience: "All Members (196 contacts)",
    channels: ["Push", "In-app", "Email"],
    recipients: 196,
    creditsUsed: 0,
    sentAt: "Nov 28, 08:00 AM",
    status: "Delivered",
  },
  {
    id: "MSG-302",
    title: "First Timers Welcome Lunch Invitation",
    audience: "First Timers (24 members)",
    channels: ["Push", "SMS"],
    recipients: 24,
    creditsUsed: 12,
    sentAt: "Nov 29, 02:30 PM",
    status: "Delivered",
  },
  {
    id: "MSG-303",
    title: "Automated Birthday Blessings Dispatch",
    audience: "Auto-triggered Daily",
    channels: ["Email", "In-app"],
    recipients: 7,
    creditsUsed: 0,
    sentAt: "Today, 07:00 AM",
    status: "Delivered",
  },
];

export const MONTHLY_MEMBER_BARS = [
  { month: "Jan", count: 8 },
  { month: "Feb", count: 11 },
  { month: "Mar", count: 14 },
  { month: "Apr", count: 10 },
  { month: "May", count: 15 },
  { month: "Jun", count: 16 },
  { month: "Jul", count: 13 },
  { month: "Aug", count: 19 },
  { month: "Sep", count: 22 },
  { month: "Oct", count: 91, highlight: true },
];

export const SUNDAY_ATTENDANCE_BARS = [
  { week: "W1", count: 178 },
  { week: "W2", count: 184 },
  { week: "W3", count: 188 },
  { week: "W4", count: 192 },
  { week: "W5", count: 196 },
  { week: "W6", count: 201 },
  { week: "W7", count: 204 },
  { week: "W8", count: 209 },
];

export const MONTHLY_GIVING_BARS = [
  { month: "Jan", amount: 1650000 },
  { month: "Feb", amount: 1820000 },
  { month: "Mar", amount: 2100000 },
  { month: "Apr", amount: 3150000 },
  { month: "May", amount: 2450000 },
  { month: "Jun", amount: 2780000 },
  { month: "Jul", amount: 2620000 },
  { month: "Aug", amount: 2680000 },
  { month: "Sep", amount: 2940000 },
  { month: "Oct", amount: 3674516, highlight: true },
];

export const CHURCH_DIRECTORY = [
  {
    name: "Vision Family Church, Amassoma",
    subdomain: "vfc-amassoma.vision.cc",
    members: 196,
    location: "Amassoma, Bayelsa State",
    address: "Vision Family Church Auditorium, Amassoma",
  },
  {
    name: "Grace Covenant Cathedral, Lekki",
    subdomain: "gracecovenant.vision.cc",
    members: 1420,
    location: "Lekki Phase 1, Lagos State",
    address: "Plot 14 Admiralty Way, Lekki Phase 1, Lagos",
  },
  {
    name: "Living Hope Chapel, Wuse II",
    subdomain: "livinghope.vision.cc",
    members: 680,
    location: "Wuse II, FCT Abuja",
    address: "42 Aminu Kano Crescent, Wuse II, Abuja",
  },
  {
    name: "Mount Zion Assemblies, Port Harcourt",
    subdomain: "mountzion.vision.cc",
    members: 930,
    location: "Ada-George, Port Harcourt",
    address: "No 21 Church Street, Ada-George, Port Harcourt",
  },
];

export const PRICING_PLANS = [
  {
    id: "starter",
    name: "Starter",
    tagline: "Everything a growing church needs to engage members and sell digital resources.",
    monthlyPrice: 15500,
    strikePrice: 20000,
    cta: "Select plan",
    popular: false,
    features: [
      "Up to 150 members",
      "Up to 2 Admins",
      "5GB Secure Storage",
      "Up to 2 Giving Accounts",
      "Up to 4 Transfer Numbers",
      "Basic Analytics & Reports",
      "Up to 2 free books & courses",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    tagline: "Advanced tools for established standalone churches scaling their community.",
    monthlyPrice: 45500,
    strikePrice: 60000,
    cta: "Start free trial",
    popular: true,
    features: [
      "Up to 2,500 Members",
      "Up to 10 Admins",
      "20GB Secure Storage",
      "Up to 4 Giving Accounts",
      "Up to 6 Transfer Numbers",
      "Expense Tracking & Multi-funds",
      "Advanced Analytics & Insights",
      "Unlimited free books & courses",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    tagline: "For mega-churches and multi-branch denominations.",
    monthlyPrice: 95500,
    strikePrice: 120000,
    cta: "Select plan",
    popular: false,
    features: [
      "Unlimited Members",
      "Unlimited Admins",
      "Unlimited Storage",
      "Up to 6 Giving Accounts",
      "Up to 10 Transfer Numbers",
      "Expense Tracking & Multi-funds",
      "Multi-branch Network Management",
      "Network-wide Broadcasts",
      "Network-wide Bookstore & Courses",
      "Children's Ministry Check-in",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    tagline: "For large networks, white-labelling and custom integrations.",
    monthlyPrice: null,
    strikePrice: null,
    cta: "Contact sales",
    popular: false,
    features: [
      "Dedicated account manager",
      "Custom member and storage limits",
      "On-premise hybrid options",
      "Priority support and custom integrations",
    ],
  },
];

export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString("en-NG")}`;
}
