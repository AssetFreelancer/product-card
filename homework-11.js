import { Modal } from './modal.js';
import { Form } from './Form.js';

const registrationModal = new Modal('registration-modal');
const regForm = new Form('registration-form');
const emailForm = new Form('form-email');

emailForm.form.addEventListener('submit', (event) => {
  event.preventDefault();
  const subscriberData = emailForm.getData();
  console.log(subscriberData);
})

const openBtn = document.querySelector('.registration__open-button');
openBtn.addEventListener('click', () => {
  registrationModal.openModal();
})

const confirmPassword = regForm.form.confirmPassword;
confirmPassword.addEventListener('input', (event) => {
  confirmPassword.setCustomValidity('');
});

const password = regForm.form.password;
password.addEventListener('input', (event) => {
  confirmPassword.setCustomValidity('');
});

password.addEventListener('input', (event) => {
  confirmPassword.setCustomValidity('');
});

let user = {};

regForm.form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = regForm.getData();
  if (data.password !== data.confirmPassword) {
    confirmPassword.setCustomValidity('Пароли не совпадают')
  } else {
    confirmPassword.setCustomValidity('');
  }
  if (!regForm.isValid()) {
    regForm.form.reportValidity();
    return;
  }
  user = data;
  user.createdOn = new Date().toISOString();
  regForm.resetForm();
  registrationModal.closeModal();
  console.log(user);
})


