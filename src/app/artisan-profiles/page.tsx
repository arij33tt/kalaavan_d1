import type { Metadata } from 'next';
import ArtisanProfilesInteractive from './components/ArtisanProfilesInteractive';

export const metadata: Metadata = {
    title: 'Artisan Profiles - Kalaa Van',
    description: 'Discover the stories of master craftsmen preserving traditional Indian arts. Meet Rajesh Kumar, a blue pottery artisan from Jaipur with 35 years of experience, and explore his handcrafted collection of authentic cultural pieces.',
};

export default function ArtisanProfilesPage() {
    return <ArtisanProfilesInteractive />;
}