# Product Requirements Document (PRD)

Project Title: Hostel Facility & Maintenance Ticketing System  
Course: BU-COS 209  
Group: 9 [Navy Croc]

---

## 1. **Architectural Layer and Step**

Our system will use a 3-tier layered architecture:
- Presentation layer: the web interface that students, porters, hall senators, and technicians use on their phones or laptops.
- Application layer: the backend server where all our core logic lives, like blocking duplicates, checking user roles, and tracking ticket stages.
- Data layer: the database that stores user accounts, hostel rooms, and maintenance tickets.

---

## 2. **Backend Components**

Based on our PRD, the backend needs six main components:

- API routes: handles incoming HTTP requests from the frontend, like submitting a new complaint, assigning a technician, or checking ticket status.
- Authentication and role-based access: verifies who is logged in and what they are allowed to do. Students can only create tickets and view their own room complaints, porters and hall senators can verify and assign tasks, and technicians can only update repairs assigned to them.
- Ticket handler and duplicate check: processes new complaints using the room number, category, description, and urgency. Before saving anything, it checks if an open ticket already exists for that same room and category so students cannot submit duplicates.
- Pipeline state machine: enforces the exact order of ticket stages (Pending, Assigned, Fixed, Closed). It blocks invalid jumps, like stopping a technician from marking a ticket as Fixed before a porter has moved it to Assigned.
- Auto-close background job: runs on a timer to look for tickets that have stayed in the Fixed stage for more than 48 hours without student confirmation, and automatically changes them to Closed.
- Database access layer: handles reading and writing to the database using transactions so that if two porters try to assign the same ticket at the exact same time, it will not cause a double-assignment.

---

## 3. **Technology Choice and Why**

We are choosing Node.js with Express.js for the backend.

Why we picked it:
- Faster to build an MVP: Express is lightweight and does not require a lot of complicated setup, which makes it easier for a small student team to build our routes, role checks, and ticket logic quickly.
- One language across the project: since we are using JavaScript on the frontend, using it on the backend too means we do not have to keep switching languages across the codebase.
- Handles concurrent traffic well: Node.js handles multiple requests at the same time without slowing down, which is useful if several students log complaints at once during something like a hostel power outage.
- Works well with our other choices: Node connects easily to PostgreSQL and Supabase (for our database and login) and has simple packages like node-cron for running the 48-hour auto-close timer.