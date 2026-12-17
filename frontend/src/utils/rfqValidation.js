/**
 * Validate common RFQ form inputs beyond basic HTML5 `required` attributes.
 * Returns an error message string, or empty string if valid.
 */
export function validateRFQFields({ requiredStrings, phone, quantity }) {
  if (requiredStrings.some((value) => !String(value || '').trim())) {
    return 'Please complete all required fields without leaving blank spaces.';
  }

  const trimmedPhone = String(phone || '').trim();
  const digitsOnly = trimmedPhone.replace(/\D/g, '');
  if (!/^[+\d\s().-]+$/.test(trimmedPhone) || digitsOnly.length < 7) {
    return 'Please enter a valid telephone or mobile number (at least 7 digits).';
  }

  const trimmedQty = String(quantity || '').trim();
  const numericMatch = trimmedQty.match(/^-?\d+(?:[.,]\d+)?/);
  if (trimmedQty.startsWith('-') || (numericMatch && parseFloat(numericMatch[0].replace(/,/g, '')) <= 0)) {
    return 'Estimated quantity must be a positive amount greater than zero.';
  }

  return '';
}
