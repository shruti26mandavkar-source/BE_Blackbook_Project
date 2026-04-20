🧠 FieldWisdom — Functional Flow & Role-Based Structure

🔐 1. Authentication & Access

Pages Common for Both (Technician & Junior Technician)

1. Sign-Up / Registration Page
   Register using Email / Mobile / Employee ID.
   Role selection: Technician (Expert) or Junior Technician (Fresher).
   Language selection for multilingual support.

2. Login Page
   Secure JWT-based login (username/password).
   Redirects to role-based dashboards.

3. Forgot Password / Change Password Page
   OTP or email verification for password reset.

---

🧭 2. Dashboard (After Login)

Common Elements (Visible to both)

Personalized Welcome Section with name, role, and profile photo.

Knowledge Summary Cards (showing number of contributions, queries solved, feedback stats).

Real-Time Assistance Shortcut Button.

Multilingual Chatbot (Top-right Corner) – Voice/text input, supports regional languages.

Emergency / Immediate Help Button (Footer) – Instantly request help or connect with available experts.

---

👨‍🔧 TECHNICIAN (EXPERT) DASHBOARD & FEATURES

Pages / Modules

1. Knowledge Contribution Page
   Add knowledge in multiple formats: 📝 Text descriptions / procedures 🖼️ Images / annotated photos 📄 PDF or File uploads
   Categorize knowledge by domain (Mechanical, Electrical, etc.).
   Add tags and keywords for semantic search indexing.

2. Knowledge Review Page
   View pending submissions from junior technicians.
   Approve / Edit / Merge with existing knowledge base.
   Add expert notes or corrections.

3. Feedback Analysis Page
   See how juniors rate your knowledge contributions (Positive/Negative/Suggestions).
   View question-answer loops and frequently asked queries.
   Improve or refine knowledge items based on feedback.

4. Real-Time Assistance Page
   View help requests raised by juniors.
   Respond in real-time via: Text Chat Audio/Video Call (optional feature) Screen or image annotation
   Mark issues as resolved.

5. Analytics & Reports Page (For Experts/Supervisors)
   Grafana-based visualization: Usage statistics Queries resolved Knowledge accuracy percentage Feedback ratings over time

6. Profile Settings
   Edit personal details, availability status, preferred language, etc.

---

🧰 JUNIOR TECHNICIAN (FRESHER) DASHBOARD & FEATURES

Pages / Modules

1. Knowledge Search / Result Page
   Search using voice command, image, or text query.
   AI Semantic Search retrieves related content from Knowledge Graph (Neo4j).
   Display: Related documents / images Step-by-step solutions Expert notes and past fixes
   Option to download or bookmark useful results.

2. Real-Time Assistance Page
   Speak or upload photo/video of the issue.
   AI recommends probable solutions based on database knowledge.
   If unresolved, the system forwards it to available experts.
   Immediate Help Button also visible here.

3. Feedback Loop Page
   After problem resolution: Give positive / negative rating. Add suggestions or comments. Confirm whether the solution was helpful.
   Shows past solved queries and their status.
   Displays Q&A discussion threads.

4. Multilingual Chatbot
   Accessible anytime (top-right corner).
   Ask queries or troubleshooting questions.
   Voice and text input supported.

5. Immediate Help / SOS Request
   Located at footer section (visible everywhere).
   Sends alert to nearest available expert or supervisor.
   Contains quick message: "Need urgent help" + optional voice/image evidence.

6. Profile & Settings
   View/update personal data.
   Choose preferred language.
   View previous activity or feedback history.

---

🌐 Common System Features

1. Multilingual Support
   Voice recognition & translation (English, Hindi, Marathi, etc.).
   Text & chatbot available in user's selected language.

2. Knowledge Database
   Neo4j Knowledge Graph for relationships between problems, components, and experts.
   Supports semantic search using embeddings & context awareness.

3. Feedback Learning Loop
   Every rating and suggestion updates the AI model.
   Helps system improve future recommendations.

4. Cloud-Based Storage
   All files, images, and videos stored in AWS S3.
   Metadata stored in PostgreSQL.

5. Security
   JWT Authentication for all users.
   Encrypted storage of sensitive data.
   Role-based access control (RBAC).

---

🧩 Summary of Role-Based Pages

Page / Module Technician (Expert) Junior Technician (Fresher)
Sign-In / Registration ✅ ✅
Login ✅ ✅
Dashboard ✅ ✅
Knowledge Contribution ✅ ❌
Knowledge Search / Result ✅ (view/edit) ✅ (view/use)
Real-Time Assistance ✅ (guide/help) ✅ (request help)
Feedback Loop ✅ (analyze) ✅ (submit feedback)
Multilingual Chatbot ✅ ✅
Immediate Help Button (Footer) ✅ ✅
Analytics / Reports (Grafana) ✅ ❌
Profile Settings ✅ ✅
