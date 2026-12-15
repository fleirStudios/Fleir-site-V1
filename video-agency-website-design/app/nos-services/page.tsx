import { SiteNav } from '@/components/site-nav'
import { SiteFooter } from '@/components/site-footer'
import { ServicesContent } from '@/components/services-content'
export const metadata = {title:'Nos services | Fleir',description:'Films, reportages, interviews et événements : de l’écriture à la livraison.'}
export default function Page(){return <><SiteNav/><main><ServicesContent/></main><SiteFooter/></>}
