export class Modal {
  constructor(id) {
    this.modal = document.getElementById(id);
    this.bindCloseButton();   
  }
  
  openModal() {
    this.modal.classList.remove('modal-overlay_hidden');
  }
  
  closeModal() {
    this.modal.classList.add('modal-overlay_hidden');
  }
  
  isOpen() {
    return !this.modal.classList.contains('modal-overlay_hidden');
  }
  
  bindCloseButton() {
    const closeButton = this.modal.querySelector('.modal__close');
    closeButton.addEventListener('click', ()=> {
      this.closeModal();
    })
  }
}
const registrationModal = new Modal('registration-modal');
console.log(registrationModal.isOpen());