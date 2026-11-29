import Lenis from "lenis"

let instance: Lenis | null = null
export const setLenis = (l: Lenis | null) => {
  instance = l
}
export const getLenis = () => instance
export const lockScroll = () => instance?.stop()
export const unlockScroll = () => instance?.start()
