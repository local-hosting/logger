import type { PBLogger } from "@local-hosting/logger";

export type NodeDemoHandle = {
  log: PBLogger;
  close: () => Promise<void>;
};

export type StartNodeDemo = (port: number) => Promise<NodeDemoHandle>;
