import { GameHud } from '@/components/GameHud';
import { AuraDrawer } from '@/features/ai-tutor/AuraDrawer';

export default function GameShellLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen">
      <GameHud />
      <main className="mx-auto max-w-6xl px-4 pb-16 pt-6">{children}</main>
      <AuraDrawer />
    </div>
  );
}
