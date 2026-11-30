import { Metadata } from 'next';
import AluminumFencingContent from './AluminumFencingContent';

export const metadata: Metadata = {
    title: "Aluminum Fence Installers in Lakeland, FL | AJ Fence",
    description: "Rust-proof aluminum & pool fences installed across Polk & Hillsborough. Pool-code compliant, lifetime finish. Free estimates from AJ Fence.",
    alternates: {
        canonical: "https://ajfencemfg.com/fencing-services/aluminum/",
    },
};

export default function AluminumFencingPage() {
    return <AluminumFencingContent />;
}
