'use client'

import { ThemeProvider as NextThemesProvider } from "next-themes"
import { ClerkProvider } from '@clerk/nextjs'

export default function Provider({ children, ...props }) {
  return (
    <ClerkProvider>
      <NextThemesProvider {...props}>
        {children}
      </NextThemesProvider>
    </ClerkProvider>
  )
}