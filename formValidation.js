'use strict';

const form = document.getElementById('registrationForm');
const formStatus = document.getElementById('formStatus');

const NAME_REGEX = /^[\p{L}][\p{L} .'-]*$/u;
const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}$/;
// At least 8 characters with one letter, one digit and one special character.
const PASSWORD_REGEX = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/;
// Optional leading +, then 7-15 digits; spaces and dashes are allowed between digits.
const PHONE_REGEX = /^\+?\d(?:[ -]?\d){6,14}$/;

const required = (label) => (value) => (value.trim() === '' ? `${label} is required.` : '');

/** Returns today's date as YYYY-MM-DD in the user's local time zone. */
function todayIso() {
  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  return now.toISOString().slice(0, 10);
}

/* Each validator returns an error message, or '' when the value is valid. */
const validators = {
  name(value) {
    if (value.trim() === '') return 'Name is required.';
    if (!NAME_REGEX.test(value.trim())) return 'Name can contain only letters, spaces, dots, apostrophes and hyphens.';
    return '';
  },
  email(value) {
    if (value.trim() === '') return 'Email is required.';
    if (!EMAIL_REGEX.test(value.trim())) return 'Please enter a valid email address, e.g. name@example.com.';
    return '';
  },
  password(value) {
    if (value === '') return 'Password is required.';
    if (!PASSWORD_REGEX.test(value)) {
      return 'Password must be at least 8 characters with a letter, a number and one of @ $ ! % * # ? &';
    }
    return '';
  },
  dob(value) {
    if (value === '') return 'Date of birth is required.';
    if (value > todayIso()) return 'Date of birth cannot be in the future.';
    return '';
  },
  gender: required('Gender'),
  address: required('Address'),
  phoneNo(value) {
    if (value.trim() === '') return 'Phone number is required.';
    if (!PHONE_REGEX.test(value.trim())) return 'Please enter 7–15 digits, optionally starting with +.';
    return '';
  },
  country: required('Country'),
};

/** Validates one field, updates its error message and returns true when valid. */
function validateField(input) {
  const message = validators[input.id](input.value);
  document.getElementById(`${input.id}Error`).textContent = message;
  if (message) {
    input.setAttribute('aria-invalid', 'true');
  } else {
    input.removeAttribute('aria-invalid');
  }
  return message === '';
}

function getFields() {
  return Object.keys(validators).map((id) => document.getElementById(id));
}

function showStatus(message, type) {
  formStatus.textContent = message;
  formStatus.className = `status status--${type}`;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const fields = getFields();
  // Validate every field (not just until the first error) so all problems show at once.
  const invalid = fields.filter((input) => !validateField(input));

  if (invalid.length > 0) {
    showStatus(`Please fix ${invalid.length} field${invalid.length > 1 ? 's' : ''} highlighted above.`, 'error');
    invalid[0].focus();
    return;
  }

  showStatus('Registration successful! (This demo does not send or store your data.)', 'success');
  form.reset();
});

// After a field has shown an error, re-check it as the user corrects it.
for (const input of getFields()) {
  const eventName = input.tagName === 'SELECT' ? 'change' : 'input';
  input.addEventListener(eventName, () => {
    if (input.getAttribute('aria-invalid') === 'true') validateField(input);
  });
}

document.getElementById('dob').max = todayIso();
