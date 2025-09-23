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

# ===========================================
# 2.0 DASHBOARD FEATURE SCENARIOS
# ===========================================

  @dashboard @navigation
  Scenario: Admin sees complete navigation bar after login
    Given I am successfully logged in as an admin
    When I am on the dashboard page
    Then I should see a navigation bar with the following options:
      | Dashboard          |
      | All Properties     |
      | Estate Type        |
      | Offer Type         |
      | Town               |
      | Feature            |
      | Media Library      |
      | Property Listing Requests |
      | Users              |
      | Agent Requests     |
      | Analytics          |
      | Services           |
      | Popular Places     |
      | AI Chat Bot        |
      | Logout             |

  @dashboard @overview @stats
  Scenario: Admin sees high-level statistics on dashboard
    Given I am successfully logged in as an admin
    When I am on the dashboard page
    Then I should see the following statistics:
      | Total Properties                    |
      | Total Visitors                      |
      | Total Users                         |
      | Total Agents                        |
      | Pending Property Listing Requests  |
      | Pending Agent Upgrade Requests     |

# ===========================================
# 2.1.2 ANALYTICS - VISITOR DATA SCENARIOS
# ===========================================

  @analytics @visitor-data
  Scenario: Admin views visitor analytics data
    Given I am successfully logged in as an admin
    When I navigate to the Analytics section
    Then I should see visitor data including:
      | Total number of visitors (not just registered users) |
      | Location data from which cities/countries people are visiting |
      | Pages viewed most (which listings or sections get most attention) |
      | Time of visit / Peak hours during the day |
      | Daily/weekly/monthly breakdown (last 30 days) |

  @analytics @visitor-location
  Scenario: Admin views visitor location breakdown
    Given I am successfully logged in as an admin
    When I navigate to Analytics > Visitor Data
    Then I should see a breakdown of visitors by:
      | City    |
      | Country |
      | Region  |
    And I should see the number of visitors from each location

  @analytics @visitor-pages
  Scenario: Admin views most viewed pages analytics
    Given I am successfully logged in as an admin
    When I navigate to Analytics > Visitor Data
    Then I should see a list of most viewed pages
    And I should see the number of views for each page
    And I should see which property listings get the most attention

  @analytics @visitor-peak-hours
  Scenario: Admin views visitor peak hours analytics
    Given I am successfully logged in as an admin
    When I navigate to Analytics > Visitor Data
    Then I should see peak hours data including:
      | Morning hours (6 AM - 12 PM)    |
      | Afternoon hours (12 PM - 6 PM)  |
      | Evening hours (6 PM - 12 AM)    |
      | Night hours (12 AM - 6 AM)      |
    And I should see daily/weekly/monthly breakdowns

# ===========================================
# 2.1.2 ANALYTICS - USER DATA SCENARIOS
# ===========================================

  @analytics @user-data
  Scenario: Admin views user analytics data
    Given I am successfully logged in as an admin
    When I navigate to Analytics > User Data
    Then I should see user data including:
      | Total registered users |
      | Normal Users vs. Agents split |
      | User growth trend over time (signups daily/weekly/monthly) |
      | Agent upgrade requests pending vs. approved |
      | Active users (those signing in and listing properties) |

  @analytics @user-growth
  Scenario: Admin views user growth trends
    Given I am successfully logged in as an admin
    When I navigate to Analytics > User Data
    Then I should see user growth charts showing:
      | Daily signups for the last 30 days |
      | Weekly signups for the last 12 weeks |
      | Monthly signups for the last 12 months |
    And I should see the growth trend over time

  @analytics @user-types
  Scenario: Admin views user type breakdown
    Given I am successfully logged in as an admin
    When I navigate to Analytics > User Data
    Then I should see the breakdown of:
      | Normal Users count and percentage |
      | Agents count and percentage |
      | Pending Agent upgrade requests |
      | Approved Agent upgrade requests |

  @analytics @active-users
  Scenario: Admin views active user statistics
    Given I am successfully logged in as an admin
    When I navigate to Analytics > User Data
    Then I should see active user data including:
      | Users who signed in within the last 24 hours |
      | Users who listed properties within the last 7 days |
      | Users who are currently online |

