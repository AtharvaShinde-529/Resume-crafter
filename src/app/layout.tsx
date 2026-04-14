import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'ResumeCraft',
  description: 'Build your professional resume in minutes',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}