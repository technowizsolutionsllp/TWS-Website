'use client';

import {
  ChangeEvent,
  ClipboardEvent,
  FormEvent,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react';
import {
  BLOCKED_EXTENSIONS,
  MAX_FILE_BYTES,
  MAX_FILES,
  MAX_MESSAGE,
  MAX_SCREENSHOTS,
  MAX_TOTAL_BYTES,
  OTHER_PRODUCT,
  fileExtension,
  formatBytes,
  isLogExport,
  logFileExample,
} from './limits';
import Rich from '../i18n/Rich';
import { fmt } from '../i18n/config';
import { ui as uiEn } from '../i18n/locales/en/ui';
import type { UiMessages } from '../i18n/types';
// The Settings and Export logs words differ between the apps in some languages
// (Spanish Ajustes or Configuración, Italian log or registri). Name the selected
// product's own words; with no product chosen, show both where they differ.
function appTerms(terms: UiMessages['support']['appTerms'], product: string) {
  if (product === 'PinchPDF' || product === 'NoDupe') return terms[product];
  const [a, b] = [terms.PinchPDF, terms.NoDupe];
  const either = (x: string, y: string) => (x === y ? x : `${x} / ${y}`);
  return { settings: either(a.settings, b.settings), exportLogs: either(a.exportLogs, b.exportLogs) };
}


type Shot = { id: string; file: File; url: string };

const SCREENSHOT_TYPES = ['image/png', 'image/jpeg', 'image/gif', 'image/webp'];

let counter = 0;
const nextId = () => `f${Date.now()}-${counter++}`;

type SupportFormProps = {
  products: string[];
  /** The words of the form. English when a page does not pass its language. */
  labels?: UiMessages['support'];
};

export default function SupportForm({ products, labels = uiEn.support }: SupportFormProps) {
  const formId = useId();
  const [shots, setShots] = useState<Shot[]>([]);
  const [files, setFiles] = useState<{ id: string; file: File }[]>([]);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [attachError, setAttachError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [logStatus, setLogStatus] = useState('');
  const [product, setProduct] = useState('');
  const [showLogHelp, setShowLogHelp] = useState(false);
  const logInputRef = useRef<HTMLInputElement>(null);
  const shotsRef = useRef<Shot[]>([]);

  useEffect(() => {
    shotsRef.current = shots;
  }, [shots]);

  // Release object URLs when the form unmounts.
  useEffect(() => {
    return () => shotsRef.current.forEach((shot) => URL.revokeObjectURL(shot.url));
  }, []);

  const totalBytes =
    shots.reduce((sum, shot) => sum + shot.file.size, 0) +
    files.reduce((sum, item) => sum + item.file.size, 0);

  function addScreenshots(incoming: File[]) {
    setAttachError('');
    const accepted: Shot[] = [];
    let running = totalBytes;
    let problem = '';

    for (const file of incoming) {
      if (!SCREENSHOT_TYPES.includes(file.type)) {
        problem = fmt(labels.errNotScreenshot, { name: file.name });
      } else if (file.size > MAX_FILE_BYTES) {
        problem = fmt(labels.errTooLarge, { name: file.name, max: formatBytes(MAX_FILE_BYTES) });
      } else if (shots.length + accepted.length >= MAX_SCREENSHOTS) {
        problem = fmt(labels.errMaxScreenshots, { max: MAX_SCREENSHOTS });
      } else if (running + file.size > MAX_TOTAL_BYTES) {
        problem = fmt(labels.errTotal, { max: formatBytes(MAX_TOTAL_BYTES) });
      } else {
        running += file.size;
        accepted.push({ id: nextId(), file, url: URL.createObjectURL(file) });
      }
    }

    if (accepted.length) setShots((current) => [...current, ...accepted]);
    if (problem) setAttachError(problem);
  }

  function addFiles(incoming: File[]) {
    setAttachError('');
    const accepted: { id: string; file: File }[] = [];
    let running = totalBytes;
    let problem = '';

    for (const file of incoming) {
      if (BLOCKED_EXTENSIONS.has(fileExtension(file.name))) {
        problem = fmt(labels.errBlocked, { name: file.name });
      } else if (file.size > MAX_FILE_BYTES) {
        problem = fmt(labels.errTooLarge, { name: file.name, max: formatBytes(MAX_FILE_BYTES) });
      } else if (files.length + accepted.length >= MAX_FILES) {
        problem = fmt(labels.errMaxFiles, { max: MAX_FILES });
      } else if (running + file.size > MAX_TOTAL_BYTES) {
        problem = fmt(labels.errTotal, { max: formatBytes(MAX_TOTAL_BYTES) });
      } else {
        running += file.size;
        accepted.push({ id: nextId(), file });
      }
    }

    if (accepted.length) setFiles((current) => [...current, ...accepted]);
    if (problem) setAttachError(problem);
    return accepted.length;
  }

  function handleShotInput(event: ChangeEvent<HTMLInputElement>) {
    addScreenshots(Array.from(event.target.files || []));
    event.target.value = '';
  }

  function handleFileInput(event: ChangeEvent<HTMLInputElement>) {
    addFiles(Array.from(event.target.files || []));
    event.target.value = '';
  }

  function handlePaste(event: ClipboardEvent<HTMLTextAreaElement>) {
    const pasted = Array.from(event.clipboardData.files).filter((file) =>
      file.type.startsWith('image/'),
    );

    if (pasted.length) {
      event.preventDefault();
      addScreenshots(pasted);
    }
  }

  // The Technowiz apps export a log bundle to the Desktop as
  // <ProductName>_<date-time>_log.zip. Browsers cannot read the disk silently, so
  // we open a file picker that starts on the Desktop and the user picks that zip.
  function handleLogFile(file: File | undefined) {
    if (!file) return;
    setLogStatus('');
    setAttachError('');

    if (!isLogExport(file.name, products, product)) {
      setShowLogHelp(true);
      setAttachError(
        fmt(labels.notLogExport, {
          name: file.name,
          example: logFileExample(product, products),
        }),
      );
      return;
    }

    if (addFiles([file]) > 0) {
      setShowLogHelp(false);
      setLogStatus(fmt(labels.logAttached, { name: file.name }));
    }
  }

  async function handleGetLogs() {
    setLogStatus('');
    setAttachError('');
    setShowLogHelp(false);
    const showOpenFilePicker = (
      window as unknown as {
        showOpenFilePicker?: (
          options?: object,
        ) => Promise<{ getFile: () => Promise<File> }[]>;
      }
    ).showOpenFilePicker;

    if (!showOpenFilePicker) {
      logInputRef.current?.click();
      return;
    }

    try {
      const [handle] = await showOpenFilePicker.call(window, {
        id: 'support-log-export',
        startIn: 'desktop',
        multiple: false,
        types: [{ description: labels.logPickerType, accept: { 'application/zip': ['.zip'] } }],
      });
      handleLogFile(await handle?.getFile());
    } catch (pickError) {
      if (pickError instanceof DOMException && pickError.name === 'AbortError') {
        // Closed the dialog without picking: they may not have the file yet.
        setShowLogHelp(true);
        return;
      }
      // The API failed: fall back to the classic file dialog.
      logInputRef.current?.click();
    }
  }

  function handleLogInput(event: ChangeEvent<HTMLInputElement>) {
    handleLogFile(event.target.files?.[0]);
    event.target.value = '';
  }


  function removeShot(id: string) {
    setShots((current) => {
      const target = current.find((shot) => shot.id === id);
      if (target) URL.revokeObjectURL(target.url);
      return current.filter((shot) => shot.id !== id);
    });
    setAttachError('');
  }

  function removeFile(id: string) {
    setFiles((current) => current.filter((item) => item.id !== id));
    setAttachError('');
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('');
    setError('');
    setIsSubmitting(true);

    const form = event.currentTarget;
    const fields = new FormData(form);
    const body = new FormData();

    for (const field of ['name', 'email', 'product', 'subject', 'message', 'website']) {
      body.set(field, String(fields.get(field) || '').trim());
    }

    shots.forEach((shot) => body.append('screenshots', shot.file, shot.file.name));
    files.forEach((item) => body.append('attachments', item.file, item.file.name));

    try {
      const response = await fetch('/api/get-support', { method: 'POST', body });
      const result = (await response.json().catch(() => null)) as { message?: string } | null;

      if (!response.ok) {
        throw new Error(result?.message || labels.failed);
      }

      form.reset();
      shots.forEach((shot) => URL.revokeObjectURL(shot.url));
      setShots([]);
      setFiles([]);
      setAttachError('');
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

  return (
    <form className="contact-form support-form" onSubmit={handleSubmit}>
      <div className="contact-field-row">
        <div className="field-group">
          <label htmlFor={`${formId}-name`}>{labels.name}</label>
          <input id={`${formId}-name`} name="name" type="text" autoComplete="name" required />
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
        <label htmlFor={`${formId}-product`}>{labels.product}</label>
        <select id={`${formId}-product`} name="product"
          defaultValue=""
          required
          onChange={(event) => setProduct(event.target.value)}
        >
          <option value="" disabled>
            {labels.productPlaceholder}
          </option>
          {products.map((product) => (
            <option key={product} value={product}>
              {product}
            </option>
          ))}
          <option value={OTHER_PRODUCT}>{labels.productOther}</option>
        </select>
      </div>

      <div className="field-group">
        <label htmlFor={`${formId}-subject`}>{labels.subject}</label>
        <input
          id={`${formId}-subject`}
          name="subject"
          type="text"
          maxLength={150}
          placeholder={labels.subjectPlaceholder}
          required
        />
      </div>

      <fieldset className="support-fieldset">
        <legend>{labels.describe}</legend>

        <div className="field-group">
          <label htmlFor={`${formId}-message`}>{labels.whatHappened}</label>
          <textarea
            id={`${formId}-message`}
            name="message"
            rows={7}
            maxLength={MAX_MESSAGE}
            placeholder={labels.messagePlaceholder}
            onPaste={handlePaste}
            required
          />
          <p className="field-hint">{labels.pasteTip}</p>
        </div>

        <div className="field-group">
          <span className="field-label">
            {labels.screenshots}{' '}
            <span className="field-optional">
              {fmt(labels.screenshotsOptional, { max: MAX_SCREENSHOTS })}
            </span>
          </span>
          {shots.length ? (
            <ul className="shot-grid">
              {shots.map((shot) => (
                <li key={shot.id}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={shot.url} alt={fmt(labels.screenshotAlt, { name: shot.file.name })} />
                  <span title={shot.file.name}>{shot.file.name}</span>
                  <button
                    type="button"
                    aria-label={fmt(labels.remove, { name: shot.file.name })}
                    onClick={() => removeShot(shot.id)}
                  >
                    &times;
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
          <label className="file-picker">
            <input
              type="file"
              accept="image/png,image/jpeg,image/gif,image/webp"
              multiple
              onChange={handleShotInput}
            />
            <span>{labels.addScreenshots}</span>
          </label>
        </div>

        <div className="field-group">
          <span className="field-label">
            {labels.files}{' '}
            <span className="field-optional">
              {fmt(labels.filesOptional, { max: MAX_FILES })}
            </span>
          </span>
          {files.length ? (
            <ul className="file-list">
              {files.map((item) => (
                <li key={item.id}>
                  <span title={item.file.name}>{item.file.name}</span>
                  <small>{formatBytes(item.file.size)}</small>
                  <button
                    type="button"
                    aria-label={fmt(labels.remove, { name: item.file.name })}
                    onClick={() => removeFile(item.id)}
                  >
                    &times;
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
          <div className="file-picker-row">
            <label className="file-picker">
              <input type="file" multiple onChange={handleFileInput} />
              <span>{labels.addFiles}</span>
            </label>
            <button
              className="file-picker file-picker-logs"
              type="button"
              onClick={handleGetLogs}
            >
              {labels.getLogs}
            </button>
            <input
              ref={logInputRef}
              className="visually-hidden-input"
              type="file"
              accept=".zip,application/zip"
              tabIndex={-1}
              aria-hidden="true"
              onChange={handleLogInput}
            />
          </div>
          <p className="field-hint">
            <Rich
              text={fmt(labels.logHint, {
                file: logFileExample(product, products),
                note: products.includes(product) ? '' : labels.logHintSelectProduct,
              })}
            />
          </p>
          {showLogHelp ? (
            <div className="log-help-tip" role="status">
              <strong>{labels.logHelpTitle}</strong>
              <p>
                <Rich text={fmt(labels.logHelp, appTerms(labels.appTerms, product))} />
              </p>
              <button
                type="button"
                aria-label={labels.dismissTip}
                onClick={() => setShowLogHelp(false)}
              >
                &times;
              </button>
            </div>
          ) : null}
          {logStatus ? (
            <p className="form-status" role="status">
              {logStatus}
            </p>
          ) : null}
        </div>

        <p className="field-hint">
          {fmt(labels.sizeSummary, {
            used: formatBytes(totalBytes),
            total: formatBytes(MAX_TOTAL_BYTES),
            perFile: formatBytes(MAX_FILE_BYTES),
          })}
        </p>
        {attachError ? <p className="form-error">{attachError}</p> : null}
      </fieldset>

      <div className="hidden-field" aria-hidden="true">
        <label htmlFor={`${formId}-website`}>Website</label>
        <input id={`${formId}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="contact-form-actions">
        <button className="button primary" type="submit" disabled={isSubmitting}>
          {isSubmitting ? labels.sending : labels.send}
        </button>
      </div>
      {status ? (
        <p className="form-status" role="status">
          {status}
        </p>
      ) : null}
      {error ? (
        <p className="form-error" role="alert">
          {error}
        </p>
      ) : null}
    </form>
  );
}
