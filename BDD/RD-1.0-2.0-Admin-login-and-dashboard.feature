# BDD Specification for BAGIM.AZ Admin Portal
# RD - 1.0, 2.0: Admin Login and Dashboard Features

Feature: Admin Login and Dashboard Management
  As an admin of BAGIM.AZ
  I want to securely access the admin portal and manage the platform
  So that I can oversee property listings, users, and analytics

  Background:
    Given the BAGIM.AZ Admin Portal is accessible
    And the admin portal is separate from the public website
    And admin credentials are pre-created in the system

# ===========================================
# 1.0 LOGIN FEATURE SCENARIOS
# ===========================================

  @login @authentication
  Scenario: Successful admin login with valid credentials
    Given I am on the admin login page
    And I have valid admin credentials
    When I enter my registered email address
    And I enter my correct password
    And I click the "Log In" button
    Then I should be redirected to the admin dashboard
    And I should see the navigation bar with all admin options
    And I should be authenticated as an admin user

  @login @authentication @remember-me
  Scenario: Successful admin login with "Remember Me" option
    Given I am on the admin login page
    And I have valid admin credentials
    When I enter my registered email address
    And I enter my correct password
    And I check the "Remember Me" checkbox
    And I click the "Log In" button
    Then I should be redirected to the admin dashboard
    And my credentials should be saved for quick login
    And I should remain logged in on future visits

  @login @authentication @error-handling
  Scenario: Login failure with invalid email
    Given I am on the admin login page
    When I enter an invalid email address
    And I enter any password
    And I click the "Log In" button
    Then I should see an error message "Invalid email address"
    And I should remain on the login page
    And I should be prompted to try again

  @login @authentication @error-handling
  Scenario: Login failure with unregistered email
    Given I am on the admin login page
    When I enter an unregistered email address
    And I enter any password
    And I click the "Log In" button
    Then I should see an error message "Email not registered"
    And I should remain on the login page
    And I should be prompted to try again

  @login @authentication @error-handling
  Scenario: Login failure with incorrect password
    Given I am on the admin login page
    When I enter a valid registered email address
    And I enter an incorrect password
    And I click the "Log In" button
    Then I should see an error message "Incorrect password"
    And I should remain on the login page
    And I should be prompted to try again

  @login @password-reset
  Scenario: Admin requests password reset
    Given I am on the admin login page
    When I click the "Forgot Password" link
    Then I should be redirected to the password reset page
    And I should be able to enter my email address
    And I should be able to request a password reset
    And I should receive a password reset email

  @login @support
  Scenario: Admin accesses support for login difficulties
    Given I am on the admin login page
    When I click the "Support" link
    Then I should be redirected to the support page
    And I should be able to contact support for login issues

  @login @security @admin-only
  Scenario: Admin cannot sign up - only login with existing credentials
    Given I am on the admin login page
    When I look for a "Sign Up" or "Register" option
    Then I should not see any registration options
    And I should only see login functionality
    And the system should not allow new admin registrations

  @login @session @timeout
  Scenario: Admin session timeout after inactivity
    Given I am logged in as an admin
    And I am on the admin dashboard
    When I remain inactive for 30 minutes
    Then my session should expire automatically
    And I should be redirected to the login page
    And I should see a message "Session expired due to inactivity"
    And I should be required to log in again
