
# 🔍 BDD-Code Analysis Report

## 📊 Summary
- **BDD Scenarios Found**: 16
- **Code Functions Found**: 43
- **Missing Code Issues**: 0
- **Missing BDD Issues**: 36

## ❌ Missing Code for BDD Scenarios
✅ All BDD scenarios have corresponding code

## ❌ Missing BDD Scenarios for Code

### bootstrap
- **File**: src/main.ts
- **Type**: method
- **Keywords**: bootstrap
- **Issue**: No corresponding BDD scenario found


### getHello
- **File**: src/app.service.ts
- **Type**: method
- **Keywords**: gethello
- **Issue**: No corresponding BDD scenario found


### getHello
- **File**: src/app.controller.ts
- **Type**: method
- **Keywords**: gethello
- **Issue**: No corresponding BDD scenario found


### createTicket
- **File**: src/modules/support/support.service.ts
- **Type**: method
- **Keywords**: createticket
- **Issue**: No corresponding BDD scenario found


### findAllTickets
- **File**: src/modules/support/support.service.ts
- **Type**: method
- **Keywords**: findalltickets
- **Issue**: No corresponding BDD scenario found


### findTicketById
- **File**: src/modules/support/support.service.ts
- **Type**: method
- **Keywords**: findticketbyid
- **Issue**: No corresponding BDD scenario found


### if
- **File**: src/modules/support/support.service.ts
- **Type**: method
- **Keywords**: 
- **Issue**: No corresponding BDD scenario found


### updateTicket
- **File**: src/modules/support/support.service.ts
- **Type**: method
- **Keywords**: updateticket
- **Issue**: No corresponding BDD scenario found


### deleteTicket
- **File**: src/modules/support/support.service.ts
- **Type**: method
- **Keywords**: deleteticket
- **Issue**: No corresponding BDD scenario found


### if
- **File**: src/modules/support/support.service.ts
- **Type**: method
- **Keywords**: 
- **Issue**: No corresponding BDD scenario found


### getTicketsByStatus
- **File**: src/modules/support/support.service.ts
- **Type**: method
- **Keywords**: getticketsbystatus
- **Issue**: No corresponding BDD scenario found


### if
- **File**: src/modules/support/support.controller.ts
- **Type**: method
- **Keywords**: 
- **Issue**: No corresponding BDD scenario found


### getSupportContact
- **File**: src/modules/support/support.controller.ts
- **Type**: method
- **Keywords**: getsupportcontact
- **Issue**: No corresponding BDD scenario found


### tickets
- **File**: src/modules/support/support.controller.ts
- **Type**: endpoint
- **Keywords**: tickets
- **Issue**: No corresponding BDD scenario found


### tickets
- **File**: src/modules/support/support.controller.ts
- **Type**: endpoint
- **Keywords**: tickets
- **Issue**: No corresponding BDD scenario found


### tickets/:id
- **File**: src/modules/support/support.controller.ts
- **Type**: endpoint
- **Keywords**: tickets
- **Issue**: No corresponding BDD scenario found


### tickets/:id
- **File**: src/modules/support/support.controller.ts
- **Type**: endpoint
- **Keywords**: tickets
- **Issue**: No corresponding BDD scenario found


### tickets/:id
- **File**: src/modules/support/support.controller.ts
- **Type**: endpoint
- **Keywords**: tickets
- **Issue**: No corresponding BDD scenario found


### validateAdmin
- **File**: src/modules/admin/admin.service.ts
- **Type**: method
- **Keywords**: validateadmin
- **Issue**: No corresponding BDD scenario found


### if
- **File**: src/modules/admin/admin.service.ts
- **Type**: method
- **Keywords**: 
- **Issue**: No corresponding BDD scenario found


### if
- **File**: src/modules/admin/admin.service.ts
- **Type**: method
- **Keywords**: 
- **Issue**: No corresponding BDD scenario found


### if
- **File**: src/modules/admin/admin.service.ts
- **Type**: method
- **Keywords**: 
- **Issue**: No corresponding BDD scenario found


### if
- **File**: src/modules/admin/admin.service.ts
- **Type**: method
- **Keywords**: 
- **Issue**: No corresponding BDD scenario found


### catch
- **File**: src/modules/admin/admin.service.ts
- **Type**: method
- **Keywords**: catch
- **Issue**: No corresponding BDD scenario found


