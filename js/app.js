/**
 * December Retreat: GRACE & GLORY
 * Gospel Labour Ministry - Registration System
 * Script handling form validation, conditional fields, submission, and UI states.
 */

document.addEventListener('DOMContentLoaded', () => {
  // --- CONFIGURATION ---
  const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzCS1zoK0Gnhw-QoziTKKoQDlOI-Xns1luGy2fdCelf5uy-SXS1hT8ZQSbHCacDYlxT/exec';

  // --- DOM ELEMENTS ---
  const form = document.getElementById('registrationForm');
  const submitBtn = document.getElementById('submitBtn');
  const submitSpinner = document.getElementById('submitSpinner');
  const submitBtnText = document.getElementById('submitBtnText');
  const formAlert = document.getElementById('formAlert');
  const formAlertMessage = document.getElementById('formAlertMessage');

  // Conditional fields
  const schoolOrWorkRadios = document.querySelectorAll('input[name="schoolOrWork"]');
  const conditionalFieldsWrapper = document.getElementById('conditionalFieldsWrapper');
  const deptLabel = document.getElementById('deptLabel');
  const deptInput = document.getElementById('departmentOrParastatal');
  const schoolWorkLabel = document.getElementById('schoolWorkLabel');
  const schoolWorkInput = document.getElementById('schoolOrWorkName');

  // Success Modal
  const successModal = document.getElementById('successModal');
  const successUserName = document.getElementById('successUserName');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const registerAnotherBtn = document.getElementById('registerAnotherBtn');
  const returnToTopBtn = document.getElementById('returnToTopBtn');

  // Flyer Lightbox
  const flyerTrigger = document.getElementById('flyerTrigger');
  const flyerModal = document.getElementById('flyerModal');
  const closeFlyerModal = document.getElementById('closeFlyerModal');

  // --- INITIALIZE CONDITIONAL LOGIC ---
  function updateConditionalFields() {
    const selected = document.querySelector('input[name="schoolOrWork"]:checked');
    if (!selected) {
      if (conditionalFieldsWrapper) conditionalFieldsWrapper.classList.add('hidden');
      return;
    }

    if (conditionalFieldsWrapper) conditionalFieldsWrapper.classList.remove('hidden');

    if (selected.value === 'Student') {
      deptLabel.innerHTML = 'Department <span class="text-red-600">*</span>';
      deptInput.placeholder = 'e.g. Computer Science, Accounting, Medicine...';
      schoolWorkLabel.innerHTML = 'School Name <span class="text-red-600">*</span>';
      schoolWorkInput.placeholder = 'e.g. EKSU, Federal Poly Ado, FUOYE...';
    } else {
      deptLabel.innerHTML = 'Parastatal / Sector <span class="text-red-600">*</span>';
      deptInput.placeholder = 'e.g. Ministry of Health, Banking, Education, Business...';
      schoolWorkLabel.innerHTML = 'Workplace Name <span class="text-red-600">*</span>';
      schoolWorkInput.placeholder = 'e.g. Federal Teaching Hospital, First Bank, Self-Employed...';
    }

    // Clear previous errors on switch
    clearFieldError(deptInput);
    clearFieldError(schoolWorkInput);
  }

  schoolOrWorkRadios.forEach(radio => {
    radio.addEventListener('change', updateConditionalFields);
  });
  // Trigger on load if pre-selected
  updateConditionalFields();

  // --- VALIDATION UTILITIES ---
  function showError(inputElement, message) {
    const errorContainer = document.getElementById(`${inputElement.id}Error`);
    if (errorContainer) {
      errorContainer.textContent = message;
      errorContainer.classList.remove('hidden');
    }
    inputElement.classList.add('border-red-500', 'focus:border-red-500', 'focus:ring-red-500');
    inputElement.setAttribute('aria-invalid', 'true');
  }

  function clearFieldError(inputElement) {
    if (!inputElement) return;
    const errorContainer = document.getElementById(`${inputElement.id}Error`);
    if (errorContainer) {
      errorContainer.textContent = '';
      errorContainer.classList.add('hidden');
    }
    inputElement.classList.remove('border-red-500', 'focus:border-red-500', 'focus:ring-red-500');
    inputElement.removeAttribute('aria-invalid');
  }

  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  }

  function validatePhone(phone) {
    const cleaned = phone.replace(/[\s\-\(\)]/g, '');
    const phoneRegex = /^(\+?\d{7,16})$/;
    return phoneRegex.test(cleaned);
  }

  // Clear errors dynamically on input
  const allInputs = form.querySelectorAll('input, select, textarea');
  allInputs.forEach(input => {
    input.addEventListener('input', () => clearFieldError(input));
    input.addEventListener('change', () => clearFieldError(input));
  });

  const churchMemberRadios = document.querySelectorAll('input[name="churchMember"]');
  churchMemberRadios.forEach(radio => {
    radio.addEventListener('change', () => {
      const err = document.getElementById('churchMemberError');
      if (err) { err.textContent = ''; err.classList.add('hidden'); }
    });
  });

  const firstTimeRadios = document.querySelectorAll('input[name="firstTime"]');
  firstTimeRadios.forEach(radio => {
    radio.addEventListener('change', () => {
      const err = document.getElementById('firstTimeError');
      if (err) { err.textContent = ''; err.classList.add('hidden'); }
    });
  });

  // --- FORM VALIDATION ---
  function validateForm() {
    let isValid = true;
    let firstErrorField = null;

    // 1. Full Name
    const fullNameInput = document.getElementById('fullName');
    if (!fullNameInput.value.trim() || fullNameInput.value.trim().length < 2) {
      showError(fullNameInput, 'Please provide your full name (at least 2 characters).');
      if (!firstErrorField) firstErrorField = fullNameInput;
      isValid = false;
    } else {
      clearFieldError(fullNameInput);
    }

    // 2. Gender
    const genderInput = document.getElementById('gender');
    if (!genderInput.value) {
      showError(genderInput, 'Please select your gender.');
      if (!firstErrorField) firstErrorField = genderInput;
      isValid = false;
    } else {
      clearFieldError(genderInput);
    }

    // Church Member? (Required)
    const selectedChurchMember = document.querySelector('input[name="churchMember"]:checked');
    const churchMemberError = document.getElementById('churchMemberError');
    if (!selectedChurchMember) {
      if (churchMemberError) {
        churchMemberError.textContent = 'Please indicate whether you are a member of our church.';
        churchMemberError.classList.remove('hidden');
      }
      if (!firstErrorField) firstErrorField = document.getElementById('memberYes');
      isValid = false;
    } else {
      if (churchMemberError) {
        churchMemberError.textContent = '';
        churchMemberError.classList.add('hidden');
      }
    }

    // First Time? (Required)
    const selectedFirstTime = document.querySelector('input[name="firstTime"]:checked');
    const firstTimeError = document.getElementById('firstTimeError');
    if (!selectedFirstTime) {
      if (firstTimeError) {
        firstTimeError.textContent = 'Please indicate whether this is your first time attending our retreat.';
        firstTimeError.classList.remove('hidden');
      }
      if (!firstErrorField) firstErrorField = document.getElementById('firstTimeYes');
      isValid = false;
    } else {
      if (firstTimeError) {
        firstTimeError.textContent = '';
        firstTimeError.classList.add('hidden');
      }
    }

    // 3. Phone Number
    const phoneInput = document.getElementById('phone');
    if (!phoneInput.value.trim()) {
      showError(phoneInput, 'WhatsApp phone number is required.');
      if (!firstErrorField) firstErrorField = phoneInput;
      isValid = false;
    } else if (!validatePhone(phoneInput.value.trim())) {
      showError(phoneInput, 'Please enter a valid phone number (e.g. 08012345678 or +2348012345678).');
      if (!firstErrorField) firstErrorField = phoneInput;
      isValid = false;
    } else {
      clearFieldError(phoneInput);
    }

    // 4. Email
    const emailInput = document.getElementById('email');
    if (!emailInput.value.trim()) {
      showError(emailInput, 'Email address is required.');
      if (!firstErrorField) firstErrorField = emailInput;
      isValid = false;
    } else if (!validateEmail(emailInput.value.trim())) {
      showError(emailInput, 'Please enter a valid email address (e.g. yourname@example.com).');
      if (!firstErrorField) firstErrorField = emailInput;
      isValid = false;
    } else {
      clearFieldError(emailInput);
    }

    // 5. Residential Address
    const addressInput = document.getElementById('address');
    if (!addressInput.value.trim() || addressInput.value.trim().length < 5) {
      showError(addressInput, 'Please provide a valid residential address.');
      if (!firstErrorField) firstErrorField = addressInput;
      isValid = false;
    } else {
      clearFieldError(addressInput);
    }

    // 6. School or Work
    const selectedSchoolOrWork = document.querySelector('input[name="schoolOrWork"]:checked');
    const schoolOrWorkError = document.getElementById('schoolOrWorkError');
    if (!selectedSchoolOrWork) {
      if (schoolOrWorkError) {
        schoolOrWorkError.textContent = 'Please choose whether you are a Student or Working.';
        schoolOrWorkError.classList.remove('hidden');
      }
      if (!firstErrorField) firstErrorField = document.getElementById('optionStudent');
      isValid = false;
    } else {
      if (schoolOrWorkError) {
        schoolOrWorkError.textContent = '';
        schoolOrWorkError.classList.add('hidden');
      }

      // 7. Department / Parastatal (Conditional)
      if (!deptInput.value.trim()) {
        const fieldName = selectedSchoolOrWork.value === 'Student' ? 'Department' : 'Parastatal / Sector';
        showError(deptInput, `Please enter your ${fieldName}.`);
        if (!firstErrorField) firstErrorField = deptInput;
        isValid = false;
      } else {
        clearFieldError(deptInput);
      }

      // 8. School / Workplace Name (Conditional)
      if (!schoolWorkInput.value.trim()) {
        const fieldName = selectedSchoolOrWork.value === 'Student' ? 'School Name' : 'Workplace Name';
        showError(schoolWorkInput, `Please enter your ${fieldName}.`);
        if (!firstErrorField) firstErrorField = schoolWorkInput;
        isValid = false;
      } else {
        clearFieldError(schoolWorkInput);
      }
    }

    if (!isValid && firstErrorField) {
      firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' });
      firstErrorField.focus();
    }

    return isValid;
  }

  // --- SUBMISSION HANDLER ---
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Hide any previous alert
    formAlert.classList.add('hidden');

    if (!validateForm()) {
      return;
    }

    // Gather payload matching the exact required schema
    const selectedSchoolOrWork = document.querySelector('input[name="schoolOrWork"]:checked').value;
    const payload = {
      fullName: document.getElementById('fullName').value.trim(),
      gender: document.getElementById('gender').value,
      churchMember: document.querySelector('input[name="churchMember"]:checked') ? document.querySelector('input[name="churchMember"]:checked').value : '',
      firstTime: document.querySelector('input[name="firstTime"]:checked') ? document.querySelector('input[name="firstTime"]:checked').value : '',
      phone: document.getElementById('phone').value.trim(),
      email: document.getElementById('email').value.trim(),
      address: document.getElementById('address').value.trim(),
      schoolOrWork: selectedSchoolOrWork,
      departmentOrParastatal: deptInput.value.trim(),
      schoolOrWorkName: schoolWorkInput.value.trim(),
      pastorName: document.getElementById('pastorName').value.trim(),
      invitedBy: document.getElementById('invitedBy').value.trim()
    };

    // UI State: Submitting
    submitBtn.disabled = true;
    submitSpinner.classList.remove('hidden');
    submitBtnText.textContent = 'Submitting Registration...';

    try {
      const response = await fetch(APPS_SCRIPT_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8'
        },
        body: JSON.stringify(payload),
        redirect: 'follow'
      });

      if (!response.ok) {
        throw new Error(`Server returned status: ${response.status}`);
      }

      const result = await response.json();

      // Check genuine confirmation from backend
      if (result && (result.success === true || result.status === 'success' || result.message === 'Registration received')) {
        // Successful submission!
        showSuccessModal(payload.fullName);
        form.reset();
        updateConditionalFields();
      } else {
        const errorMsg = result && result.message ? result.message : 'Unable to confirm registration. Please try again.';
        throw new Error(errorMsg);
      }
    } catch (error) {
      console.error('Registration submission failed:', error);
      // Display failure alert while preserving user input
      formAlertMessage.textContent = error.message && !error.message.includes('fetch')
        ? `Error: ${error.message}`
        : 'Could not connect to the registration server. Please check your internet connection and try again.';
      formAlert.classList.remove('hidden');
      formAlert.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } finally {
      // Re-enable submit button
      submitBtn.disabled = false;
      submitSpinner.classList.add('hidden');
      submitBtnText.textContent = 'Complete Registration';
    }
  });

  // --- SUCCESS MODAL BEHAVIOR ---
  function showSuccessModal(name) {
    if (successUserName) {
      successUserName.textContent = name;
    }
    if (successModal) {
      successModal.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    }
  }

  function hideSuccessModal() {
    if (successModal) {
      successModal.classList.add('hidden');
      document.body.style.overflow = '';
    }
  }

  if (closeModalBtn) closeModalBtn.addEventListener('click', hideSuccessModal);
  if (registerAnotherBtn) {
    registerAnotherBtn.addEventListener('click', () => {
      hideSuccessModal();
      document.getElementById('register').scrollIntoView({ behavior: 'smooth' });
    });
  }
  if (returnToTopBtn) {
    returnToTopBtn.addEventListener('click', () => {
      hideSuccessModal();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // --- FLYER LIGHTBOX ---
  if (flyerTrigger && flyerModal) {
    flyerTrigger.addEventListener('click', () => {
      flyerModal.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    });

    if (closeFlyerModal) {
      closeFlyerModal.addEventListener('click', () => {
        flyerModal.classList.add('hidden');
        document.body.style.overflow = '';
      });
    }

    flyerModal.addEventListener('click', (e) => {
      if (e.target === flyerModal) {
        flyerModal.classList.add('hidden');
        document.body.style.overflow = '';
      }
    });
  }

  // --- RETREAT COUNTDOWN TIMER ---
  // Confirmed target: December 24, 2026, at 4:00 PM Africa/Lagos (WAT, UTC+1)
  const RETREAT_TARGET_UTC = new Date('2026-12-24T16:00:00+01:00').getTime();

  const countdownContainer = document.getElementById('countdownContainer');
  const countdownEndedMessage = document.getElementById('countdownEndedMessage');
  const daysEl = document.getElementById('countdownDays');
  const hoursEl = document.getElementById('countdownHours');
  const minutesEl = document.getElementById('countdownMinutes');
  const secondsEl = document.getElementById('countdownSeconds');

  let countdownInterval = null;

  function updateCountdown() {
    const now = Date.now();
    const distance = RETREAT_TARGET_UTC - now;

    if (distance <= 0) {
      if (countdownInterval) {
        clearInterval(countdownInterval);
        countdownInterval = null;
      }
      if (countdownContainer) countdownContainer.classList.add('hidden');
      if (countdownEndedMessage) countdownEndedMessage.classList.remove('hidden');
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
    if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
    if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, '0');
    if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, '0');
  }

  if (countdownContainer && daysEl) {
    updateCountdown();
    countdownInterval = setInterval(updateCountdown, 1000);

    window.addEventListener('beforeunload', () => {
      if (countdownInterval) clearInterval(countdownInterval);
    });
  }

  // --- DYNAMIC YEAR IN FOOTER ---
  const currentYearSpan = document.getElementById('currentYear');
  if (currentYearSpan) {
    currentYearSpan.textContent = new Date().getFullYear();
  }
});
