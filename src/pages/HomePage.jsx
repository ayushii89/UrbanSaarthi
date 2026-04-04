import PageTransition from '../components/PageTransition';
import HeroSection from '../components/HeroSection';
import BroadcastSlider from '../components/BroadcastSlider';
import StatsStrip from '../components/StatsStrip';
import GovServicesHub from '../components/GovServicesHub';
import PlatformFeatures from '../components/PlatformFeatures';
import NewsUpdates from '../components/NewsUpdates';
import GovernmentLinks from '../components/GovernmentLinks';
import FeaturesSlideshow from '../components/FeaturesSlideshow';
import KineticBackground from '../components/KineticBackground';
import CitizenEngagement from '../components/CitizenEngagement';

export default function HomePage() {
    return (
        <PageTransition>
            <div style={{ position: 'relative' }}>
                <KineticBackground />
                <div style={{ position: 'relative', zIndex: 1 }}>
                    <HeroSection />
                    <BroadcastSlider />
                    <GovServicesHub />
                    <CitizenEngagement />
                    <PlatformFeatures />
                    <FeaturesSlideshow />
                    <NewsUpdates />
                    <GovernmentLinks />
                </div>
            </div>
        </PageTransition>
    );
}