### if
- **File**: src/modules/admin/admin.service.ts
- **Type**: method
- **Keywords**: 
- **Issue**: No corresponding BDD scenario found


### requestPasswordReset
- **File**: src/modules/admin/admin.service.ts
- **Type**: method
- **Keywords**: requestpasswordreset
- **Issue**: No corresponding BDD scenario found


### if
- **File**: src/modules/admin/admin.service.ts
- **Type**: method
- **Keywords**: 
- **Issue**: No corresponding BDD scenario found


### resetPassword
- **File**: src/modules/admin/admin.service.ts
- **Type**: method
- **Keywords**: resetpassword
- **Issue**: No corresponding BDD scenario found


### findByEmail
- **File**: src/modules/admin/admin.service.ts
- **Type**: method
- **Keywords**: findbyemail
- **Issue**: No corresponding BDD scenario found


### generateAccessToken
- **File**: src/modules/admin/admin.service.ts
- **Type**: method
- **Keywords**: generateaccesstoken
- **Issue**: No corresponding BDD scenario found


### getDashboard
- **File**: src/modules/admin/admin.controller.ts
- **Type**: method
- **Keywords**: getdashboard
- **Issue**: No corresponding BDD scenario found


### if
- **File**: src/database/database.config.ts
- **Type**: method
- **Keywords**: 
- **Issue**: No corresponding BDD scenario found


### up
- **File**: src/database/migration/1758628725891-add_validations_to_admin_support_eneties.ts
- **Type**: method
- **Keywords**: 
- **Issue**: No corresponding BDD scenario found


### down
- **File**: src/database/migration/1758628725891-add_validations_to_admin_support_eneties.ts
- **Type**: method
- **Keywords**: down
- **Issue**: No corresponding BDD scenario found


### up
- **File**: src/database/migration/1758628560542-admin_support_eneties.ts
- **Type**: method
- **Keywords**: 
- **Issue**: No corresponding BDD scenario found


### down
- **File**: src/database/migration/1758628560542-admin_support_eneties.ts
- **Type**: method
- **Keywords**: down
- **Issue**: No corresponding BDD scenario found


## 📋 BDD Scenarios Analysis

### 1. Successful admin login with valid credentials
- **Type**: feature-file
- **File**: BDD feature file
- **Steps**: 8
- **Keywords**: successful, admin, login, valid, credentials
- **Status**: ✅ Has Code


### 2. Successful admin login with "Remember Me" option
- **Type**: feature-file
- **File**: BDD feature file
- **Steps**: 9
- **Keywords**: successful, admin, login, remember, option
- **Status**: ✅ Has Code


### 3. Login failure with invalid email
- **Type**: feature-file
- **File**: BDD feature file
- **Steps**: 7
- **Keywords**: login, failure, invalid, email
- **Status**: ✅ Has Code


### 4. Login failure with unregistered email
- **Type**: feature-file
- **File**: BDD feature file
- **Steps**: 7
- **Keywords**: login, failure, unregistered, email
- **Status**: ✅ Has Code


### 5. Login failure with incorrect password
- **Type**: feature-file
- **File**: BDD feature file
- **Steps**: 7
- **Keywords**: login, failure, incorrect, password
- **Status**: ✅ Has Code


### 6. Admin requests password reset
- **Type**: feature-file
- **File**: BDD feature file
- **Steps**: 6
- **Keywords**: admin, requests, password, reset
- **Status**: ✅ Has Code


### 7. Admin accesses support for login difficulties
- **Type**: feature-file
- **File**: BDD feature file
- **Steps**: 4
- **Keywords**: admin, accesses, support, login, difficulties
- **Status**: ✅ Has Code


### 8. Admin cannot sign up - only login with existing credentials
- **Type**: feature-file
- **File**: BDD feature file
- **Steps**: 5
- **Keywords**: admin, cannot, sign, only, login, existing, credentials
- **Status**: ✅ Has Code


### 9. Successful admin login with valid credentials
- **Type**: jest-cucumber
- **File**: test/jest-cucumber/admin-login.jest-cucumber.spec.ts
- **Steps**: 0
- **Keywords**: successful, admin, login, valid, credentials
- **Status**: ✅ Has Code


