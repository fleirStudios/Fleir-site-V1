import { ContactDialogProvider } from '@/components/contact-dialog'
import { MorphSection } from '@/components/morph-section'
import { Contact } from '@/components/contact'
import { SiteNav } from '@/components/site-nav'
import { WorkGallery } from '@/components/work-gallery'
import { SiteFooter } from '@/components/site-footer'
export default function Page(){return <ContactDialogProvider><SiteNav/><main><MorphSection><Contact/></MorphSection><WorkGallery/></main><SiteFooter/></ContactDialogProvider>}
