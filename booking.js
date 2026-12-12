const bookingEmail = 'kiaidigital@gmail.com';
const bookingForm = document.querySelector('#booking-form');
const bookingMessage = document.querySelector('#booking-message');

bookingForm.addEventListener('submit', event => {
  event.preventDefault();
  if (!bookingForm.reportValidity()) return;

  const formData = new FormData(bookingForm);
  const subject = 'CyberCheck call request';
  const body = [
    `Name: ${formData.get('name')}`,
    `Email: ${formData.get('email')}`,
    `Business: ${formData.get('business') || 'Not provided'}`,
    `Good time to reach me: ${formData.get('availability') || 'Not provided'}`,
    '',
    'I would like to arrange a call to discuss cybersecurity for my business.'
  ].join('\n');
  const mailto = `mailto:${bookingEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  window.location.href = mailto;
  bookingMessage.textContent = 'Your email app should open with the request ready to review and send. If it does not, email kiaidigital@gmail.com.';
  bookingMessage.hidden = false;
});
