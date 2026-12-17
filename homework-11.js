const formEmail = document.querySelector('#form-email');
const emailInput = document.querySelector('#form-email-input');
const subscriberData = {};

formEmail.addEventListener('submit', (event) => {
  event.preventDefault();
  subscriberData.email = emailInput.value;
  console.log(subscriberData);
})

const openBtn = document.querySelector('.registration__open-button');
const modalShowed = document.querySelector('.modal-overlay_hidden')

openBtn.addEventListener('click', ()=> {
  modalShowed.classList.remove('modal-overlay_hidden')
})

const closeBtn = document.querySelector('.modal__close');
closeBtn.addEventListener('click', ()=> {
  modalShowed.classList.add('modal-overlay_hidden');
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
  const form = event.target;
  const formData = new FormData(form);
  user = Object.fromEntries(formData.entries());
  if (user.password !== user.confirmPassword) {
    confirmPassword.setCustomValidity('Пароли не совпадают')
  } else {
      confirmPassword.setCustomValidity('')
    }
  if (!formReg.checkValidity()) {
    formReg.reportValidity()
    return
  } else {
    user.createdOn = new Date().toISOString();
    formReg.reset();
    modalShowed.classList.add('modal-overlay_hidden');
    console.log(user);
  }
})


