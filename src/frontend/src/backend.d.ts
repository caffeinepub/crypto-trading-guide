import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface GuideStep {
    id: bigint;
    title: string;
    phaseOrder: bigint;
    description: string;
    keyPoints: Array<string>;
    stepOrder: bigint;
    youtubeVideoId: string;
    phase: string;
}
export interface backendInterface {
    getAllSteps(): Promise<Array<GuideStep>>;
    getStepById(id: bigint): Promise<GuideStep>;
    getUserProgress(): Promise<Array<bigint>>;
    markStepComplete(stepId: bigint): Promise<void>;
    markStepIncomplete(stepId: bigint): Promise<void>;
}
