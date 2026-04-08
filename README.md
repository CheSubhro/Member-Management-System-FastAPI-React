# 👥 Member Management System (Pro-Admin Portal)

A sophisticated **Full-Stack CRUD Application** featuring a stunning **Glassmorphism UI**. Built with **FastAPI** for a lightning-fast backend and **React + Ant Design** for a premium administrative experience.

---

## 🚀 Project Overview
This system is designed to manage organizational members with ease. It features a dual-layout dashboard where you can visualize the entire member directory in a data table while simultaneously adding or editing members through a comprehensive "Mega Form."

## ✨ Key Features
* 🧊 **Glassmorphism UI:** Modern frosted-glass aesthetic using Ant Design 5.0's Design Tokens.
* ⚡ **Fast API Performance:** Fully asynchronous CRUD operations using Python's FastAPI and Motor (MongoDB).
* 📝 **The Mega Form:** Includes advanced input types like:
    * **Rate & Slider:** For experience levels and salary expectations.
    * **Dynamic Checkboxes:** For multi-skill selection.
    * **Smart Date Pickers:** Integrated with `dayjs` for precise joining dates.
* 🔍 **Real-time Table:** Interactive table with pagination, status tags, and action buttons.
* 🛡️ **Data Integrity:** Strict schema validation using Pydantic (Email validation, Age constraints).

---

## 🛠️ Tech Stack

### Backend
- **FastAPI**: Asynchronous web framework.
- **MongoDB**: NoSQL database for flexible member profiles.
- **Pydantic**: Robust data validation (EmailStr, Field constraints).
- **Python-Decouple**: Secure environment variable management.

### Frontend
- **React (Vite)**: Modern frontend tooling.
- **Ant Design (v5)**: Enterprise-grade UI component library.
- **Axios**: Promised-based HTTP client for API calls.

<img width="1042" height="882" alt="127 0 0 1_8000_docs (1)" src="https://github.com/user-attachments/assets/659c83c1-0dab-47e4-9e68-48186fb8e25f" />

<img width="1042" height="1065" alt="localhost_5173_ (3)" src="https://github.com/user-attachments/assets/1e8eaa8a-a682-4b14-8637-e6ec438b9b6d" />

<img width="1042" height="1065" alt="localhost_5173_ (4)" src="https://github.com/user-attachments/assets/64f723ab-1f4e-4d78-be76-bb5b23bbc889" />

<img width="1042" height="1065" alt="localhost_5173_ (5)" src="https://github.com/user-attachments/assets/af5c46f3-04e4-4552-9cef-d572cf9de81b" />



## 📂 Project Structure
```text
.
├── backend/
│   ├── main.py            # API Endpoints & Logic
│   ├── models.py          # Pydantic Schemas
│   ├── database.py        # MongoDB Connection
│   └── requirements.txt   # Backend Dependencies
└── frontend/
    ├── src/
    │   ├── services/      # Axios API Setup
    │   ├── pages/         # Dashboard Component
    │   └── App.jsx        # Theme & ConfigProvider
    └── package.json

    Clone & Navigate
Bash
git clone [https://github.com/CheSubhro/Member-Management-System.git](https://github.com/CheSubhro/Member-Management-System.git)
cd Member-Management-System

Backend Setup
Bash
cd backend
python -m venv venv
# Activate venv: .\venv\Scripts\activate (Windows)
pip install -r requirements.txt
# Ensure you have a .env file with MONGO_DETAILS
uvicorn main:app --reload

Frontend Setup
Bash
cd ../frontend
npm install
npm run dev

👨‍💻 Developed By
CheSubhro Full-Stack Developer
