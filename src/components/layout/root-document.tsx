import type { ReactNode } from 'react'
import { HeadContent, Scripts } from '@tanstack/react-router'
import { ThemeProvider } from '#/providers/theme-provider'
import { ToastProvider } from '#/components/ui/toast'
import { TooltipProvider } from '#/components/ui/tooltip'

const themeScript = `(function(){try{var key='luxora-admin-theme';var stored=localStorage.getItem(key);var dark=stored==='dark'||((!stored||stored==='system')&&window.matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.classList.toggle('dark',dark);document.documentElement.style.colorScheme=dark?'dark':'light';}catch(error){}})();`

export function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en-NG" suppressHydrationWarning>
      <head>
        <HeadContent />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="bg-background text-ink antialiased">
        <ThemeProvider>
          <ToastProvider>
            <TooltipProvider delayDuration={200}>{children}</TooltipProvider>
          </ToastProvider>
        </ThemeProvider>
        <Scripts />
      </body>
    </html>
  )
}
