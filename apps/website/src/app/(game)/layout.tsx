import { GameAuthGuard } from '@/features/auth/GameAuthGuard';

export default function GameShellLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <GameAuthGuard>{children}</GameAuthGuard>;
}
