const ALLOWED_MIME_TYPES = ['application/pdf', 'image/jpeg', 'image/png'];
const MAX_FILE_BYTES = 5 * 1024 * 1024;
export const FALLBACK_CONTACT_EMAIL = 'mmeworks10@gmail.com';

const EXTENSION_MIME_MAP = {
  pdf: 'application/pdf',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
};

function resolveMimeType(file) {
  if (file.type && ALLOWED_MIME_TYPES.includes(file.type)) {
    return file.type;
  }
  const ext = String(file.name || '').split('.').pop().toLowerCase();
  return EXTENSION_MIME_MAP[ext] || '';
}

export function validateDrawingFile(file) {
  if (!file) return '';
  const mimeType = resolveMimeType(file);
  if (!mimeType) {
    return 'Drawing file must be a PDF, JPG, or PNG.';
  }
  if (file.size > MAX_FILE_BYTES) {
    return 'Drawing file size must be 5 MB or less.';
  }
  return '';
}

function readFileAsBase64(file) {
  return new Promise((resolve, reject) => {
    const mimeType = resolveMimeType(file);
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || '');
      const commaIdx = result.indexOf(',');
      const base64 = commaIdx >= 0 ? result.slice(commaIdx + 1) : result;
      resolve({
        name: file.name,
        mimeType,
        size: file.size,
        base64,
      });
    };
    reader.onerror = () => reject(new Error('Could not read the selected drawing file.'));
    reader.readAsDataURL(file);
  });
}

/**
 * Submit an RFQ / enquiry payload (and optional drawing file) to the Google Apps Script endpoint.
 */
export async function submitEnquiry(payload, file = null) {
  const endpoint = import.meta.env.VITE_FORM_ENDPOINT;
  if (!endpoint) {
    return {
      ok: false,
      error: `Enquiry service is not configured. Please email us directly at ${FALLBACK_CONTACT_EMAIL}.`,
    };
  }

  try {
    const fileError = validateDrawingFile(file);
    if (fileError) {
      return { ok: false, error: fileError };
    }

    const filePayload = file ? await readFileAsBase64(file) : null;

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify({
        ...payload,
        file: filePayload,
      }),
    });

    if (!response.ok) {
      return {
        ok: false,
        error: `Could not submit your enquiry (HTTP ${response.status}). Please email us directly at ${FALLBACK_CONTACT_EMAIL}.`,
      };
    }

    const data = await response.json();
    if (!data || data.ok !== true) {
      return {
        ok: false,
        error:
          (data && data.error) ||
          `Submission could not be confirmed. Please email us directly at ${FALLBACK_CONTACT_EMAIL}.`,
      };
    }

    return {
      ok: true,
      refId: data.refId || '',
    };
  } catch {
    return {
      ok: false,
      error: `Network error while sending your enquiry. Please email us directly at ${FALLBACK_CONTACT_EMAIL}.`,
    };
  }
}
