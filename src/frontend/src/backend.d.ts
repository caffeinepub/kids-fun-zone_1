import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ScoreEntry {
    score: bigint;
    sessionId: string;
}
export interface backendInterface {
    getAlphabetGameScore(sessionId: string): Promise<bigint>;
    getAlphabetGameTopScores(limit: bigint): Promise<Array<ScoreEntry>>;
    getColorsGameScore(sessionId: string): Promise<bigint>;
    getColorsGameTopScores(limit: bigint): Promise<Array<ScoreEntry>>;
    getNumberGameTopScores(limit: bigint): Promise<Array<ScoreEntry>>;
    getNumbersGameScore(sessionId: string): Promise<bigint>;
    submitAlphabetScore(sessionId: string, score: bigint): Promise<bigint>;
    submitColorsScore(sessionId: string, score: bigint): Promise<bigint>;
    submitNumbersScore(sessionId: string, score: bigint): Promise<bigint>;
}
