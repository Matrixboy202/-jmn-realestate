import BottomNav from './BottomNav'

interface AppShellProps {
  children: React.ReactNode
  hideNav?: boolean
  className?: string
}

export default function AppShell({ children, hideNav = false, className }: AppShellProps) {
  return (
    <div className={`min-h-screen bg-jmn-background flex flex-col ${className ?? ''}`}>
      <main className={`flex-1 ${!hideNav ? 'pb-20' : ''}`}>
        {children}
      </main>
      {!hideNav && <BottomNav />}
    </div>
  )
}
