# CipherSchools 

##  Project Overview

This is a full-stack SQL learning platform where users can:

- View SQL assignments
- Write and execute SELECT queries
- View results dynamically in a table
- Generate AI-powered conceptual hints using Gemini API
- Experience a responsive, mobile-friendly UI

The system is designed to simulate a real-world SQL practice environment with secure query validation and clear data flow.



##  Features

- Assignment listing and selection
- Monaco SQL editor integration
- Execute SELECT queries
- Dynamic result table rendering
- AI-powered hint generation (Gemini)
- Secure query validation (only SELECT allowed)
- Proper error handling
- Responsive UI using SCSS



## 🛠Tech Stack

### Frontend
- React (Vite)
- SCSS (Modular structure using @use)
- Monaco Editor
- Axios

### Backend
- Node.js
- Express.js
- PostgreSQL

### AI Integration
- Google Gemini API
- Controlled prompt engineering (conceptual hints only)



##  Data Flow Architecture

### Query Execution Flow

User clicks **"Execute Query"**  
→ React captures query from Monaco Editor  
→ Axios POST request to `/execute`  
→ Express route validates query  
→ PostgreSQL executes SELECT query  
→ Result returned as JSON  
→ React updates state  
→ Results rendered in table  

### Hint Generation Flow

User clicks **"Get Hint"**  
→ Axios POST request to `/hint`  
→ Backend retrieves assignment details  
→ Prompt sent to Gemini API  
→ Gemini returns conceptual hint  
→ Hint sent to frontend  
→ React updates state  
→ Hint displayed in UI  


##  Security Measures

- Only SELECT statements are allowed
- Dangerous SQL keywords (DROP, DELETE, UPDATE, etc.) are blocked
- Proper backend validation before query execution



