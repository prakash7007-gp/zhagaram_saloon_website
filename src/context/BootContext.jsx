import { createContext, useContext } from 'react'

/**
 * True once the preloader has finished, so the hero and logo can
 * choreograph their first reveal after the curtain lifts.
 */
export const BootContext = createContext(false)

export const useBooted = () => useContext(BootContext)
