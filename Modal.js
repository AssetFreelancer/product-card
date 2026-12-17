export class Modal {
  constructor(id) {
    this.modal = document.getElementById(id);
    this.closeModalX();   
  }
  openModal() {
    this.modal.classList.remove('modal-overlay_hidden');
  }
  closeModal() {
    this.modal.classList.add('modal-overlay_hidden');
  }
  checkModal() {
    return !this.modal.classList.contains('modal-overlay_hidden');
  }
  closeModalX() {
    const closeButton = this.modal.querySelector('.modal__close');
    closeButton.addEventListener('click', ()=> {
      this.closeModal();
    })
  }
}
const registrationModal = new Modal('registration-modal');
console.log(registrationModal.checkModal());