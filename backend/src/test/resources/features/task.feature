Feature: Task Management

  Scenario: Create a task
    Given an authenticated user
    When the user creates a task
    Then the task should be saved successfully

  Scenario: Get all tasks
    Given an authenticated user with existing tasks
    When the user requests all tasks
    Then all user tasks should be returned

  Scenario: Update a task
    Given an existing task
    When the user updates the task
    Then the task should be updated successfully

  Scenario: Delete a task
    Given an existing task
    When the user deletes the task
    Then the task should be removed successfully

  Scenario: Filter tasks by status
    Given an authenticated user
    When the user filters tasks by status
    Then only tasks with that status should be returned

  Scenario: Filter tasks by priority
    Given an authenticated user
    When the user filters tasks by priority
    Then only tasks with that priority should be returned