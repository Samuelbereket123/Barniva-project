import { ClerkProvider } from '@clerk/nextjs'
import { dark } from '@clerk/themes'
 
export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <ClerkProvider appearance={{
      baseTheme: dark,
      elements: {
        formButtonPrimary: 'bg-green-600 hover:bg-green-700',
        footerActionLink: 'text-green-600 hover:text-green-700',
      },
    }}>
      <html lang="en">
        <body>{children}</body>
      </html>
    </ClerkProvider>
  )
}
