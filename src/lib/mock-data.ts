export type ZoneStatus = "green" | "yellow" | "red";
export type ReportCategory = "Infrastructure" | "Safety" | "Health" | "Corruption" | "Emergency";
export type ReportStatus = "New" | "Under Review" | "Resolved" | "Escalated";

export interface LGA {
  id: string;
  name: string;
  chairman: string;
  status: ZoneStatus;
  trend: "improving" | "worsening" | "stable";
  reports: number;
  responseRate: number; // 0-100
  lastGovActivity: string;
  topIssues: string[];
  // grid coords for stylized map
  col: number;
  row: number;
}

export const LGAS: LGA[] = [
  { id: "warri-south", name: "Warri South", chairman: "Hon. Michael Tidi", status: "red", trend: "worsening", reports: 412, responseRate: 38, lastGovActivity: "2 days ago", topIssues: ["Flooding on Airport Rd", "Power outages", "Refuse collection", "Street lighting", "Road potholes"], col: 2, row: 5 },
  { id: "warri-north", name: "Warri North", chairman: "Hon. Smart Asekutu", status: "yellow", trend: "stable", reports: 198, responseRate: 61, lastGovActivity: "yesterday", topIssues: ["Pipeline leakage", "School fees", "Health centre staffing"], col: 1, row: 4 },
  { id: "warri-sw", name: "Warri South-West", chairman: "Hon. Weyinmi Agbateyiniro", status: "red", trend: "worsening", reports: 287, responseRate: 29, lastGovActivity: "5 days ago", topIssues: ["Boat accident reports", "Erosion", "Drinking water", "Security patrol gaps"], col: 1, row: 5 },
  { id: "uvwie", name: "Uvwie", chairman: "Hon. Onoriode Agofure", status: "yellow", trend: "improving", reports: 234, responseRate: 72, lastGovActivity: "3 hours ago", topIssues: ["Effurun market congestion", "Drainage", "Traffic enforcement"], col: 2, row: 4 },
  { id: "udu", name: "Udu", chairman: "Hon. Jite Brown", status: "green", trend: "stable", reports: 86, responseRate: 84, lastGovActivity: "today", topIssues: ["Road grading request", "Solar streetlights"], col: 2, row: 6 },
  { id: "sapele", name: "Sapele", chairman: "Hon. Eugene Inoaghan", status: "yellow", trend: "improving", reports: 176, responseRate: 67, lastGovActivity: "yesterday", topIssues: ["Riverbank erosion", "Hospital wait times", "Market tax disputes"], col: 3, row: 4 },
  { id: "okpe", name: "Okpe", chairman: "Hon. Isaiah Esiovwa", status: "green", trend: "stable", reports: 94, responseRate: 79, lastGovActivity: "today", topIssues: ["Borehole maintenance", "School roofing"], col: 3, row: 3 },
  { id: "ethiope-east", name: "Ethiope East", chairman: "Hon. Friday Ehidiamen", status: "green", trend: "improving", reports: 102, responseRate: 88, lastGovActivity: "2 hours ago", topIssues: ["Abraka road widening", "Lecture hall request"], col: 4, row: 3 },
  { id: "ethiope-west", name: "Ethiope West", chairman: "Hon. Victor Omoeguname", status: "yellow", trend: "stable", reports: 158, responseRate: 64, lastGovActivity: "yesterday", topIssues: ["Oghara water supply", "Market sanitation", "Bus park dispute"], col: 3, row: 2 },
  { id: "ughelli-north", name: "Ughelli North", chairman: "Hon. Jaiyeoba Onos", status: "yellow", trend: "worsening", reports: 221, responseRate: 55, lastGovActivity: "3 days ago", topIssues: ["Cult clash reports", "Power transformer", "Hospital staffing"], col: 4, row: 4 },
  { id: "ughelli-south", name: "Ughelli South", chairman: "Hon. Reuben Izeze", status: "green", trend: "stable", reports: 112, responseRate: 76, lastGovActivity: "yesterday", topIssues: ["Road resurfacing", "Civic hall"], col: 4, row: 5 },
  { id: "isoko-north", name: "Isoko North", chairman: "Hon. Christopher Eriyo", status: "green", trend: "stable", reports: 78, responseRate: 81, lastGovActivity: "today", topIssues: ["Farm input subsidy", "Market road"], col: 5, row: 4 },
  { id: "isoko-south", name: "Isoko South", chairman: "Hon. Itiako Ikpokpo", status: "yellow", trend: "improving", reports: 142, responseRate: 69, lastGovActivity: "yesterday", topIssues: ["Oleh flooding", "Health post drugs", "Bridge railing"], col: 5, row: 5 },
  { id: "patani", name: "Patani", chairman: "Hon. Mofe Edema", status: "red", trend: "worsening", reports: 168, responseRate: 31, lastGovActivity: "6 days ago", topIssues: ["River flooding", "Displaced families", "Relief delays", "Cholera concerns"], col: 5, row: 6 },
  { id: "bomadi", name: "Bomadi", chairman: "Hon. Sheriff Oborevwori", status: "yellow", trend: "stable", reports: 124, responseRate: 58, lastGovActivity: "2 days ago", topIssues: ["Jetty repair", "Boat fare hike", "Generator fuel"], col: 4, row: 6 },
  { id: "burutu", name: "Burutu", chairman: "Hon. Julius Takeme", status: "yellow", trend: "worsening", reports: 156, responseRate: 49, lastGovActivity: "4 days ago", topIssues: ["Coastal erosion", "School boats", "Health emergencies"], col: 3, row: 6 },
  { id: "aniocha-north", name: "Aniocha North", chairman: "Hon. Chuks Oseme", status: "green", trend: "improving", reports: 88, responseRate: 86, lastGovActivity: "today", topIssues: ["Issele-Uku market upgrade", "Streetlights"], col: 5, row: 1 },
  { id: "aniocha-south", name: "Aniocha South", chairman: "Hon. Magdalene Anosike", status: "green", trend: "stable", reports: 95, responseRate: 82, lastGovActivity: "yesterday", topIssues: ["Ogwashi-Uku road", "Hospital generator"], col: 5, row: 2 },
  { id: "oshimili-north", name: "Oshimili North", chairman: "Hon. Jude Ezenwafor", status: "green", trend: "improving", reports: 71, responseRate: 89, lastGovActivity: "3 hours ago", topIssues: ["Akwukwu drainage", "School chairs"], col: 6, row: 1 },
  { id: "oshimili-south", name: "Oshimili South", chairman: "Hon. Frank Madafuchi", status: "yellow", trend: "stable", reports: 203, responseRate: 63, lastGovActivity: "yesterday", topIssues: ["Asaba traffic", "Refuse collection", "Bus park touts"], col: 6, row: 2 },
  { id: "ndokwa-east", name: "Ndokwa East", chairman: "Hon. Friday Omovie", status: "yellow", trend: "improving", reports: 118, responseRate: 60, lastGovActivity: "2 days ago", topIssues: ["Aboh ferry", "Pipeline soot", "Health centre"], col: 6, row: 4 },
  { id: "ndokwa-west", name: "Ndokwa West", chairman: "Hon. Charles Emetulu", status: "green", trend: "stable", reports: 99, responseRate: 77, lastGovActivity: "yesterday", topIssues: ["Kwale market", "School block"], col: 6, row: 3 },
  { id: "ukwuani", name: "Ukwuani", chairman: "Hon. Possible Ajede", status: "green", trend: "improving", reports: 82, responseRate: 85, lastGovActivity: "today", topIssues: ["Obiaruku road", "Borehole"], col: 5, row: 3 },
  { id: "ika-north-east", name: "Ika North-East", chairman: "Hon. Maxwell Ojeh", status: "yellow", trend: "stable", reports: 147, responseRate: 66, lastGovActivity: "yesterday", topIssues: ["Owa-Oyibu market", "Drainage", "Police outpost"], col: 7, row: 2 },
  { id: "ika-south", name: "Ika South", chairman: "Hon. Lawrence Ndubueze", status: "green", trend: "improving", reports: 107, responseRate: 80, lastGovActivity: "today", topIssues: ["Agbor flyover prep", "Hospital ambulance"], col: 7, row: 3 },
];

