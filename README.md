# 🤖 InterviewIQ.AI — AI Smart Interview Platform

> An AI-powered mock interview platform that helps developers prepare for technical interviews through personalized AI-generated questions, timed interview sessions, performance tracking, and detailed feedback.

🌐 **Live Demo:** https://ai-interview-agent-9ahx.vercel.app/

---

## 📌 Overview

InterviewIQ.AI is a full-stack AI-powered interview preparation platform built to simulate a real technical interview experience.

The platform allows users to:

- 🔐 Sign in securely using Google
- 🤖 Generate AI-powered interview questions
- 💼 Practice interviews based on different roles
- ⏱️ Take timed mock interviews
- 🎤 Answer questions using text or voice input
- 📊 Track interview performance
- 🧠 Receive AI-generated feedback
- 💳 Purchase interview credits
- 📈 Monitor interview history and performance
- 📱 Use the platform through a responsive UI

The project combines a modern React frontend with a Node.js/Express backend, MongoDB database, Firebase Authentication, OpenRouter-powered AI functionality, and Razorpay payment integration.

---

# 🚀 Live Application

### 🌐 Try InterviewIQ.AI

**https://ai-interview-agent-9ahx.vercel.app/**

You can use the live application to explore the interview workflow and UI.

---

# ✨ Features

## 🔐 Google Authentication

Users can authenticate using their Google account.

Authentication is handled through:

- Firebase Authentication
- Google OAuth
- Backend JWT authentication
- HTTP-only cookies

### Authentication Flow

```text
User
  ↓
Google Sign-In
  ↓
Firebase Authentication
  ↓
Frontend receives user information
  ↓
POST /api/auth/google
  ↓
Node.js / Express Backend
  ↓
MongoDB
  ↓
JWT Token
  ↓
HTTP-only Cookie
  ↓
Authenticated User


              🏗️ Project Architecture



                 ┌──────────────────────┐
                 │      React + Vite    │
                 │      Frontend        │
                 └──────────┬───────────┘
                            │
                            │ REST API
                            ↓
                 ┌──────────────────────┐
                 │   Node.js + Express  │
                 │      Backend         │
                 └───────┬───────┬──────┘
                         │       │
             ┌───────────┘       └────────────┐
             ↓                                ↓
     ┌─────────────────┐             ┌─────────────────┐
     │    MongoDB      │             │   OpenRouter    │
     │    Database     │             │      AI API     │
     └─────────────────┘             └─────────────────┘

                         │
                         ↓
                 ┌─────────────────┐
                 │    Razorpay     │
                 │    Payments     │
                 └─────────────────┘

                         │
                         ↓
                 ┌─────────────────┐
                 │ Firebase Auth   │
                 │  Google OAuth   │
                 └─────────────────┘



## ⚙️ Environment Variables

### Backend `.env`

Create a `.env` file inside the backend/server directory:

```env
PORT=8000

MONGODB_URL=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

OPENROUTER_API_KEY=your_openrouter_api_key

RAZORPAY_KEY_ID=your_razorpay_key_id

RAZORPAY_KEY_SECRET=your_razorpay_key_secret
