class loginpom {
  visit() {
    cy.visit(
      "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login"
    );
  }
  waitForLoginForm() {
    cy.get('input[name="username"]', { timeout: 10000 }).should("be.visible");
  }
  typeUsername(username) {
    cy.get('[name="username"]').type(username);
  }
  typePassword(password) {
    cy.get('[name="password"]').type(password);
  }
  clearUsername() {
    cy.get('input[name="username"]').clear();
  }

  clearPassword() {
    cy.get('input[name="password"]').clear();
  }

  clickLogin() {
    cy.get('button[type="submit"]').click();
  }

  //MESSAGE SECTION

  ErrorAlert() {
    return cy.get(".oxd-alert-content-text");
  }
  RequiredError() {
    return cy.get(".oxd-input-field-error-message");
  }

  // INTERCEPT SECTION

  interceptActionSummary() {
    cy.intercept(
      "GET",
      "/web/index.php/api/v2/dashboard/employees/action-summary"
    ).as("actionsummary");
  }

  interceptShortcuts() {
    cy.intercept("GET", "/web/index.php/api/v2/dashboard/shortcuts").as(
      "shortcuts"
    );
  }

  interceptTimeAtWork() {
    cy.intercept(
      "GET",
      "/web/index.php/api/v2/dashboard/employees/time-at-work*"
    ).as("timeatwork");
  }

  interceptFeedLimit() {
    cy.intercept("GET", "/web/index.php/api/v2/buzz/feed*").as("feedlimit");
  }

  interceptLeavesDate() {
    cy.intercept("GET", "/web/index.php/api/v2/dashboard/employees/leaves*").as(
      "leavesdate"
    );
  }

  interceptSubunit() {
    cy.intercept("GET", "/web/index.php/api/v2/dashboard/employees/subunit").as(
      "subunit"
    );
  }

  interceptLocations() {
    cy.intercept(
      "GET",
      "/web/index.php/api/v2/dashboard/employees/locations"
    ).as("locations");
  }

  //WAIT ASSERTION
  waitIntercept(alias, status = 200) {
    cy.wait(alias).its("response.statusCode").should("eq", status);
  }
}

export default new loginpom();