const FIRST_NAMES = ["Chinedu", "Adaeze", "Tobore", "Onome", "Ifeanyi", "Ese", "Oghenekaro", "Blessing", "Emeka", "Ngozi", "Tare", "Ufuoma", "Kelechi", "Amaka", "Sunday", "Patience", "Efe", "Stephanie", "Godwin", "Oghenetega"];
const LAST_NAMES = ["Okocha", "Ibori", "Diden", "Akpoborie", "Mukoro", "Eweka", "Tonukari", "Eboigbe", "Idundun", "Okowa", "Uduaghan", "Erijo", "Oghenekevwe", "Brisibe", "Ovuakporie"];

const REPORT_TEMPLATES: Record<ReportCategory, string[]> = {
  Infrastructure: [
    "Massive pothole blocking traffic on Effurun-Sapele road for three days now.",
    "Streetlights along Airport Road have been off for two weeks; commuters unsafe at night.",
    "Drainage along Market Road is completely blocked, causing flood after every rain.",
    "Public borehole at Ward 5 broken since last month; community now buys water.",
    "Pedestrian bridge railings missing — two children narrowly escaped falling yesterday.",
  ],
  Safety: [
    "Suspected cult clash near University gate, security presence needed immediately.",
    "Robbery on commercial buses along the bypass has happened three times this week.",
    "Reckless driving by tipper trucks on residential street — accident already reported.",
    "No police presence at the night market; traders fear attacks.",
  ],
  Health: [
    "Primary Health Centre out of malaria drugs and basic antibiotics for over a week.",
    "No doctor on duty at the General Hospital after 6pm — pregnant woman turned away.",
    "Open refuse dump near school is breeding mosquitoes; children falling sick.",
    "Suspected cholera cases in three households — water source needs urgent testing.",
  ],
  Corruption: [
    "LGA officials demanding bribes before issuing market stall permits.",
    "Contractor paid for school roof renovation but only patched two classrooms.",
    "Health workers asking patients to pay for drugs that should be free.",
    "Land grabbers using forged signatures; community elders being ignored.",
  ],
  Emergency: [
    "River overflowing into homes in Patani — families trapped on rooftops.",
    "Gas pipeline leakage near residential area; evacuation needed urgently.",
    "Three-storey building collapsed at Asaba — people feared trapped underneath.",
    "Fire spreading through market stalls; no fire service response yet.",
  ],
};