# ===========================================
# 2.1.2 ANALYTICS - PROPERTY DATA SCENARIOS
# ===========================================

  @analytics @property-data
  Scenario: Admin views property analytics data
    Given I am successfully logged in as an admin
    When I navigate to Analytics > Property Data
    Then I should see property data including:
      | Total properties listed |
      | Property trends (how many listed each week/month) |
      | Status breakdown (Approved / Pending / Archived) |
      | Most viewed properties (popularity ranking) |

  @analytics @property-trends
  Scenario: Admin views property listing trends
    Given I am successfully logged in as an admin
    When I navigate to Analytics > Property Data
    Then I should see property trend charts showing:
      | Properties listed per week for the last 12 weeks |
      | Properties listed per month for the last 12 months |
      | Property listing growth rate |

  @analytics @property-status
  Scenario: Admin views property status breakdown
    Given I am successfully logged in as an admin
    When I navigate to Analytics > Property Data
    Then I should see property status breakdown:
      | Approved properties count and percentage |
      | Pending properties count and percentage |
      | Archived properties count and percentage |

  @analytics @property-popularity
  Scenario: Admin views most popular properties
    Given I am successfully logged in as an admin
    When I navigate to Analytics > Property Data
    Then I should see a list of most viewed properties
    And I should see the view count for each property
    And I should see the popularity ranking

# ===========================================
# 2.1.2 ANALYTICS - AGENT ACTIVITY SCENARIOS
# ===========================================

  @analytics @agent-activity
  Scenario: Admin views agent activity analytics
    Given I am successfully logged in as an admin
    When I navigate to Analytics > Agent Activity
    Then I should see agent activity data including:
      | Top active agents (by number of listings) |
      | Agent leaderboard (total listings, last activity) |
      | Contribution split (% of listings from Agents vs. Normal Users) |

  @analytics @agent-leaderboard
  Scenario: Admin views agent leaderboard
    Given I am successfully logged in as an admin
    When I navigate to Analytics > Agent Activity
    Then I should see an agent leaderboard with:
      | Agent name |
      | Total listings count |
      | Last activity date |
      | Ranking position |

  @analytics @agent-contribution
  Scenario: Admin views agent vs user contribution split
    Given I am successfully logged in as an admin
    When I navigate to Analytics > Agent Activity
    Then I should see contribution breakdown:
      | Percentage of listings from Agents |
      | Percentage of listings from Normal Users |
      | Total count from each user type |

# ===========================================
# 2.1.4 VISITOR PEAK TIMES GRAPH SCENARIOS
# ===========================================

  @dashboard @graph @peak-times
  Scenario: Admin views visitor peak times graph
    Given I am successfully logged in as an admin
    When I am on the dashboard page
    Then I should see a graph showing visitor peak times
    And the graph should display:
      | Daily breakdown (yesterday, day before, etc.) |
      | Weekly breakdown |
      | Monthly breakdown (last 30 days) |
      | Specific time of day when visitors are most active |

  @dashboard @graph @daily-breakdown
  Scenario: Admin views daily visitor breakdown
    Given I am successfully logged in as an admin
    When I am on the dashboard page
    And I select "Daily" view for the peak times graph
    Then I should see visitor data for each day
    And I should see the time of day when most visitors are active

  @dashboard @graph @weekly-breakdown
  Scenario: Admin views weekly visitor breakdown
    Given I am successfully logged in as an admin
    When I am on the dashboard page
    And I select "Weekly" view for the peak times graph
    Then I should see visitor data for each week
    And I should see which days of the week are most active

  @dashboard @graph @monthly-breakdown
  Scenario: Admin views monthly visitor breakdown
    Given I am successfully logged in as an admin
    When I am on the dashboard page
    And I select "Monthly" view for the peak times graph
    Then I should see visitor data for the last 30 days
    And I should see the overall monthly trend

# ===========================================
# 2.1.5 RECENT ACTIVITIES FEED SCENARIOS
# ===========================================

  @dashboard @activities @feed
  Scenario: Admin views recent activities feed
    Given I am successfully logged in as an admin
    When I am on the dashboard page
    Then I should see a recent activities feed showing:
      | New user signups |
      | New agent requests |
      | New property listing requests |
    And I should see 4-5 activities displayed
    And I should see a scroll bar to view more activities

  @dashboard @activities @scroll
  Scenario: Admin scrolls through recent activities
    Given I am successfully logged in as an admin
    And I am on the dashboard page
    And I can see the recent activities feed
    When I scroll down in the activities feed
    Then I should see additional activities
    And I should be able to scroll through all recent activities

  @dashboard @activities @real-time
  Scenario: Admin sees real-time activity updates
    Given I am successfully logged in as an admin
    And I am on the dashboard page
    When a new user signs up
    Or a new agent request is submitted
    Or a new property listing request is submitted
    Then I should see the new activity appear in the feed
    And the activity should be timestamped

