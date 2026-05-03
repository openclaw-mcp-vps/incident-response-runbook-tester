import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Incident Response Runbook Tester',
  description: 'Test your incident response playbooks before disasters strike. Simulate incidents and walk teams through response procedures to identify gaps and outdated steps.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="29a5c3f9-fda1-40d4-afb1-7a9095624b68"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
