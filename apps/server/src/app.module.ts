/**
 * Modular Monolith Root Registry (Phase 1 Blueprint Skeleton).
 * When NestJS dependencies are installed in Phase 2, each module below mounts into AppModule.
 */
export const SERVER_MODULES = [
  { name: 'auth', owner: 'Member 1', kind: 'Core Infrastructure' },
  { name: 'character', owner: 'Member 1', kind: 'Domain Module' },
  { name: 'reward', owner: 'Member 1', kind: 'Core Ledger' },
  { name: 'quest', owner: 'Member 1', kind: 'Domain Module' },
  { name: 'progression', owner: 'Member 1', kind: 'Domain Module' },
  { name: 'learning', owner: 'Member 2', kind: 'Domain Module' },
  { name: 'practice', owner: 'Member 2', kind: 'Domain Module' },
  { name: 'combat', owner: 'Member 2', kind: 'Domain Orchestrator' },
  { name: 'world-map', owner: 'Member 2', kind: 'Read Aggregator' },
  { name: 'ai-tutor', owner: 'Member 2', kind: 'Domain Module' },
] as const;
