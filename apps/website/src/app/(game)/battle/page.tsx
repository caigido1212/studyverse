import { Suspense } from 'react';
import { BossBattleArena } from '@/features/combat/BossBattleArena';

export default function BattlePage() {
  return (
    <Suspense
      fallback={
        <div className="arcane-panel rounded-3xl p-8 text-center text-sm text-slate-300">
          Đang tải Phòng Đánh giá Kiến thức...
        </div>
      }
    >
      <BossBattleArena />
    </Suspense>
  );
}