function rand<T>(arr: T[], seed: number): T { return arr[seed % arr.length]; }

export function generateReports(count: number) {
  const cats: ReportCategory[] = ["Infrastructure", "Safety", "Health", "Corruption", "Emergency"];
  const statuses: ReportStatus[] = ["New", "Under Review", "Resolved", "Escalated"];
  const out = [];
  for (let i = 0; i < count; i++) {
    const cat = rand(cats, i * 7 + 3);
    const lga = rand(LGAS, i * 11 + 5);
    const tmpl = REPORT_TEMPLATES[cat];
    const desc = tmpl[i % tmpl.length];
    const status = rand(statuses, i * 13 + 2);
    const mins = (i * 17) % (60 * 24 * 6); // up to 6 days
    out.push({
      id: `TR-${(48201 + i).toString()}`,
      category: cat,
      lga: lga.name,
      lgaId: lga.id,
      ward: `Ward ${(i % 12) + 1}`,
      description: desc,
      upvotes: 4 + ((i * 23) % 412),
      submittedMinutesAgo: mins,
      status,
      assignedTo: status === "New" ? "—" : `${rand(FIRST_NAMES, i * 5)} ${rand(LAST_NAMES, i * 9)}`,
      priority: ((i * 37) % 100) / 100,
      reporter: `${rand(FIRST_NAMES, i)} ${rand(LAST_NAMES, i + 3)}`,
    });
  }
  return out;
}

