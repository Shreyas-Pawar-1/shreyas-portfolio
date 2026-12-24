import deepSea640 from '../../assets/deepsea-640.webp'
import deepSea960 from '../../assets/deepsea-960.webp'
import deepSea1280 from '../../assets/deepsea-1280.webp'
import deepSea1857 from '../../assets/deepsea-1857.webp'
import valet640 from '../../assets/valet-away-640.webp'
import valet960 from '../../assets/valet-away-960.webp'
import valet1280 from '../../assets/valet-away-1280.webp'
import valet1857 from '../../assets/valet-away-1857.webp'
import fnLeisure640 from '../../assets/fn-leisure-640.webp'
import fnLeisure960 from '../../assets/fn-leisure-960.webp'
import fnLeisure1280 from '../../assets/fn-leisure-1280.webp'
import fnLeisure1857 from '../../assets/fn-leisure-1857.webp'

/** Each project's screenshot at four widths. The browser takes the smallest that stays sharp. */
export const deepSeaShot = shot(deepSea640, deepSea960, deepSea1280, deepSea1857)
export const valetShot = shot(valet640, valet960, valet1280, valet1857)
export const fnLeisureShot = shot(fnLeisure640, fnLeisure960, fnLeisure1280, fnLeisure1857)

export function shot(small: string, medium: string, large: string, full: string) {
  return { src: full, srcSet: `${small} 640w, ${medium} 960w, ${large} 1280w, ${full} 1857w` }
}
