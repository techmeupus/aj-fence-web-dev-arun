import { Metadata } from 'next';
import VinylFencingContent from './VinylFencingContent';

export const metadata: Metadata = {
    title: "Vinyl Fence Installation in Lakeland, FL | AJ Fence",
    description: "Maintenance-free vinyl privacy fences installed in Lakeland & Polk County. Wind-rated, HOA-friendly styles. See 2026 prices & book a free quote.",
    alternates: {
        canonical: "https://ajfencemfg.com/fencing-services/vinyl/",
    },
};

export default function VinylFencingPage() {
    return <VinylFencingContent />;
}
