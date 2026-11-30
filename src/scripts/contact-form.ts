/**
 * Contact form behaviour. This is the only client-side script on the site.
 *
 * - Validates required fields and the email address, with inline messages.
 * - If PUBLIC_FORM_ENDPOINT was set at build time, posts the fields as JSON
 *   (Formspree-style) and shows a success or error message.
 * - Otherwise opens the visitor's email app with the message filled in.
 * - A hidden honeypot field silently drops submissions from bots.
 */

interface FormConfig {
  endpoint: string;
  email: string;
  subject: string;
  labels: Record<'name' | 'email' | 'company' | 'message' | 'submit' | 'sending', string>;
  messages: Record<
    'required' | 'email' | 'summary' | 'success' | 'failure' | 'mailtoOpened',
    string
  >;
}

type Field = HTMLInputElement | HTMLTextAreaElement;
type StatusState = 'success' | 'error' | 'info';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function initContactForm(): void {
  const form = document.querySelector<HTMLFormElement>('#contact-form');
  const configNode = document.querySelector('#contact-form-config');
  if (!form || !configNode?.textContent) return;

  const config = JSON.parse(configNode.textContent) as FormConfig;
  const status = form.querySelector<HTMLElement>('[data-form-status]');
  const submit = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  const fields = Array.from(
    form.querySelectorAll<Field>('input:not([name="_gotcha"]), textarea'),
  );
  if (!status || !submit) return;

  // Validation is handled here so the messages are consistent across browsers.
  form.noValidate = true;

  const errorNode = (field: Field) => form.querySelector<HTMLElement>(`#${field.id}-error`);

  const validate = (field: Field): boolean => {
    const value = field.value.trim();
    let message = '';
    if (field.required && value === '') message = config.messages.required;
    else if (field.type === 'email' && value !== '' && !EMAIL_PATTERN.test(value))
      message = config.messages.email;

    const node = errorNode(field);
    if (message) {
      field.setAttribute('aria-invalid', 'true');
      if (node) {
        node.textContent = message;
        node.hidden = false;
        field.setAttribute('aria-describedby', node.id);
      }
    } else {
      field.removeAttribute('aria-invalid');
      field.removeAttribute('aria-describedby');
      if (node) {
        node.textContent = '';
        node.hidden = true;
      }
    }
    return message === '';
  };

  const showStatus = (state: StatusState, message: string, focus = true) => {
    status.dataset.state = state;
    status.setAttribute('role', state === 'error' ? 'alert' : 'status');
    status.textContent = message;
    status.hidden = false;
    if (focus) status.focus();
  };

  const clearStatus = () => {
    status.hidden = true;
    status.textContent = '';
    delete status.dataset.state;
  };

  // Once a field has been flagged, re-check it as the visitor corrects it.
  for (const field of fields) {
    field.addEventListener('input', () => {
      if (field.getAttribute('aria-invalid') === 'true') validate(field);
    });
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    clearStatus();

    const invalid = fields.filter((field) => !validate(field));
    if (invalid.length > 0) {
      showStatus('error', config.messages.summary, false);
      invalid[0]?.focus();
      return;
    }

    const data = new FormData(form);
    const value = (name: string) => String(data.get(name) ?? '').trim();

    // Honeypot filled in: act as if it worked and send nothing.
    if (value('_gotcha') !== '') {
      form.reset();
      showStatus('success', config.messages.success);
      return;
    }

    const payload = {
      name: value('name'),
      email: value('email'),
      company: value('company'),
      message: value('message'),
    };

    if (!config.endpoint) {
      const body = [
        `${config.labels.name}: ${payload.name}`,
        `${config.labels.email}: ${payload.email}`,
        `${config.labels.company}: ${payload.company || '-'}`,
        '',
        payload.message,
      ].join('\n');
      window.location.href = `mailto:${config.email}?subject=${encodeURIComponent(
        config.subject,
      )}&body=${encodeURIComponent(body)}`;
      showStatus('info', config.messages.mailtoOpened);
      return;
    }

    submit.disabled = true;
    submit.textContent = config.labels.sending;
    try {
      const response = await fetch(config.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...payload, _subject: config.subject }),
      });
      if (!response.ok) throw new Error(`Form endpoint responded with ${response.status}`);
      form.reset();
      showStatus('success', config.messages.success);
    } catch {
      showStatus('error', config.messages.failure);
    } finally {
      submit.disabled = false;
      submit.textContent = config.labels.submit;
    }
  });
}
