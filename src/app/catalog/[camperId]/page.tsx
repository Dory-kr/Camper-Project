import type { Metadata } from 'next';
import CamperDetails from '@/components/CamperDetails';

export const metadata: Metadata = {
  title: 'Camper details',
  description: 'Camper features, gallery, reviews and booking form.',
};

export default async function CamperPage({
  params,
}: {
  params: Promise<{ camperId: string }>;
}) {
  const { camperId } = await params;
  return <CamperDetails camperId={camperId} />;
}