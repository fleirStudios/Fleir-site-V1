import { SiteNav } from '@/components/site-nav'
import { SiteFooter } from '@/components/site-footer'
import { StudioContent } from '@/components/studio-content'
export const metadata = {title:'Le studio | Fleir',description:'Découvrez le studio Fleir et son approche journalistique de la production audiovisuelle.'}
export default function Page(){return <><SiteNav/><main><StudioContent/></main><SiteFooter/></>}