# ===========================================
# 2.1.6 RECENT PROPERTY LISTINGS TABLE SCENARIOS
# ===========================================

  @dashboard @property-table @recent-listings
  Scenario: Admin views recent property listings table
    Given I am successfully logged in as an admin
    When I am on the dashboard page
    Then I should see a recent property listings table with columns:
      | Property Title |
      | Submitted By (User/Agent) |
      | Email |
      | Location |
      | Price |
      | Date Submitted |
      | Status |
      | View (icon) |
      | Approve (✔️) - Button |
      | Decline (✖️) - Button |

  @dashboard @property-table @view-all
  Scenario: Admin clicks "View All" button for property listings
    Given I am successfully logged in as an admin
    And I am on the dashboard page
    And I can see the recent property listings table
    When I click the "View All" button
    Then I should be redirected to the full property management screen
    And I should see all property listings, not just recent ones

  @dashboard @property-table @approve-property
  Scenario: Admin approves a property listing from dashboard
    Given I am successfully logged in as an admin
    And I am on the dashboard page
    And I can see a property listing with "Pending" status
    When I click the "Approve (✔️)" button for that property
    Then the property status should change to "Approved"
    And I should see a success message
    And the property should be updated in the system

  @dashboard @property-table @decline-property
  Scenario: Admin declines a property listing from dashboard
    Given I am successfully logged in as an admin
    And I am on the dashboard page
    And I can see a property listing with "Pending" status
    When I click the "Decline (✖️)" button for that property
    Then the property status should change to "Declined"
    And I should see a confirmation message
    And the property should be updated in the system

  @dashboard @property-table @view-property
  Scenario: Admin views property details from dashboard
    Given I am successfully logged in as an admin
    And I am on the dashboard page
    And I can see a property listing in the table
    When I click the "View" icon for that property
    Then I should see the detailed property information
    And I should be able to see all property details
    And I should be able to return to the dashboard

# ===========================================
# ERROR HANDLING AND EDGE CASES
# ===========================================

  @error-handling @session-timeout
  Scenario: Admin session expires during dashboard usage
    Given I am successfully logged in as an admin
    And I am using the dashboard
    When my session expires due to inactivity
    Then I should be redirected to the login page
    And I should see a message "Session expired, please login again"
    And I should not be able to access dashboard features

  @error-handling @network-error
  Scenario: Admin experiences network error while using dashboard
    Given I am successfully logged in as an admin
    And I am on the dashboard page
    When there is a network connectivity issue
    Then I should see an error message "Network error, please check your connection"
    And I should be able to retry the operation
    And the dashboard should recover when connectivity is restored

  @error-handling @data-loading
  Scenario: Admin sees loading states while data is being fetched
    Given I am successfully logged in as an admin
    When I navigate to the dashboard page
    And the dashboard data is still loading
    Then I should see loading indicators
    And I should see "Loading..." messages for each section
    And the data should appear once loading is complete

# ===========================================
# PERFORMANCE AND USABILITY
# ===========================================

  @performance @dashboard-loading
  Scenario: Dashboard loads within acceptable time
    Given I am successfully logged in as an admin
    When I navigate to the dashboard page
    Then the dashboard should load within 3 seconds
    And all statistics should be displayed
    And all charts and graphs should be rendered

  @usability @responsive-design
  Scenario: Dashboard is responsive on different screen sizes
    Given I am successfully logged in as an admin
    When I view the dashboard on different screen sizes:
      | Desktop (1920x1080) |
      | Tablet (768x1024)   |
      | Mobile (375x667)    |
    Then the dashboard should be properly responsive
    And all elements should be visible and accessible
    And the layout should adapt to the screen size

  @usability @accessibility
  Scenario: Dashboard is accessible to users with disabilities
    Given I am successfully logged in as an admin
    When I am on the dashboard page
    Then the dashboard should have:
      | Proper heading structure (h1, h2, h3) |
      | Alt text for all images and icons |
      | Keyboard navigation support |
      | Screen reader compatibility |
      | High contrast color schemes |
