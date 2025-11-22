Feature: Patient Management
  As a hospital staff member
  I want to manage patients
  So that I can keep track of their medical history

  Scenario: Register a new patient
    Given I am on the new patient page
    When I fill in "First name" with "John"
    And I fill in "Last name" with "Doe"
    And I fill in "Identity number" with "12345678901"
    And I fill in "Date of birth" with "1980-01-01"
    And I fill in "Phone" with "5551234567"
    And I click the "Create Patient" button
    Then I should see "Patient was successfully created."
    And I should see "John Doe"

  Scenario: View patient details
    Given a patient exists with name "Jane Doe" and identity "98765432109"
    When I visit the patient's page
    Then I should see "Jane Doe"
    And I should see "98765432109"
