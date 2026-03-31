import PageTransition from '../components/PageTransition';
import HeroSection from '../components/HeroSection';
import BroadcastSlider from '../components/BroadcastSlider';
import StatsStrip from '../components/StatsStrip';
import FeaturesSlideshow from '../components/FeaturesSlideshow';
import PlatformCapabilities from '../components/PlatformCapabilities';
import TrustBadges from '../components/TrustBadges';
import LatestUpdates from '../components/LatestUpdates';
import CTASection from '../components/CTASection';
import Footer from '../components/Footer';
import KineticBackground from '../components/KineticBackground';

export default function HomePage() {
    return (
        <PageTransition>
            <div style={{ position: 'relative' }}>
                <KineticBackground />
                <div style={{ position: 'relative', zIndex: 1 }}>
                    <HeroSection />
                    <BroadcastSlider />
                    <StatsStrip />
                    <FeaturesSlideshow />
                    <PlatformCapabilities />
                    <TrustBadges />
                    <LatestUpdates />
                    <Footer />
                </div>
            </div>
        </PageTransition>
    );
}

