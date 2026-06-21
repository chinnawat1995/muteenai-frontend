export enum PlaceStatus {
  Open = "open",
  Closing = "closing",
  Closed = "closed",
}

export enum ReaderStatus {
  Online = "online",
  Offline = "offline",
}

export enum CallStatus {
  Idle = "idle",
  Connecting = "connecting",
  Live = "live",
  Ended = "ended",
}

export enum PlaceCategory {
  All = "all",
  Love = "love",
  Money = "money",
}

export enum Gender {
  Female = "female",
  Male = "male",
  Other = "other",
}

/** What the user is seeking — drives reader recommendations + the home feed. */
export enum Interest {
  Love = "love",
  Career = "career",
  Money = "money",
  Health = "health",
  Luck = "luck",
}

export enum TransactionType {
  Spend = "spend",
  TopUp = "topup",
  Bonus = "bonus",
}

export enum PaymentMethod {
  PromptPay = "promptpay",
  Card = "card",
  TrueMoney = "truemoney",
}
