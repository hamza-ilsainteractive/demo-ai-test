# BAGIM.AZ Admin Portal - Frontend Integration API Documentation

## 🎯 **Project Overview**
**BAGIM.AZ Admin Portal** - Property Management System with Admin Authentication and Support Management

**Base URL**: `http://localhost:3000`  
**API Documentation**: `http://localhost:3000/api` (Swagger UI)

---

## 🔐 **Authentication System**

### **1. Admin Login**
- **Route**: `POST /admin/login`
- **Purpose**: Authenticate admin user with email and password
- **Payload**:
```json
{
  "email": "admin@bagim.az",
  "password": "admin123",
  "rememberMe": false
}
```
- **Response (Success - 200)**:
```json
{
  "admin": {
    "id": 1,
    "email": "admin@bagim.az",
    "firstName": "John",
    "lastName": "Doe",
    "isActive": true,
    "isSuperAdmin": false,
    "lastLoginAt": "2024-01-15T10:30:00Z",
    "createdAt": "2024-01-01T00:00:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  },
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "expiresIn": 86400
}
```
- **Response (Error - 401)**:
```json
{
  "statusCode": 401,
  "message": "Email not registered",
  "error": "Unauthorized"
}
```

### **2. Password Reset Request**
- **Route**: `POST /admin/password-reset/request`
- **Purpose**: Send password reset email to admin user
- **Payload**:
```json
{
  "email": "admin@bagim.az"
}
```
- **Response (Success - 200)**:
```json
{
  "message": "Password reset email sent"
}
```
- **Response (Error - 404)**:
```json
{
  "statusCode": 404,
  "message": "Email not registered",
  "error": "Not Found"
}
```

### **3. Password Reset Confirmation**
- **Route**: `POST /admin/password-reset/confirm`
- **Purpose**: Reset admin password using reset token
- **Payload**:
```json
{
  "email": "admin@bagim.az",
  "token": "abc123def456ghi789",
  "newPassword": "newPassword123"
}
```
- **Response (Success - 200)**:
```json
{
  "message": "Password reset successfully"
}
```
- **Response (Error - 400)**:
```json
{
  "statusCode": 400,
  "message": "Invalid or expired reset token",
  "error": "Bad Request"
}
```

### **4. Admin Dashboard**
- **Route**: `GET /admin/dashboard`
- **Purpose**: Get admin dashboard statistics and overview data
- **Headers**: `Authorization: Bearer <accessToken>`
- **Response (Success - 200)**:
```json
{
  "message": "Admin dashboard data",
  "data": {
    "totalUsers": 0,
    "totalProperties": 0,
    "totalRevenue": 0,
    "recentActivity": []
  }
}
```

---

## 🎫 **Support Ticket System**

### **1. Create Support Ticket**
- **Route**: `POST /support/tickets`
- **Purpose**: Create a new support ticket for admin assistance
- **Payload**:
```json
{
  "email": "user@example.com",
  "subject": "Login issues with admin portal",
  "message": "I am unable to login to the admin portal. Getting error message...",
  "priority": "medium"
}
```
- **Response (Success - 201)**:
```json
{
  "id": 1,
  "email": "user@example.com",
  "subject": "Login issues with admin portal",
  "message": "I am unable to login to the admin portal. Getting error message...",
  "status": "open",
  "priority": "medium",
  "adminResponse": null,
  "assignedTo": null,
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```

### **2. Get All Support Tickets**
- **Route**: `GET /support/tickets`
- **Purpose**: Retrieve all support tickets with optional status filtering
- **Query Parameters**: 
  - `status` (optional): `open`, `in_progress`, `resolved`, `closed`
- **Response (Success - 200)**:
```json
[
  {
    "id": 1,
    "email": "user@example.com",
    "subject": "Login issues with admin portal",
    "message": "I am unable to login to the admin portal...",
    "status": "open",
    "priority": "medium",
    "adminResponse": null,
    "assignedTo": null,
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  }
]
```

### **3. Get Support Ticket by ID**
- **Route**: `GET /support/tickets/:id`
- **Purpose**: Retrieve a specific support ticket by its ID
- **Response (Success - 200)**:
```json
{
  "id": 1,
  "email": "user@example.com",
  "subject": "Login issues with admin portal",
  "message": "I am unable to login to the admin portal...",
  "status": "open",
  "priority": "medium",
  "adminResponse": null,
  "assignedTo": null,
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```

### **4. Update Support Ticket**
- **Route**: `PATCH /support/tickets/:id`
- **Purpose**: Update a support ticket (admin response, status, assignment)
- **Payload**:
```json
{
  "status": "in_progress",
  "adminResponse": "We have identified the issue and are working on a fix...",
  "assignedTo": "admin@bagim.az"
}
```
- **Response (Success - 200)**:
```json
{
  "id": 1,
  "email": "user@example.com",
  "subject": "Login issues with admin portal",
  "message": "I am unable to login to the admin portal...",
  "status": "in_progress",
  "priority": "medium",
  "adminResponse": "We have identified the issue and are working on a fix...",
  "assignedTo": "admin@bagim.az",
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```

