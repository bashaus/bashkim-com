Feature: Cookies Notice

  Background:
    Given the user is browsing in the en locale

  Scenario: Cookies notice appears only once
    Then the user should see a toast with the heading "This website uses cookies"

  Scenario: Accepting the cookies notice hides it after reload
    Then the user should see a toast with the heading "This website uses cookies"
    When the user closes the toast with the heading "This website uses cookies"
    And the user reloads the page
    Then the user should not see a toast with the heading "This website uses cookies"