### 10. Successful admin login with "Remember Me" option
- **Type**: jest-cucumber
- **File**: test/jest-cucumber/admin-login.jest-cucumber.spec.ts
- **Steps**: 0
- **Keywords**: successful, admin, login, remember, option
- **Status**: ✅ Has Code


### 11. Login failure with invalid email
- **Type**: jest-cucumber
- **File**: test/jest-cucumber/admin-login.jest-cucumber.spec.ts
- **Steps**: 0
- **Keywords**: login, failure, invalid, email
- **Status**: ✅ Has Code


### 12. Login failure with unregistered email
- **Type**: jest-cucumber
- **File**: test/jest-cucumber/admin-login.jest-cucumber.spec.ts
- **Steps**: 0
- **Keywords**: login, failure, unregistered, email
- **Status**: ✅ Has Code


### 13. Login failure with incorrect password
- **Type**: jest-cucumber
- **File**: test/jest-cucumber/admin-login.jest-cucumber.spec.ts
- **Steps**: 0
- **Keywords**: login, failure, incorrect, password
- **Status**: ✅ Has Code


### 14. Admin requests password reset
- **Type**: jest-cucumber
- **File**: test/jest-cucumber/admin-login.jest-cucumber.spec.ts
- **Steps**: 0
- **Keywords**: admin, requests, password, reset
- **Status**: ✅ Has Code


### 15. Admin accesses support for login difficulties
- **Type**: jest-cucumber
- **File**: test/jest-cucumber/admin-login.jest-cucumber.spec.ts
- **Steps**: 0
- **Keywords**: admin, accesses, support, login, difficulties
- **Status**: ✅ Has Code


### 16. Admin cannot sign up - only login with existing credentials
- **Type**: jest-cucumber
- **File**: test/jest-cucumber/admin-login.jest-cucumber.spec.ts
- **Steps**: 0
- **Keywords**: admin, cannot, sign, only, login, existing, credentials
- **Status**: ✅ Has Code


## 🔧 Code Functions Analysis

### src/main.ts

- **bootstrap** (function)
  - Status: ❌ Missing BDD

- **bootstrap** (method)
  - Status: ❌ Missing BDD



### src/app.service.ts

- **getHello** (method)
  - Status: ❌ Missing BDD



### src/app.controller.ts

- **getHello** (method)
  - Status: ❌ Missing BDD



### src/modules/support/support.service.ts

- **createTicket** (method)
  - Status: ❌ Missing BDD

- **findAllTickets** (method)
  - Status: ❌ Missing BDD

- **findTicketById** (method)
  - Status: ❌ Missing BDD

- **if** (method)
  - Status: ❌ Missing BDD

- **updateTicket** (method)
  - Status: ❌ Missing BDD

- **deleteTicket** (method)
  - Status: ❌ Missing BDD

- **if** (method)
  - Status: ❌ Missing BDD

- **getTicketsByStatus** (method)
  - Status: ❌ Missing BDD



### src/modules/support/support.controller.ts

- **if** (method)
  - Status: ❌ Missing BDD

- **getSupportContact** (method)
  - Status: ❌ Missing BDD

- **tickets** (endpoint)
  - Status: ❌ Missing BDD

- **tickets** (endpoint)
  - Status: ❌ Missing BDD

- **tickets/:id** (endpoint)
  - Status: ❌ Missing BDD

- **tickets/:id** (endpoint)
  - Status: ❌ Missing BDD

- **tickets/:id** (endpoint)
  - Status: ❌ Missing BDD

- **contact** (endpoint)
  - Status: ✅ Has BDD



### src/modules/admin/admin.service.ts

- **validateAdmin** (method)
  - Status: ❌ Missing BDD

- **if** (method)
  - Status: ❌ Missing BDD

- **if** (method)
  - Status: ❌ Missing BDD

- **if** (method)
  - Status: ❌ Missing BDD

- **login** (method)
  - Status: ✅ Has BDD

- **if** (method)
  - Status: ❌ Missing BDD

- **catch** (method)
  - Status: ❌ Missing BDD

- **if** (method)
  - Status: ❌ Missing BDD

- **requestPasswordReset** (method)
  - Status: ❌ Missing BDD

- **if** (method)
  - Status: ❌ Missing BDD

- **resetPassword** (method)
  - Status: ❌ Missing BDD

- **findByEmail** (method)
  - Status: ❌ Missing BDD

