import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingWidgets from '@/components/FloatingWidgets';

export default function PublicShell({ settings, children }) {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAFAFA]">
      <Navbar
        agencyName={settings?.agencyName || 'Charmative Digital'}
        tagline={
          settings?.tagline || 'Charming and Creative Marketing Solutions'
        }
      />
      <main className="flex-1">{children}</main>
      <Footer settings={settings} />
      <FloatingWidgets settings={settings} />
    </div>
  );
}
