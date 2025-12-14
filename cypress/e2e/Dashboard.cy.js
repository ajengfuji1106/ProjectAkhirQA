import loginpom from "../support/pom/loginpom";
import dashboard from "../support/pom/Dashboard";
import logindata from "../fixtures/logindata.json";
import Dashboard from "../fixtures/Dashboard.json";

describe("Scenario Directory Page", () => {
  //coba masuk ke halaman directory
  it("TC-001 Masuk ke Directory Page", () => {
    loginpom.visit();
    loginpom.waitForLoginForm();
    loginpom.typeUsername(logindata.validUsername);
    loginpom.typePassword(logindata.validPassword);
    loginpom.interceptTimeAtWork();
    loginpom.clickLogin();
    dashboard.visit();
  });
  //search nama uername valid
  it("TC-002 Search employee dengan nama valid", () => {
    loginpom.visit();
    loginpom.waitForLoginForm();
    loginpom.typeUsername(logindata.validUsername);
    loginpom.typePassword(logindata.validPassword);
    loginpom.clickLogin();
    dashboard.visit();
    dashboard.inputName(Dashboard.employee.Nama);
    dashboard.selectEmployeeFromSuggestion(Dashboard.employee.Namalengkap);
    dashboard.interceptemployeesname();
    dashboard.clickSearch();
  });
  //search username tidak valid
  it("TC-003 Search employee dengan nama tidak valid", () => {
    loginpom.visit();
    loginpom.waitForLoginForm();
    loginpom.typeUsername(logindata.validUsername);
    loginpom.typePassword(logindata.validPassword);
    loginpom.clickLogin();
    dashboard.visit();
    dashboard.inputName(Dashboard.employee.invalidName);
    dashboard.interceptemployeeslimit();
    dashboard.clickSearch();
    dashboard.invalidMessage().should("contain", "Invalid");
  });
  //search username dengan karakter spesial
  it("TC-004 Search employee dengan karakter spesial", () => {
    loginpom.visit();
    loginpom.waitForLoginForm();
    loginpom.typeUsername(logindata.validUsername);
    loginpom.typePassword(logindata.validPassword);
    loginpom.clickLogin();
    dashboard.visit();
    dashboard.inputName(Dashboard.employee.karakterspesial);
    dashboard.interceptemployeesmodel();
    dashboard.clickSearch();
    dashboard.invalidMessage().should("contain", "Invalid");
  });
  //search job title
  it("TC-005 Search berdasarkan Job Title", () => {
    loginpom.visit();
    loginpom.waitForLoginForm();
    loginpom.typeUsername(logindata.validUsername);
    loginpom.typePassword(logindata.validPassword);
    loginpom.clickLogin();
    dashboard.visit();
    dashboard.selectJobTitle(Dashboard.jobTitle);
    dashboard.interceptemployeeslimit();
    dashboard.clickSearch();
  });
  //search location
  it("TC-006 Search berdasarkan Location", () => {
    loginpom.visit();
    loginpom.waitForLoginForm();
    loginpom.typeUsername(logindata.validUsername);
    loginpom.typePassword(logindata.validPassword);
    loginpom.clickLogin();
    dashboard.visit();
    dashboard.selectLocation(Dashboard.location);
    dashboard.interceptemployeeslimit();
    dashboard.clickSearch();
  });
  //search nama, job title dan lokasi
  it("TC-007 Search gabungan Name + Job Title + Location", () => {
    loginpom.visit();
    loginpom.waitForLoginForm();
    loginpom.typeUsername(logindata.validUsername);
    loginpom.typePassword(logindata.validPassword);
    loginpom.clickLogin();
    dashboard.visit();
    dashboard.inputName(Dashboard.employee.Nama);
    dashboard.selectEmployeeFromSuggestion(Dashboard.employee.Namalengkap);
    dashboard.selectJobTitle(Dashboard.jobTitle);
    dashboard.selectLocation(Dashboard.location);
    dashboard.interceptviewPhoto();
    dashboard.clickSearch();
  });
});
