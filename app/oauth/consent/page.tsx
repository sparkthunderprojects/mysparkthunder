import type { Metadata } from 'next';
import AuthShell from '@/components/auth-shell';
import ConsentView from '@/components/oauth-consent';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Approve sign-in',
  description: 'Approve a Sparkthunder site to sign you in with your MySparkthunder account.',
  path: '/oauth/consent',
  noindex: true,
});

export default async function ConsentPage({ searchParams }: { searchParams?: Promise<{ authorization_id?: string }> }) {
  const query = await searchParams;
  return (
    <AuthShell
      title="Approve sign-in"
      popupHideHeading
      intro="A Sparkthunder site is asking to sign you in with your MySparkthunder account."
    >
      <ConsentView authorizationId={query?.authorization_id ?? ''} />
    </AuthShell>
  );
}
