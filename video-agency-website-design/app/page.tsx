import { ContactDialogProvider } from "@/components/contact-dialog";
import { MorphSection } from "@/components/morph-section";
import { Contact } from "@/components/contact";
import { SiteNav } from "@/components/site-nav";
export default function Page() {
  return (
    <ContactDialogProvider>
      <SiteNav />
      <main>
        <MorphSection>
          <Contact />
        </MorphSection>
      </main>
    </ContactDialogProvider>
  );
}
