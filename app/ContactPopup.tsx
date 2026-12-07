'use client';

import { FormEvent, ReactNode, useId, useState } from 'react';
import { createPortal } from 'react-dom';
import { services } from './company-data';
import { ui as uiEn } from './i18n/locales/en/ui';
import type { UiMessages } from './i18n/types';

type ContactPopupProps = {
  triggerLabel?: string;
  triggerClassName?: string;
  children?: ReactNode;
  /** The words of the form. English when a page does not pass its language. */
  labels?: UiMessages['contact'];
};

export default function ContactPopup({
  triggerLabel,
  triggerClassName = 'button primary',
  children,
  labels = uiEn.contact,
}: ContactPopupProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const formId = useId();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('');
    setError('');
    setIsSubmitting(true);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const service = String(formData.get('service') || '').trim();
    const message = String(formData.get('message') || '').trim();
    const website = String(formData.get('website') || '').trim();

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, service, message, website }),
      });
      const result = (await response.json().catch(() => null)) as {
        message?: string;
      } | null;

      if (!response.ok) {
        throw new Error(result?.message || labels.failed);
      }

      form.reset();
      setStatus(labels.sent);
    } catch (sendError) {
      setError(
        sendError instanceof Error
          ? sendError.message
          : labels.failedRetry,
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  const modal =
    isOpen && typeof document !== 'undefined'
      ? createPortal(
        <div
          className="contact-modal-backdrop"
          role="presentation"
          onMouseDown={() => setIsOpen(false)}
        >
          <section
            className="contact-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby={`${formId}-title`}
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="contact-modal-head">
              <div>
                <p className="eyebrow">{labels.eyebrow}</p>
                <h2 id={`${formId}-title`}>{labels.title}</h2>
              </div>
              <button
                className="modal-close"
                type="button"
                aria-label={labels.close}
                onClick={() => setIsOpen(false)}
              >
                <span aria-hidden="true">&times;</span>
              </button>
            </div>

            <div className="contact-modal-body">
              <form className="contact-form" onSubmit={handleSubmit}>
                <p className="contact-form-intro">{labels.intro}</p>

                <div className="contact-field-row">
                  <div className="field-group">
                    <label htmlFor={`${formId}-name`}>{labels.name}</label>
                    <input
                      id={`${formId}-name`}
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                    />
                  </div>

                  <div className="field-group">
                    <label htmlFor={`${formId}-email`}>{labels.email}</label>
                    <input
                      id={`${formId}-email`}
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                    />
                  </div>
                </div>

                <div className="field-group">
                  <label htmlFor={`${formId}-service`}>{labels.service}</label>
                  <select id={`${formId}-service`} name="service" defaultValue="">
                    <option value="">{labels.servicePlaceholder}</option>
                    {services.map((service, index) => (
                      <option key={service.title} value={service.title}>
                        {labels.serviceLabels[index] ?? service.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="field-group">
                  <label htmlFor={`${formId}-message`}>{labels.message}</label>
                  <textarea
                    id={`${formId}-message`}
                    name="message"
                    rows={6}
                    placeholder={labels.messagePlaceholder}
                    required
                  />
                </div>

                <div className="hidden-field" aria-hidden="true">
                  <label htmlFor={`${formId}-website`}>Website</label>
                  <input id={`${formId}-website`} name="website" type="text" tabIndex={-1} />
                </div>

                <div className="contact-form-actions">
                  <button className="button primary" type="submit" disabled={isSubmitting}>
                    {isSubmitting ? labels.sending : labels.send}
                  </button>
                </div>
                {status ? <p className="form-status">{status}</p> : null}
                {error ? <p className="form-error">{error}</p> : null}
              </form>

              <div className="contact-next-steps" aria-label={labels.nextStepsLabel}>
                {labels.steps.map((step, index) => (
                  <article key={index}>
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <p>{step}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        </div>,
        document.body,
      )
      : null;

  return (
    <>
      <button className={triggerClassName} type="button" onClick={() => setIsOpen(true)}>
        {children || triggerLabel || labels.defaultTrigger}
      </button>
      {modal}
    </>
  );
}
