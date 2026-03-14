class UserModel {
  constructor(email, password) {
    this.email = email;
    this.password = password;
  }

  validateEmail() {
    return this.email.includes("@");
  }

  validatePassword() {
    return this.password.length >= 6;
  }
}

export default UserModel;