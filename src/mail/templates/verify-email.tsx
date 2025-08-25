import EmailButton from '@/mail/components/email-button';
import EmailLayout from '@/mail/components/email-layout';
import type { BaseEmailProps } from '@/mail/types';
import { Text } from '@react-email/components';

interface VerifyEmailProps extends BaseEmailProps {
  url: string;
  name: string;
}

export default function VerifyEmail({
  url,
  name,
  locale,
  messages,
}: VerifyEmailProps) {
  const t = createTranslator({
    locale,
    messages,
    namespace: 'Mail.verifyEmail',
  });

  return (
    <EmailLayout locale={locale} messages={messages}>
      <Text>Hello {name},</Text>
      <Text>Please click the button below to verify your email.</Text>
      <EmailButton href={url}>Confirm Email</EmailButton>
    </EmailLayout>
  );
}

VerifyEmail.PreviewProps = {
  url: 'https://mksaas.com',
  name: 'username',
};
