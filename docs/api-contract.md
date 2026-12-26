# API Contract

Version: 1.0  
Base URL (dev): `http://localhost:4000`  
Base URL (prod): `https://api.studiolumen.example`

All endpoints accept and return JSON.

---

## 1. Contact Form

**`POST /api/contact`**

Submit a contact form enquiry.

### Request Body

```json
{
  "name": "Neha Sharma",
  "email": "neha@example.com",
  "message": "I'd like to discuss a branding project.",
  "website": ""
}

Field	Type	Required	Rules
name	string	yes	2–100 chars
email	string	yes	valid email
message	string	yes	10–2000 chars
website	string	no	honeypot field — must be empty. If filled → reject as spam

Success Response — 200 OK
json
{
  "ok": true,
  "id": "c_8f3a2b1e",
  "message": "Thanks, we'll be in touch."
}
Validation Error — 400 Bad Request
json
{
  "ok": false,
  "error": "VALIDATION_FAILED",
  "fields": {
    "email": "Must be a valid email"
  }
}
Server Error — 500 Internal Server Error
json
{
  "ok": false,
  "error": "SERVER_ERROR",
  "message": "Could not send email. Try again later."
}