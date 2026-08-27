# Veriphy

### AI-Assisted Student Identity Verification System

Veriphy is a campus-focused identity verification platform designed to reduce
identity ambiguity when students are found without their physical ID cards.

Instead of relying solely on a manually provided registration number, Veriphy
is designed to allow authorized security personnel to capture a student's face
and verify the identity against institutional records.

The system is being developed as a phased full-stack application combining
modern web technologies, computer vision and face-recognition techniques.

---

## Problem Statement

When a student is unable to present their physical ID card, the current
verification process may rely on manually provided information such as a
registration number.

This creates an identity-verification gap because the information is
self-reported and may not necessarily belong to the person being checked.

Veriphy aims to address this problem by introducing an additional biometric
verification layer.

---

## Proposed Solution

The intended verification workflow is:

Student
   ↓
Face Capture
   ↓
Face Detection
   ↓
Face Quality Check
   ↓
Face Embedding
   ↓
Similarity Search
   ↓
Confidence / Decision
   ↓
┌───────────────────────┐
│                       │
Verified             Unknown / Low Confidence
│                       │
↓                       ↓
Student Record       Manual Review
│
↓
Case Creation
│
↓
Audit Trail

The system is designed as an assistive verification mechanism rather than an
autonomous decision-making system.

Low-confidence or uncertain matches should be escalated for manual review.

---

# Current Development Status

## Review 1 — Completed

The first development phase focused on establishing the frontend prototype
and complete user workflow.

Implemented:

- Project setup using Next.js
- React-based component architecture
- TypeScript
- Tailwind CSS styling
- Landing page
- Security login interface
- Security dashboard
- Verification workflow
- Simulated face detection state
- Simulated AI analysis state
- Verification result screen
- Case creation workflow
- Case creation confirmation
- Frontend route structure
- Initial project documentation

### Important

The facial-recognition functionality in the current frontend is simulated.

The real AI model, camera pipeline, backend API and database integration are
part of the subsequent development phases.

---

# Technology Stack

## Frontend

### Next.js

Used as the primary frontend application framework.

Next.js provides the application structure, routing and React-based rendering
required for the multi-page security workflow.

### React

Used to build the user interface using reusable components and interactive
application state.

### TypeScript

Used instead of plain JavaScript to introduce static typing and improve
maintainability as the project grows.

### Tailwind CSS

Used for responsive styling, layout, spacing, typography and consistent UI
design.

### Lucide React

Used for consistent interface icons throughout the application.

---

# Planned Backend Stack

## FastAPI

Python-based backend framework planned for the REST API.

FastAPI is particularly suitable for this project because the backend will
eventually interact directly with the Python-based computer-vision and
machine-learning pipeline.

## PostgreSQL

Planned relational database for structured institutional information such as:

- Student records
- Security officers
- Verification records
- Cases
- Timestamps
- Decisions
- Audit logs

## pgvector

Planned extension for PostgreSQL that will allow face embeddings to be stored
and searched using vector similarity.

---

# Planned AI / Computer Vision Stack

The project will initially evaluate established face-recognition models rather
than attempting to train a complete facial-recognition system from scratch.

Potential components include:

- OpenCV
- InsightFace
- ArcFace-based face embeddings
- ONNX Runtime

The exact model and configuration will be selected experimentally after
establishing a baseline.

---

# AI Improvement Strategy

A major objective of the project is not simply to integrate an existing
face-recognition model.

We intend to evaluate whether the complete verification pipeline can be made
more robust for a campus environment.

The baseline system will first be evaluated without our proposed improvements.

Potential improvement areas include:

1. Face image quality assessment
2. Robust enrollment using multiple images
3. Threshold calibration
4. Open-set unknown-person rejection
5. Robustness to lighting and pose variation
6. Robustness to blur and low-resolution images
7. Confidence-aware verification
8. Manual review for uncertain cases

The objective is to compare:

Baseline Face Recognition
        VS
Improved Veriphy Verification Pipeline

using measurable evaluation metrics.

---

# Open-Set Verification

A particularly important problem for Veriphy is distinguishing between:

### Known Person

A person whose identity exists in the enrolled database.

### Unknown Person

A person who is not present in the enrolled database.

A simple recognition system may always return the closest known identity.

Veriphy is intended to avoid this behavior by introducing an explicit
unknown / low-confidence outcome.

Conceptually:

New Face
   ↓
Generate Embedding
   ↓
Search Known Identities
   ↓
Best Similarity Score
   ↓
Threshold Decision
   ↓
┌─────────────────────────────┐
│                             │
Above threshold          Below threshold
│                             │
↓                             ↓
Candidate Identity          UNKNOWN
                             
This open-set behavior will be evaluated as part of the AI experiments.

---

# Evaluation Strategy

We will evaluate the system using separate development and evaluation data to
reduce the risk of overfitting and data leakage.

Important evaluation dimensions will include:

### Recognition Performance

- Top-1 identification accuracy
- Verification performance

### False Decisions

- False Acceptance Rate
- False Rejection Rate
- False Match Rate
- False Non-Match Rate

### Open-Set Performance

- Unknown-person rejection rate
- Incorrect identification of unknown people

### Robustness

Testing under controlled variations such as:

- Lighting changes
- Pose variation
- Blur
- Resolution changes
- Image quality variation
- Camera variation

### Operational Performance

- Inference latency
- API latency
- Resource usage

Where sufficient data is available, demographic performance differences will
also be investigated.

---

# Development Roadmap

## Phase 1 — Frontend Prototype

**Status: Completed**

- UI/UX design
- Next.js project setup
- Route structure
- Security workflow
- Verification workflow
- Case workflow
- Frontend state simulation

---

## Phase 2 — Backend Foundation

**Status: Next**

Planned work:

- FastAPI project setup
- API architecture
- PostgreSQL setup
- Database schema
- Student records
- Verification records
- Case management
- Authentication
- Role-based access control
- Audit logging

---

## Phase 3 — AI Baseline

Planned work:

- Integrate an established face-recognition model
- Face detection
- Face alignment
- Face embedding generation
- Similarity search
- Establish baseline performance
- Measure unknown-person behavior

---

## Phase 4 — AI Improvements

Planned work:

- Quality-aware verification
- Enrollment strategy
- Threshold calibration
- Open-set rejection
- Robustness improvements
- Controlled augmentation
- Performance comparison against baseline

---

## Phase 5 — Integration & Evaluation

Planned work:

- Connect frontend to backend
- Camera integration
- Real-time verification workflow
- End-to-end testing
- Performance evaluation
- Security testing
- Privacy considerations
- Controlled pilot / demonstration

---

# High-Level Architecture

```text
                 SECURITY OFFICER
                        |
                        v
                NEXT.JS FRONTEND
                        |
                   REST API
                        |
                        v
                     FASTAPI
                 /      |       \
                /       |        \
             AUTH       AI       CASES
                       |
                Computer Vision
                       |
              Face Embedding Model
                       |
                       v
                Similarity Search
                       |
                       v
              PostgreSQL + pgvector
                       |
                       v
                 Student Records