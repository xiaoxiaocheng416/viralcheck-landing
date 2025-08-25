import EmailLayout from '@/mail/components/email-layout';
import type { BaseEmailProps } from '@/mail/types';
import { Heading, Text } from '@react-email/components';

interface SubscribeNewsletterProps extends BaseEmailProps {}

export default function SubscribeNewsletter({
  locale,
  messages,
}: SubscribeNewsletterProps) {
  const t = createTranslator({
    locale,
    messages,
    namespace: 'Mail.subscribeNewsletter',
  });

  return (
    <EmailLayout locale={locale} messages={messages}>
      <Heading className="text-xl">Verify your email address</Heading>
      <Text>Please click the button below to verify your email.</Text>
    </EmailLayout>
  );
}

SubscribeNewsletter.PreviewProps = {};
