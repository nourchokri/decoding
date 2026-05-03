export type DecodeMode = "normal" | "speculative";

export type TokenStatus = "pending" | "accepted" | "rejected";

export interface TokenRecord {
  id: number;
  /** Word the draft model proposed (or the target word in normal mode). */
  text: string;
  /** Verification status from the target model. */
  status: TokenStatus;
  /**
   * The correction emitted by the target model when the draft was rejected.
   * Always present once a rejected token has been "corrected".
   */
  correctedText?: string;
  /** Sequential batch index used to visually group speculative proposals. */
  batchIndex: number;
}
