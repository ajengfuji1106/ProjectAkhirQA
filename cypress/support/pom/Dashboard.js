class dashboard {
  visit() {
    cy.visit(
      "https://opensource-demo.orangehrmlive.com/web/index.php/directory/viewDirectory"
    );
  }
  inputName(name) {
    cy.get('input[placeholder="Type for hints..."]').clear().type(name);
  }
  selectJobTitle(jobTitle) {
    cy.get(".oxd-select-text").eq(0).click();
    cy.contains(".oxd-select-option", jobTitle).click();
  }

  selectLocation(location) {
    cy.get(".oxd-select-text").eq(1).click();
    cy.contains(".oxd-select-option", location).click();
  }
  selectEmployeeFromSuggestion(name) {
    cy.contains(".oxd-autocomplete-option", name).click();
  }

  clickSearch() {
    cy.get('button[type="submit"]').click();
  }

  clickReset() {
    cy.contains("button", "Reset").click();
  }
  employeeCard() {
    return cy.get(".oxd-grid-item");
  }
  invalidMessage() {
    return cy.get(".oxd-input-field-error-message");
  }
  //INTERCEPT SECTION
  interceptemployeesname() {
    cy.intercept(
      "GET",
      "https://opensource-demo.orangehrmlive.com/web/index.php/api/v2/directory/employees?nameOrId=J"
    ).as("employeesname");
  }

  interceptemployeeslimit() {
    cy.intercept(
      "GET",
      "https://opensource-demo.orangehrmlive.com/web/index.php/api/v2/directory/employees?limit=14&offset=0"
    ).as("employeeslimit");
  }
  interceptemployeesmodel() {
    cy.intercept(
      "GET",
      "https://opensource-demo.orangehrmlive.com/web/index.php/api/v2/directory/employees/104?model=detailed"
    ).as("employeesmodel");
  }
  interceptjobtitle() {
    cy.intercept(
      "GET",
      "https://opensource-demo.orangehrmlive.com/web/index.php/api/v2/directory/employees?limit=14&offset=0&empNumber=160&jobTitleId=22"
    ).as("jobtitle");
  }
  interceptviewPhoto() {
    cy.intercept(
      "GET",
      "https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewPhoto/empNumber/245"
    ).as("viewPhoto");
  }
}
export default new dashboard();
