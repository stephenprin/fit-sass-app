import { Header } from "@/components/app/layout/Header";
import { OnboardingGuard } from "@/components/app/onboarding/OnboardingGuard";
import { SanityLive } from "@/sanity/lib/live";
import { ClerkProvider } from "@clerk/nextjs";


function AppLayout({ children }: { children: React.ReactNode }) {
    
    return <ClerkProvider>
        <OnboardingGuard>
        <Header/>
        {children}
        </OnboardingGuard>
       
        <SanityLive/>
    </ClerkProvider>
}

export default AppLayout;