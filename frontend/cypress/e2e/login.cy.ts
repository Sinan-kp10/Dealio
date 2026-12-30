describe("Customer Login E2E", () => {
  it("should login successfully and redirect to customer home", () => {
    cy.visit("/login");

    cy.get("#email").type("customer@example.test");

    cy.get("#password").type("TestCustomer123");

    cy.contains("button", "Log In").click();

    cy.location("pathname").should("eq", "/customer");
  });
});