Feature: User Authentication

  Scenario: Register a new user
    Given a user provides valid registration details
    When the user submits the registration request
    Then the user should be registered successfully

  Scenario: Login with valid credentials
    Given a registered user
    When the user logs in with valid credentials
    Then a JWT token should be returned