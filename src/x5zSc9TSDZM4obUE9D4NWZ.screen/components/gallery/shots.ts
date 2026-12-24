import curtis640 from '../../assets/curtis-campers-640.webp'
import curtis960 from '../../assets/curtis-campers-960.webp'
import curtis1280 from '../../assets/curtis-campers-1280.webp'
import curtis1857 from '../../assets/curtis-campers-1857.webp'
import momrize640 from '../../assets/momrize-640.webp'
import momrize960 from '../../assets/momrize-960.webp'
import momrize1280 from '../../assets/momrize-1280.webp'
import momrize1857 from '../../assets/momrize-1857.webp'
import enterpryze640 from '../../assets/enterpryze-640.webp'
import enterpryze960 from '../../assets/enterpryze-960.webp'
import enterpryze1280 from '../../assets/enterpryze-1280.webp'
import enterpryze1856 from '../../assets/enterpryze-1856.webp'
import workbook480 from '../../assets/childrens-workbook-480.webp'
import workbook960 from '../../assets/childrens-workbook-960.webp'
import page1at480 from '../../assets/childrens-workbook-page-1-480.webp'
import page1at960 from '../../assets/childrens-workbook-page-1-960.webp'
import page2at480 from '../../assets/childrens-workbook-page-2-480.webp'
import page2at960 from '../../assets/childrens-workbook-page-2-960.webp'
import page3at480 from '../../assets/childrens-workbook-page-3-480.webp'
import page3at960 from '../../assets/childrens-workbook-page-3-960.webp'
import page4at480 from '../../assets/childrens-workbook-page-4-480.webp'
import page4at960 from '../../assets/childrens-workbook-page-4-960.webp'
import { shot } from '../worlds/shots'

export const curtisShot = shot(curtis640, curtis960, curtis1280, curtis1857)
export const momrizeShot = shot(momrize640, momrize960, momrize1280, momrize1857)
export const enterpryzeShot = shot(enterpryze640, enterpryze960, enterpryze1280, enterpryze1856)
export const workbookCover = page(workbook480, workbook960)
/** Inside pages, in the book's own order. */
export const workbookPages = [
  page(page1at480, page1at960),
  page(page2at480, page2at960),
  page(page3at480, page3at960),
  page(page4at480, page4at960),
]

function page(small: string, large: string) {
  return { src: large, srcSet: `${small} 480w, ${large} 960w` }
}
