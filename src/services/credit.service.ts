import type { CreditPackage, CreditTransaction, TopUpRequest, Wallet } from "@/@types";
import { TransactionType } from "@/enums";

/**
 * Stubbed credit wallet. Balance + transactions live in module memory so a
 * top-up during the session is reflected immediately; a real build would back
 * this with a server-side ledger.
 */
const PACKAGES: CreditPackage[] = [
  { id: "p100", credits: 100, priceTHB: 100, bonusPct: 0, popular: false },
  { id: "p300", credits: 300, priceTHB: 290, bonusPct: 0.03, popular: false },
  { id: "p500", credits: 500, priceTHB: 480, bonusPct: 0.05, popular: false },
  { id: "p1000", credits: 1000, priceTHB: 920, bonusPct: 0.08, popular: true },
  { id: "p2000", credits: 2000, priceTHB: 1800, bonusPct: 0.1, popular: false },
  { id: "p5000", credits: 5000, priceTHB: 4250, bonusPct: 0.15, popular: false },
];

let balance = 1250;
let transactions: CreditTransaction[] = [
  {
    id: "t1",
    type: TransactionType.Spend,
    title: "ดูดวง · อาจารย์ส้ม",
    datetime: "21 มิ.ย. · 14:20",
    amount: -199,
  },
  {
    id: "t2",
    type: TransactionType.TopUp,
    title: "เติมเครดิต · พร้อมเพย์",
    datetime: "19 มิ.ย. · 09:05",
    amount: 1000,
  },
  {
    id: "t3",
    type: TransactionType.Bonus,
    title: "โบนัสเติมเงิน +8%",
    datetime: "19 มิ.ย. · 09:05",
    amount: 80,
  },
  {
    id: "t4",
    type: TransactionType.Spend,
    title: "ดูดวง · แม่หมอแป้ง",
    datetime: "15 มิ.ย. · 20:40",
    amount: -159,
  },
];

const wait = (ms = 350) => new Promise((resolve) => setTimeout(resolve, ms));

/** Bonus credits granted for a package: base × bonusPct, rounded. */
export function bonusCredits(pkg: CreditPackage): number {
  return Math.round(pkg.credits * pkg.bonusPct);
}

export function totalCredits(pkg: CreditPackage): number {
  return pkg.credits + bonusCredits(pkg);
}

export function fetchPackages(): CreditPackage[] {
  return PACKAGES;
}

export async function fetchWallet(): Promise<Wallet> {
  await wait(200);
  return { balance, transactions: [...transactions] };
}

function nowLabel(): string {
  const months = [
    "ม.ค.",
    "ก.พ.",
    "มี.ค.",
    "เม.ย.",
    "พ.ค.",
    "มิ.ย.",
    "ก.ค.",
    "ส.ค.",
    "ก.ย.",
    "ต.ค.",
    "พ.ย.",
    "ธ.ค.",
  ];
  const d = new Date();
  const time = `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
  return `${d.getDate()} ${months[d.getMonth()]} · ${time}`;
}

/** Mock purchase: credits the balance + bonus, prepends activity rows. */
export async function topUp({ pkg }: TopUpRequest): Promise<Wallet> {
  await wait(700); // simulate the payment round-trip
  const bonus = bonusCredits(pkg);
  const stamp = nowLabel();
  const added: CreditTransaction[] = [
    {
      id: `topup-${Date.now()}`,
      type: TransactionType.TopUp,
      title: "เติมเครดิต · พร้อมเพย์",
      datetime: stamp,
      amount: pkg.credits,
    },
  ];
  if (bonus > 0) {
    added.unshift({
      id: `bonus-${Date.now()}`,
      type: TransactionType.Bonus,
      title: `โบนัสเติมเงิน +${Math.round(pkg.bonusPct * 100)}%`,
      datetime: stamp,
      amount: bonus,
    });
  }
  balance += pkg.credits + bonus;
  transactions = [...added, ...transactions];
  return { balance, transactions: [...transactions] };
}
