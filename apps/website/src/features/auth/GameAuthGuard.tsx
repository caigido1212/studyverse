'use client';

import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Sparkles } from 'lucide-react';
import { GameHud } from '@/components/GameHud';
import { NewUserGuideModal } from '@/components/NewUserGuideModal';
import { AuraDrawer } from '@/features/ai-tutor/AuraDrawer';
import { useGameStore } from '@/stores/gameStore';

export function GameAuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { isAuthenticated, hasCharacter, restoreSessionFromCookie } = useGameStore();
  const [ready, setReady] = useState(false);

  const isOnboardingPage = pathname === '/onboarding' || pathname === '/onboarding/';

  useEffect(() => {
    const finishInit = () => {
      restoreSessionFromCookie();
      setReady(true);
    };

    if (useGameStore.persist.hasHydrated()) {
      finishInit();
      return;
    }

    const unsub = useGameStore.persist.onFinishHydration(() => {
      finishInit();
    });

    return () => {
      unsub();
    };
  }, [restoreSessionFromCookie]);

  useEffect(() => {
    if (!ready) return;

    if (!isAuthenticated) {
      router.replace('/login');
      return;
    }

    if (!hasCharacter && !isOnboardingPage) {
      router.replace('/onboarding');
    }
  }, [ready, isAuthenticated, hasCharacter, isOnboardingPage, router]);

  if (!ready || !isAuthenticated || (!hasCharacter && !isOnboardingPage)) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-3 text-slate-300">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-600/25 text-violet-300 ring-1 ring-violet-400/40">
          <Sparkles className="h-6 w-6 animate-pulse" />
        </div>
        <p className="text-sm font-medium">Đang tải dữ liệu học tập STUDYVERSE...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {!isOnboardingPage && <GameHud />}
      <main className="mx-auto max-w-6xl px-4 pb-16 pt-6">{children}</main>
      {!isOnboardingPage && <AuraDrawer />}
      {!isOnboardingPage && <NewUserGuideModal />}
    </div>
  );
}
