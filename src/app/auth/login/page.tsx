import { LoginForm } from '@/components/auth/login-form';
import { constructMetadata } from '@/lib/metadata';
import { Routes } from '@/routes';
import type { Metadata } from 'next';
import Link from 'next/link';

export function generateMetadata(): Metadata {
  return constructMetadata({
    title: 'Login | Viralcheck',
    description: 'Sign in to your Viralcheck account',
    canonicalUrl: '/auth/login',
  });
}

export default function LoginPage() {
  return (
    <div className="flex flex-col gap-4">
      <LoginForm />
      <div className="text-balance text-center text-xs text-muted-foreground">
        By clicking continue, you agree to our{' '}
        <Link
          href={Routes.TermsOfService}
          className="underline underline-offset-4 hover:text-primary"
        >
          Terms of Service
        </Link>{' '}
        and{' '}
        <Link
          href={Routes.PrivacyPolicy}
          className="underline underline-offset-4 hover:text-primary"
        >
          Privacy Policy
        </Link>
      </div>
    </div>
  );
}
