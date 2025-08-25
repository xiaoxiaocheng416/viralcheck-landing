import { websiteConfig } from '@/config/website';
import { render } from '@react-email/render';
import { ResendProvider } from './provider/resend';
import {
  type EmailTemplate,
  EmailTemplates,
  type MailProvider,
  type SendRawEmailParams,
  type SendTemplateParams,
} from './types';

/**
 * Global mail provider instance
 */
let mailProvider: MailProvider | null = null;

/**
 * Get the mail provider
 * @returns current mail provider instance
 * @throws Error if provider is not initialized
 */
export const getMailProvider = (): MailProvider => {
  if (!mailProvider) {
    return initializeMailProvider();
  }
  return mailProvider;
};

/**
 * Initialize the mail provider
 * @returns initialized mail provider
 */
export const initializeMailProvider = (): MailProvider => {
  if (!mailProvider) {
    if (websiteConfig.mail.provider === 'resend') {
      mailProvider = new ResendProvider();
    } else {
      throw new Error(
        `Unsupported mail provider: ${websiteConfig.mail.provider}`
      );
    }
  }
  return mailProvider;
};

/**
 * Send email using the configured mail provider
 *
 * @param params Email parameters
 * @returns Success status
 */
export async function sendEmail(
  params: SendTemplateParams | SendRawEmailParams
) {
  const provider = getMailProvider();

  if ('template' in params) {
    // This is a template email
    const result = await provider.sendTemplate(params);
    return result.success;
  }
  // This is a raw email
  const result = await provider.sendRawEmail(params);
  return result.success;
}

/**
 * Get rendered email for given template, context, and locale
 */
export async function getTemplate<T extends EmailTemplate>({
  template,
  context,
}: {
  template: T;
  context: Record<string, any>;
}) {
  const mainTemplate = EmailTemplates[template];

  const email = mainTemplate({
    ...(context as any),
  });

  // Use default subjects for email templates
  const subjects = {
    verifyEmail: 'Verify your email address',
    forgotPassword: 'Reset your password',
    subscribeNewsletter: 'Welcome to our newsletter',
    contactMessage: 'New contact message',
  };

  const subject = subjects[template as keyof typeof subjects] || '';

  const html = await render(email);
  const text = await render(email, { plainText: true });

  return { html, text, subject };
}
