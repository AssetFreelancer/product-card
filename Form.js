export class Form {
  constructor(id) {
    this.form = document.getElementById(id);
  }
  getData() {
    const formData = new FormData(this.form);
    return Object.fromEntries(formData.entries());
  }
  isValid() {
    return this.form.checkValidity();
  }
  resetForm() {
    this.form.reset();
  }
}