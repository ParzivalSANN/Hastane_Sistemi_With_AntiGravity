const { Given, When, Then } = require("@badeball/cypress-cucumber-preprocessor");

Given("I am on the login page", () => {
    cy.visit("/");
});

When("I login as {string} with password {string}", (email, password) => {
    cy.visit("/");
    cy.get('input[placeholder="E-posta (doktor@hastane.com)"]').type(email, { force: true });
    cy.get('input[placeholder="Şifre"]').type(password, { force: true });
    cy.contains("Giriş Yap").click({ force: true });
    cy.wait(1000);
});

Then("I should see {string}", (text) => {
    cy.contains(text).should("be.visible");
});

Then("I should see alert {string}", (text) => {
    cy.on('window:alert', (str) => {
        expect(str).to.equal(text);
    });
});

When("I click on {string}", (text) => {
    cy.contains(text, { matchCase: false }).click({ force: true });
});

When("I wait for {int} seconds", (seconds) => {
    cy.wait(seconds * 1000);
});

When("I type {string} into {string}", (text, placeholder) => {
    // Handle date/time inputs specifically by ID if placeholder fails
    if (placeholder === 'appt-date' || placeholder === 'appt-time') {
        cy.get(`#${placeholder}`).type(text, { force: true });
    } else {
        cy.get(`input[placeholder="${placeholder}"]`).should('be.visible').type(text, { force: true });
    }
});

// Global alert handler to prevent failure on unexpected alerts
cy.on('window:alert', () => true);
