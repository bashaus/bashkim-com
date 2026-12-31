Feature: Cookies Notice

  Background:
    Given the user is browsing in the en locale

  Scenario: Cookies notice appears only once
    Then the cookies notice should appear once

  Scenario: Accepting the cookies notice hides it after reload
    Then the user should see the text "This website uses cookies"
    When the user closes the cookies notice
    And the user reloads the page
    Then the user should not see the text "This website uses cookies"
