import ForgotPassword from "../support/pom/forgotpassword";
import login from "../fixtures/forgotpassword.json";
import forgotpassword from "../support/pom/forgotpassword";

describe("Scenario Forgot Password", () => {
  //login dengan akun valid
  it("TC-001 Submit dengan username valid", () => {
    ForgotPassword.visit();
    ForgotPassword.waitForForgotPasswordForm();
    ForgotPassword.typeUsername(login.validUsername);
    ForgotPassword.interceptsendpasswordreset();
    ForgotPassword.clickResetButton();
  });
  //login dengan akun tidak valid
  it("TC-002 Submit dengan username tidak terdaftar", () => {
    ForgotPassword.visit();
    ForgotPassword.waitForForgotPasswordForm();
    ForgotPassword.interceptMessages();
    ForgotPassword.typeUsername(login.invalidUsername);
    ForgotPassword.clickResetButton();
  });
  //login dengan usn kosong
  it("TC-003 Submit dengan field username kosong", () => {
    ForgotPassword.visit();
    ForgotPassword.waitForForgotPasswordForm();
    forgotpassword.clearUsername();
    ForgotPassword.interceptsendpasswordreset();
    ForgotPassword.clickResetButton();
    ForgotPassword.errorMessage().should("contain", "Required");
  });
});
