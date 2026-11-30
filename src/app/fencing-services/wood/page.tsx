import { Metadata } from 'next';
import WoodFencingContent from './WoodFencingContent';

export const metadata: Metadata = {
    title: "Wood Fence Installation in Lakeland, FL | AJ Fence",
    description: "Pressure-treated wood privacy fences built to handle Florida weather. Serving Lakeland, Winter Haven & Tampa since 2004. Free estimate.",
    alternates: {
        canonical: "https://ajfencemfg.com/fencing-services/wood/",
    },
};

export default function WoodFencingPage() {
    return <WoodFencingContent />;
}
