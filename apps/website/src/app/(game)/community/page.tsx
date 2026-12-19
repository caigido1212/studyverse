import { Suspense } from 'react';
import { CommunityHubView } from '@/features/community/CommunityHubView';

export default function CommunityPage() {
  return (
    <Suspense
      fallback={
        <div className="arcane-panel rounded-3xl p-8 text-center text-sm text-slate-300">
          Đang tải Hội Quán Cộng đồng...
        </div>
      }
    >
      <CommunityHubView />
    </Suspense>
  );
}
