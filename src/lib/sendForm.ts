/**
 * Form delivery via Web3Forms (decisions doc §10): submissions go straight to
 * inkovacommunication@gmail.com. The access key is public by design (it can
 * only send to the inbox it was created for); it can be overridden at build
 * time with VITE_WEB3FORMS_KEY.
 */
export const WEB3FORMS_KEY: string = import.meta.env.VITE_WEB3FORMS_KEY || '90d15dfc-e1c2-4a6a-871f-709b74e06bb0';

export type SendResult = 'ok' | 'error';

export async function sendForm(subject: string, fields: Record<string, string>, replyTo?: string): Promise<SendResult> {
  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: WEB3FORMS_KEY,
        subject,
        from_name: 'Site INKOVA',
        ...(replyTo ? { replyto: replyTo } : {}),
        page: typeof window !== 'undefined' ? window.location.href : '',
        ...fields,
      }),
    });
    const data = await res.json().catch(() => ({}));
    return res.ok && data.success !== false ? 'ok' : 'error';
  } catch {
    return 'error';
  }
}
