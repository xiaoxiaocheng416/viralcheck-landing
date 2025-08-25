import { notFound } from 'next/navigation';

export default function CatchAllPage() {
  // This route catches all unmatched paths and redirects to 404
  notFound();
}
