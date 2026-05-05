"use client"

import { createContext, useContext } from "react"

type IconColorMode = "original" | "palette"

const IconColorModeContext = createContext<IconColorMode>("original")

function useIconColorMode() {
  return useContext(IconColorModeContext)
}

export { IconColorModeContext, useIconColorMode, type IconColorMode }
