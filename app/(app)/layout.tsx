import { Header } from "@/components/app/layout/Header";
import { SanityLive } from "@/sanity/lib/live";
import { ClerkProvider } from "@clerk/nextjs";


function AppLayout({ children }: { children: React.ReactNode }) {
    
    return <ClerkProvider>
        <Header/>
        {children}
        <SanityLive/>
    </ClerkProvider>
}

export default AppLayout;