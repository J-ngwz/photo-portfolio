// Form validation for contact form
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();

    // values
    const firstName = document.getElementById('firstName').value.trim();
    const lastName = document.getElementById('lastName').value.trim();
    const email = document.getElementById('email').value.trim();
    const mobile = document.getElementById('mobile').value.trim();
    const dob = document.getElementById('dob').value.trim();
    const message = document.getElementById('message').value.trim();

    // reset
    formMessage.textContent = '';
    formMessage.className = 'form-message';

    // validation
    const errors = [];

    // empty field checks
    if (!firstName) errors.push('First Name is required');
    if (!lastName) errors.push('Last Name is required');
    if (!email) errors.push('Email Address is required');
    if (!mobile) errors.push('Mobile Number is required');
    if (!dob) errors.push('Date of Birth is required');
    if (!message) errors.push('Comments/Feedback is required');

    // email validation
    if (email && !isValidEmail(email)) {
      errors.push('Please enter a valid email address');
    }

    // phone num validation
    if (mobile && !isValidMobile(mobile)) {
      errors.push('Please enter a valid mobile number');
    }

    // dob validation
    if (dob) {
      const dobDate = new Date(dob);
      const today = new Date();
      if (dobDate > today) {
        errors.push('Date of Birth cannot be in the future');
      }
    }

    // message length check
    if (message && message.length < 10) {
      errors.push('Comments/Feedback must be at least 10 characters long');
    }

    // error display
    if (errors.length > 0) {
      formMessage.textContent = errors.join('. ') + '.';
      formMessage.className = 'form-message error';
    } else {
      formMessage.textContent = 'Thank you! Your message has been sent successfully.';
      formMessage.className = 'form-message success';
      setTimeout(() => {
        contactForm.submit();
      }, 1500);
    }
  });
}

// email validation
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// phone num validation
function isValidMobile(mobile) {
  const mobileRegex = /^[\d\s\-\+\(\)]{7,}$/;
  const digitsOnly = mobile.replace(/\D/g, '');
  return digitsOnly.length >= 7;
}