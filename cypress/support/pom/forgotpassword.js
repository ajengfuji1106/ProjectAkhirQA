class ForgotPassword {
  visit() {
    cy.visit(
      "https://opensource-demo.orangehrmlive.com/web/index.php/auth/requestPasswordResetCode"
    );
  }
  waitForForgotPasswordForm() {
    cy.get('input[name="username"]', { timeout: 10000 }).should("be.visible");
  }
  typeUsername(username) {
    cy.get('input[name="username"]').clear().type(username);
  }
  clearUsername() {
    cy.get('input[name="username"]').clear();
  }
  clickResetButton() {
    cy.get('button[type="submit"]').click();
  }

  //MESSAGE SECTION
  errorMessage() {
    return cy.get(".oxd-input-field-error-message, .oxd-alert-content-text");
  }

  //INTERCEPT SECTION
  interceptsendpasswordreset() {
    cy.intercept(
      "GET",
      "https://opensource-demo.orangehrmlive.com/web/index.php/auth/requestResetPassword"
    ).as("requestResetPassword");
  }
  interceptsendpasswordreset() {
    cy.intercept(
      "GET",
      "https://opensource-demo.orangehrmlive.com/web/index.php/auth/sendPasswordReset"
    ).as("sendPasswordReset");
  }
  interceptMessages() {
    cy.intercept(
      "GET",
      "https://opensource-demo.orangehrmlive.com/web/index.php/core/i18n/messages"
    ).as("messages");
  }
}
export default new ForgotPassword();