export const REPORTS = generateReports(60);

export function relativeTime(mins: number): string {
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  if (mins < 60 * 24) return `${Math.floor(mins / 60)}h ago`;
  return `${Math.floor(mins / 60 / 24)}d ago`;
}

export const KPI = {
  citizens: 1247830,
  weeklyReports: 4302,
  redZones: LGAS.filter(l => l.status === "red").length,
  redZoneTotal: LGAS.length,
  pending: 187,
};

export const WEEKLY_TREND = [
  { day: "Mon", Infrastructure: 142, Safety: 88, Health: 64, Corruption: 31, Emergency: 12 },
  { day: "Tue", Infrastructure: 168, Safety: 92, Health: 71, Corruption: 28, Emergency: 9 },
  { day: "Wed", Infrastructure: 154, Safety: 102, Health: 80, Corruption: 35, Emergency: 14 },
  { day: "Thu", Infrastructure: 189, Safety: 118, Health: 76, Corruption: 41, Emergency: 18 },
  { day: "Fri", Infrastructure: 212, Safety: 134, Health: 88, Corruption: 38, Emergency: 22 },
  { day: "Sat", Infrastructure: 198, Safety: 156, Health: 92, Corruption: 29, Emergency: 31 },
  { day: "Sun", Infrastructure: 176, Safety: 142, Health: 84, Corruption: 24, Emergency: 27 },
];

export const PROJECTS = [
  { id: "P-1041", name: "Effurun-Warri Road Rehabilitation", category: "Infrastructure", lga: "Uvwie", ward: "Ward 3", budget: 4.2e9, officialStatus: "On Track", citizenStatus: "Stalled", discrepancy: true },
  { id: "P-1042", name: "Warri South Primary Health Centre Upgrade", category: "Health", lga: "Warri South", ward: "Ward 7", budget: 380e6, officialStatus: "Completed", citizenStatus: "Partially Done", discrepancy: true },
  { id: "P-1043", name: "Sapele Market Modernization", category: "Economic", lga: "Sapele", ward: "Ward 2", budget: 1.1e9, officialStatus: "On Track", citizenStatus: "On Track", discrepancy: false },
  { id: "P-1044", name: "Asaba Solar Streetlight Phase II", category: "Infrastructure", lga: "Oshimili South", ward: "Ward 1", budget: 620e6, officialStatus: "On Track", citizenStatus: "On Track", discrepancy: false },
  { id: "P-1045", name: "Patani Flood Defense Berm", category: "Emergency", lga: "Patani", ward: "Ward 4", budget: 890e6, officialStatus: "On Track", citizenStatus: "Not Started", discrepancy: true },
  { id: "P-1046", name: "Abraka Teaching Hospital Wing", category: "Health", lga: "Ethiope East", ward: "Ward 5", budget: 2.4e9, officialStatus: "On Track", citizenStatus: "On Track", discrepancy: false },
  { id: "P-1047", name: "Oleh Bridge Reinforcement", category: "Infrastructure", lga: "Isoko South", ward: "Ward 6", budget: 510e6, officialStatus: "Completed", citizenStatus: "Completed", discrepancy: false },
  { id: "P-1048", name: "Agbor Flyover Site Preparation", category: "Infrastructure", lga: "Ika South", ward: "Ward 2", budget: 1.8e9, officialStatus: "On Track", citizenStatus: "On Track", discrepancy: false },
];

export const DEMOGRAPHICS = {
  byAge: [
    { bucket: "18–24", value: 312000 },
    { bucket: "25–34", value: 428000 },
    { bucket: "35–44", value: 271000 },
    { bucket: "45–54", value: 142000 },
    { bucket: "55+", value: 94830 },
  ],
  byGender: [
    { label: "Female", value: 612000 },
    { label: "Male", value: 627830 },
    { label: "Undisclosed", value: 8000 },
  ],
  topLgas: [...LGAS].sort((a, b) => b.reports - a.reports).slice(0, 8),
};
