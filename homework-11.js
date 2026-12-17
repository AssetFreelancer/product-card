import { Modal } from './modal.js';
const registrationModal = new Modal('registration-modal');
import { Form } from './Form.js';
const regFormData = new Form('registration-form');

const formEmail = document.querySelector('#form-email');
const emailInput = document.querySelector('#form-email-input');
const subscriberData = {};

formEmail.addEventListener('submit', (event) => {
  event.preventDefault();
  subscriberData.email = emailInput.value;
  console.log(subscriberData);
})

const openBtn = document.querySelector('.registration__open-button');
openBtn.addEventListener('click', ()=> {
  registrationModal.openModal();
})

const confirmPassword = document.querySelector('#confirmPassword');
const password = document.querySelector('#password');

password.addEventListener('input', (event) => {
  confirmPassword.setCustomValidity('');
})

confirmPassword.addEventListener('input', (event) => {
  confirmPassword.setCustomValidity('');
})

const formReg = document.querySelector('.modal');
let user = {};

formReg.addEventListener('submit', (event) => {
  event.preventDefault()
  user = regFormData.getData();
  if (user.password !== user.confirmPassword) {
    confirmPassword.setCustomValidity('Пароли не совпадают')
  } else {
      confirmPassword.setCustomValidity('')
    }
  if (!regFormData.isValid()) {
    regFormData.reportValidity()
    return
  } else {
    user.createdOn = new Date().toISOString();
    regFormData.resetForm();
    console.log(user);
  }
})