### **5. Delete Support Ticket**
- **Route**: `DELETE /support/tickets/:id`
- **Purpose**: Delete a support ticket permanently
- **Response (Success - 200)**:
```json
{
  "message": "Support ticket deleted successfully"
}
```

### **6. Get Support Contact Information**
- **Route**: `GET /support/contact`
- **Purpose**: Retrieve support contact details for admin assistance
- **Response (Success - 200)**:
```json
{
  "message": "Support contact information",
  "contactInfo": {
    "email": "support@bagim.az",
    "phone": "+994 XX XXX XX XX",
    "hours": "Monday - Friday, 9:00 AM - 6:00 PM",
    "address": "Baku, Azerbaijan"
  }
}
```

---

## 🔧 **Validation Rules**

### **Admin Login Validation**
- **email**: Valid email format, 5-255 characters
- **password**: String, minimum 8 characters
- **rememberMe**: Optional boolean

### **Support Ticket Validation**
- **email**: Valid email format, 5-255 characters
- **subject**: String, 5-200 characters
- **message**: String, 10-5000 characters
- **priority**: Enum - `low`, `medium`, `high`, `urgent`
- **status**: Enum - `open`, `in_progress`, `resolved`, `closed`

---

## 🚨 **Error Responses**

### **Common Error Formats**
```json
{
  "statusCode": 400,
  "message": "Validation failed",
  "error": "Bad Request",
  "details": [
    {
      "property": "email",
      "constraints": {
        "isEmail": "Please provide a valid email address"
      }
    }
  ]
}
```

### **Authentication Errors**
- **401 Unauthorized**: Invalid credentials, expired token
- **403 Forbidden**: Insufficient permissions
- **404 Not Found**: Resource not found

---

## 🎯 **Frontend Integration Guidelines**

### **1. Authentication Flow**
1. **Login**: POST to `/admin/login` with credentials
2. **Store Token**: Save `accessToken` from response
3. **Use Token**: Include `Authorization: Bearer <token>` in headers
4. **Handle Expiry**: Implement token refresh logic

### **2. Support Ticket Management**
1. **Create Ticket**: POST to `/support/tickets`
2. **List Tickets**: GET `/support/tickets` with optional status filter
3. **Update Ticket**: PATCH `/support/tickets/:id`
4. **Delete Ticket**: DELETE `/support/tickets/:id`

### **3. Error Handling**
- **Validation Errors**: Display field-specific error messages
- **Network Errors**: Implement retry logic
- **Authentication Errors**: Redirect to login page

### **4. State Management**
- **Admin State**: Store admin user info and token
- **Tickets State**: Manage support tickets list and filters
- **UI State**: Loading states, error states, success messages

---

## 🚀 **Quick Start for Frontend**

### **1. Base Configuration**
```javascript
const API_BASE_URL = 'http://localhost:3000';
const API_ENDPOINTS = {
  login: '/admin/login',
  dashboard: '/admin/dashboard',
  supportTickets: '/support/tickets',
  supportContact: '/support/contact'
};
```

### **2. Authentication Helper**
```javascript
const getAuthHeaders = () => ({
  'Authorization': `Bearer ${localStorage.getItem('accessToken')}`,
  'Content-Type': 'application/json'
});
```

### **3. API Service Example**
```javascript
class AdminAPI {
  async login(credentials) {
    const response = await fetch(`${API_BASE_URL}/admin/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials)
    });
    return response.json();
  }
  
  async getDashboard() {
    const response = await fetch(`${API_BASE_URL}/admin/dashboard`, {
      headers: getAuthHeaders()
    });
    return response.json();
  }
}
```

---

## 📋 **Complete API Summary**

| Method | Endpoint | Purpose | Auth Required |
|--------|----------|---------|---------------|
| POST | `/admin/login` | Admin authentication | No |
| POST | `/admin/password-reset/request` | Request password reset | No |
| POST | `/admin/password-reset/confirm` | Confirm password reset | No |
| GET | `/admin/dashboard` | Get dashboard data | Yes |
| POST | `/support/tickets` | Create support ticket | No |
| GET | `/support/tickets` | List all tickets | No |
| GET | `/support/tickets/:id` | Get ticket by ID | No |
| PATCH | `/support/tickets/:id` | Update ticket | No |
| DELETE | `/support/tickets/:id` | Delete ticket | No |
| GET | `/support/contact` | Get contact info | No |

---

## 🎉 **Ready for Integration**

This API documentation provides everything needed for frontend integration:
- ✅ **Complete endpoint specifications**
- ✅ **Request/response examples**
- ✅ **Validation rules**
- ✅ **Error handling**
- ✅ **Authentication flow**
- ✅ **State management guidance**

The frontend team can now implement the complete BAGIM.AZ Admin Portal interface! 🚀