- **generateAccessToken** (method)
  - Status: ❌ Missing BDD



### src/modules/admin/admin.controller.ts

- **getDashboard** (method)
  - Status: ❌ Missing BDD

- **login** (endpoint)
  - Status: ✅ Has BDD

- **password-reset/request** (endpoint)
  - Status: ✅ Has BDD

- **password-reset/confirm** (endpoint)
  - Status: ✅ Has BDD

- **dashboard** (endpoint)
  - Status: ✅ Has BDD



### src/database/database.config.ts

- **if** (method)
  - Status: ❌ Missing BDD



### src/database/migration/1758628725891-add_validations_to_admin_support_eneties.ts

- **up** (method)
  - Status: ❌ Missing BDD

- **down** (method)
  - Status: ❌ Missing BDD



### src/database/migration/1758628560542-admin_support_eneties.ts

- **up** (method)
  - Status: ❌ Missing BDD

- **down** (method)
  - Status: ❌ Missing BDD



## 🎯 Recommendations



### Add Missing BDD Scenarios
- Add BDD scenario for: **bootstrap** in src/main.ts
- Add BDD scenario for: **getHello** in src/app.service.ts
- Add BDD scenario for: **getHello** in src/app.controller.ts
- Add BDD scenario for: **createTicket** in src/modules/support/support.service.ts
- Add BDD scenario for: **findAllTickets** in src/modules/support/support.service.ts
- Add BDD scenario for: **findTicketById** in src/modules/support/support.service.ts
- Add BDD scenario for: **if** in src/modules/support/support.service.ts
- Add BDD scenario for: **updateTicket** in src/modules/support/support.service.ts
- Add BDD scenario for: **deleteTicket** in src/modules/support/support.service.ts
- Add BDD scenario for: **if** in src/modules/support/support.service.ts
- Add BDD scenario for: **getTicketsByStatus** in src/modules/support/support.service.ts
- Add BDD scenario for: **if** in src/modules/support/support.controller.ts
- Add BDD scenario for: **getSupportContact** in src/modules/support/support.controller.ts
- Add BDD scenario for: **tickets** in src/modules/support/support.controller.ts
- Add BDD scenario for: **tickets** in src/modules/support/support.controller.ts
- Add BDD scenario for: **tickets/:id** in src/modules/support/support.controller.ts
- Add BDD scenario for: **tickets/:id** in src/modules/support/support.controller.ts
- Add BDD scenario for: **tickets/:id** in src/modules/support/support.controller.ts
- Add BDD scenario for: **validateAdmin** in src/modules/admin/admin.service.ts
- Add BDD scenario for: **if** in src/modules/admin/admin.service.ts
- Add BDD scenario for: **if** in src/modules/admin/admin.service.ts
- Add BDD scenario for: **if** in src/modules/admin/admin.service.ts
- Add BDD scenario for: **if** in src/modules/admin/admin.service.ts
- Add BDD scenario for: **catch** in src/modules/admin/admin.service.ts
- Add BDD scenario for: **if** in src/modules/admin/admin.service.ts
- Add BDD scenario for: **requestPasswordReset** in src/modules/admin/admin.service.ts
- Add BDD scenario for: **if** in src/modules/admin/admin.service.ts
- Add BDD scenario for: **resetPassword** in src/modules/admin/admin.service.ts
- Add BDD scenario for: **findByEmail** in src/modules/admin/admin.service.ts
- Add BDD scenario for: **generateAccessToken** in src/modules/admin/admin.service.ts
- Add BDD scenario for: **getDashboard** in src/modules/admin/admin.controller.ts
- Add BDD scenario for: **if** in src/database/database.config.ts
- Add BDD scenario for: **up** in src/database/migration/1758628725891-add_validations_to_admin_support_eneties.ts
- Add BDD scenario for: **down** in src/database/migration/1758628725891-add_validations_to_admin_support_eneties.ts
- Add BDD scenario for: **up** in src/database/migration/1758628560542-admin_support_eneties.ts
- Add BDD scenario for: **down** in src/database/migration/1758628560542-admin_support_eneties.ts


## 📈 Coverage Analysis
- **BDD Coverage**: 100% (16/16)
- **Code Coverage**: 16% (7/43)

---
*Generated on: 2025-09-26T06:21:39.257Z*
