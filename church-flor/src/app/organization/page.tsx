import dynamic from 'next/dynamic';

// react-organizational-chart accesses `document` at module load time,
// so it must never run on the server.
const OrgChartContent = dynamic(() => import('./OrgChartContent'), { ssr: false });

export const metadata = {
  title: "Church Organization | Fulfilling Word Int'l Church",
  description: "Interactive organizational chart of Fulfilling Word Int'l Church leadership and ministries.",
};

export default function OrganizationPage() {
  return <OrgChartContent />;
}
