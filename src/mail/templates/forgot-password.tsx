import EmailButton from '@/mail/components/email-button';
import EmailLayout from '@/mail/components/email-layout';
import type { BaseEmailProps } from '@/mail/types';
import { Text } from '@react-email/components';

interface ForgotPasswordProps extends BaseEmailProps {
  url: string;
  name: string;
}

export default function ForgotPassword({
  url,
  name,
  locale,
  messages,
}: ForgotPasswordProps) {
  const t = createTranslator({
    locale,
    messages,
    namespace: 'Mail.forgotPassword',
  });

  return (
    <EmailLayout locale={locale} messages={messages}>
      <Text>Hello {name},</Text>
      <Text>Please click the button below to verify your email.</Text>
      <EmailButton href={url}>{t('resetPassword')}</EmailButton>
    </EmailLayout>
  );
}

ForgotPassword.PreviewProps = {
  url: 'https://mksaas.com',
  name: 'username',
};
