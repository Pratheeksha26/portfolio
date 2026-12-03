# 1. 🚀 Career Guidance AI Chatbot

A state-of-the-art career guidance platform powered by Artificial Intelligence. This comprehensive ecosystem helps students and professionals navigate their career paths through intelligent counseling, resume optimization, and high-fidelity interview simulations.

---

## ✨ Key Features

### 🤖 AI Career Assistant
- **Contextual Guidance**: Engage in deep, meaningful conversations about career choices, stream selections, and industry trends.
- **Persistent Chat History**: Securely save and manage multiple chat sessions with personalized titles and easy retrieval.
- **Smart Formatting**: Rich markdown support for clear, structured advice.

### 📄 Intelligent Resume Analyzer
- **PDF Text Extraction**: Seamlessly upload and parse PDF resumes.
- **AI-Powered Analysis**: Get instant feedback on your skills, project highlights, and formatting.
- **Persistent Storage**: Uploaded files are saved securely, allowing you to return to your review sessions at any time.

### 🎥 AI Mock Interviewer (New!)
- **Immersive Interface**: High-fidelity webcam and microphone integration for realistic simulations.
- **Real-time Transcription**: Powered by the Web Speech API for instant verbal feedback.
- **Behavioral Analysis**: Evaluates **answer quality (STAR method)**, **confidence** (analyzing filler words), **posture**, and **attire**.
- **Comprehensive Scorecard**: Receive detailed performance reports with specific "Pro-Tips" for improvement.

### 🔐 2-Step Verification (2FA)
- **Email Confirmation**: Secure login and registration with 6-digit OTP codes.
- **Stateless Verification**: High security with temporary verification tokens.
- **Auto-Sync**: Automatically handles verified status in the user profile.

### 🧠 Aptitude Training
- **Topic-wise Practice**: Tackle quantitative, logical, verbal, and data interpretation questions.
- **Progress Tracking**: Real-time scoring and difficulty-based question selection.
- **Tips & Tricks**: Access expert strategies for common placement and entrance exam topics.

---

## 🛠️ Tech Stack

### Frontend
- **React.js**: Robust component-based UI.
- **Vite**: Ultra-fast build tool and development server.
- **Vanilla CSS**: Premium, custom aesthetics with an earthy, professional theme.
- **React Icons**: Industry-standard iconography.

### Backend
- **Node.js & Express**: High-performance API architecture.
- **PostgreSQL**: Robust, relational database for secure and structured data management.
- **Sequelize ORM**: Powerful database abstraction layer with JSONB support.
- **Groq API**: Leveraging Llama 3 models for ultra-fast, intelligent AI analysis.
- **Nodemailer**: Integrated email service for secure 2FA delivery.
- **JWT**: Secure, stateless authentication.

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v18 or higher)
- **PostgreSQL** (Local instance or Neon/RDS connection string)
- **Groq API Key** (Get one at [console.groq.com](https://console.groq.com))
- **SMTP Server** (Gmail or similar for 2FA emails)

### Installation & Setup

1. **Clone the repository**:
   ```bash
   git clone <your-repo-link>
   cd career-guidance-chatbot
   ```

2. **Backend Configuration**:
   ```bash
   cd backend
   npm install
   ```
   Create a `.env` file in the `backend` directory:
   ```env
   PORT=8080
   DATABASE_URL=your_postgresql_connection_string
   JWT_SECRET=your_super_secret_key
   GROQ_API_KEY=your_groq_api_key
   
   # Email settings
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_app_password
   ```

3. **Frontend Configuration**:
   ```bash
   cd ../frontend
   npm install
   ```

### Running the Application

You will need two terminal windows:

**Terminal 1 (Backend):**
```bash
cd backend
npm run dev
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm start
```

Access the platform at: [http://localhost:5000](http://localhost:5000)

---

## 🔐 Environment Variables Summary

| Variable | Description | Default |
| :--- | :--- | :--- |
| `PORT` | Backend server port | `8080` |
| `DATABASE_URL` | Connection string for PostgreSQL | Required |
| `JWT_SECRET` | Secret key for token signing | Required |
| `GROQ_API_KEY` | API key from Groq Cloud Console | Required |
| `EMAIL_USER` | SMTP username for 2FA | Required |
| `EMAIL_PASS` | SMTP password for 2FA | Required |

---

## 📁 Project Structure

```text
career-guidance-chatbot/
├── backend/            # Express.js Server
│   ├── controllers/    # Business logic (AI analysis, auth)
│   ├── models/         # Mongoose Schemas (Interview, User, Chat)
│   ├── routes/         # API Endpoints
│   ├── services/       # External integrations (Groq, Files)
│   └── uploads/        # Secure storage for resumes & chat files
├── frontend/           # React Frontend
│   ├── src/
│   │   ├── api/        # Axios configuration
│   │   ├── components/ # Reusable UI components
│   │   ├── pages/      # Main application views
│   └── public/         # Static assets
└── README.md           # Documentation
```

---

## ⚖️ License
Distributed under the MIT License. See `LICENSE` for more information.

---

# 2. GrievanceTracker

<p align="center">
  <strong>A role-based grievance registration and tracking system built with ASP.NET Web Forms.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/.NET%20Framework-4.7.2-512BD4" alt=".NET Framework 4.7.2">
  <img src="https://img.shields.io/badge/ASP.NET-WebForms-68217A" alt="ASP.NET Web Forms">
  <img src="https://img.shields.io/badge/C%23-6.0-239120" alt="C#">
  <img src="https://img.shields.io/badge/Database-SQL%20Server-CC2927" alt="SQL Server">
  <img src="https://img.shields.io/badge/License-Not%20specified-lightgrey" alt="License">
</p>

## Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [User Roles](#user-roles)
- [Technology Stack](#technology-stack)
- [Architecture](#architecture)
- [Screenshots](#screenshots)
- [Getting Started](#getting-started)
- [Database Setup](#database-setup)
- [Running the Application](#running-the-application)
- [Project Structure](#project-structure)
- [Grievance Workflow](#grievance-workflow)
- [Configuration](#configuration)
- [Security Notes](#security-notes)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)
- [License](#license)

## Overview

**GrievanceTracker** is a web-based complaint and grievance management application developed using **ASP.NET Web Forms, C#, SQL Server, HTML, CSS, JavaScript, and Bootstrap**.

The application provides separate workflows for:

- Citizens/users submitting complaints
- Departments processing and updating grievances
- Administrators managing users, departments, and application-wide records

Each grievance is tracked through a defined lifecycle, allowing users to monitor current status and resolution progress.

## Key Features

### User Features

- Account registration and login
- Submit a grievance with:
  - Title
  - Description
  - Category
  - Location
  - Optional image attachment
- Automatic department assignment based on grievance category
- Personal grievance dashboard
- Filter grievances by search text, category, and status
- View detailed grievance information
- View complaint statistics and status history

### Department Features

- Department-specific grievance dashboard
- View grievances assigned to the department
- Search and filter grievances
- Accept or reject complaints
- Update grievance status
- Track department workload

### Administrator Features

- Platform-wide dashboard
- Manage users
- Activate or deactivate accounts
- Manage departments
- View and monitor grievances
- Maintain category-to-department assignments
- Monitor overall application statistics

## User Roles

| Role | Primary responsibility |
|---|---|
| **User** | Registers complaints and tracks their progress |
| **Department** | Reviews assigned grievances and updates their status |
| **Admin** | Manages users, departments, and system-wide records |

The application establishes role-based dashboard redirection after login:

- `User` → `UserDashboard.aspx`
- `Department` → `DepartmentDashboard.aspx`
- `Admin` → `AdminDashboard.aspx`

## Technology Stack

| Component | Technology |
|---|---|
| Framework | ASP.NET Web Forms, .NET Framework 4.7.2 |
| Language | C# |
| Database | Microsoft SQL Server / SQL Server LocalDB |
| Frontend | HTML, CSS, JavaScript, Bootstrap |
| UI Libraries | jQuery, Bootstrap, ASP.NET Web Optimization |
| IDE | Visual Studio / Visual Studio-compatible tooling |
| Package Management | NuGet, `packages.config` |

### Notable Libraries

The project references packages including:

- Entity Framework 6
- ASP.NET Identity
- Microsoft OWIN
- Newtonsoft.Json
- WebGrease
- Antlr
- ASP.NET Web Optimization
- Microsoft ASP.NET Friendly URLs
- Microsoft.CodeDom.Providers.DotNetCompilerPlatform

## Architecture

The application follows an ASP.NET Web Forms pattern:

- `.aspx` files define the UI
- `.aspx.cs` files contain page event and data-access logic
- `.aspx.designer.cs` files store generated control declarations
- `App_Code/DatabaseHelper.cs` centralizes SQL Server operations
- `App_Code/SecurityHelper.cs` provides session and password hashing helpers
- `App_Start/` contains routing and application configuration
- `Models/IdentityModels.cs` contains identity-related application models
- `Uploads/` stores grievance evidence images

Database operations use parameterized SQL queries through `SqlParameter` objects in `DatabaseHelper`.

## Screenshots

> Add screenshots of the main dashboards and grievance workflow here.

```text
README/images/
├── login.png
├── register.png
├── user-dashboard.png
├── department-dashboard.png
├── admin-dashboard.png
└── create-grievance.png
```

Example placeholders:

### Login

<!-- Add screenshot: ![Login page](README/images/login.png) -->

### User Dashboard

<!-- Add screenshot: ![User dashboard](README/images/user-dashboard.png) -->

### Department Dashboard

<!-- Add screenshot: ![Department dashboard](README/images/department-dashboard.png) -->

### Admin Dashboard

<!-- Add screenshot: ![Admin dashboard](README/images/admin-dashboard.png) -->

## Getting Started

### Prerequisites

Install or configure:

- **Visual Studio 2019 or later**
  - ASP.NET and Web Development workload
  - .NET Framework 4.7.2 targeting pack
- **IIS Express**
- **SQL Server** or **SQL Server LocalDB**
- **SQL Server Management Studio** (optional but recommended)
- NuGet package restore support

### Clone the Repository

```bash
git clone https://github.com/Pratheeksha26/GrievanceTracker.git
cd GrievanceTracker
```

### Open the Project

Open:

```text
GrievanceTracker.slnx
```

Alternatively, open `GrievanceTracker.csproj` in Visual Studio.

Visual Studio should restore the packages listed in `packages.config`.

If NuGet packages are not restored automatically:

```powershell
nuget restore GrievanceTracker.slnx
```

Or use the Visual Studio menu:

```text
Tools > NuGet Package Manager > Restore NuGet Packages
```

## Database Setup

The application reads its connection string from `Web.config`:

```xml
<connectionStrings>
  <add name="GrievanceDB"
       connectionString="Data Source=(localdb)\MSSQLLocalDB;Initial Catalog=GrievanceDB;Integrated Security=True"
       providerName="System.Data.SqlClient" />
</connectionStrings>
```

### LocalDB Setup

1. Create a database named `GrievanceDB`.
2. Create the required tables.
3. Add sample users, departments, and grievances if needed.
4. Start the application using IIS Express.

### Required Tables

Based on the application code, the primary tables are:

- `Users`
- `Departments`
- `Grievances`

### Users Table

Expected columns referenced by the application:

| Column | Purpose |
|---|---|
| `UserId` | Unique user identifier |
| `Username` | Login username |
| `Password` | Stored password hash |
| `Email` | Email address |
| `FullName` | Display name |
| `UserType` | `User`, `Department`, or `Admin` |
| `DepartmentId` | Department mapping for department users |
| `IsActive` | Account activation state |

### Departments Table

Expected columns include:

| Column | Purpose |
|---|---|
| `DepartmentId` | Unique department identifier |
| `DepartmentName` | Department display name |
| `DepartmentType` | Category assigned to the department |
| `IsActive` | Department availability |

### Grievances Table

Expected columns include:

| Column | Purpose |
|---|---|
| `GrievanceId` | Unique grievance identifier |
| `UserId` | Submitted-by user |
| `DepartmentId` | Assigned department |
| `Title` | Grievance title |
| `Description` | Grievance details |
| `Category` | Complaint category |
| `Location` | Complaint location |
| `ImagePath` | Uploaded image path |
| `Status` | Current workflow status |
| `CreatedDate` | Submission date and time |

### Example Status Values

- `Pending`
- `Accepted`
- `InProgress`
- `Completed`
- `Rejected`

## Running the Application

1. Open the solution or project in Visual Studio.
2. Confirm the database connection in `Web.config`.
3. Restore NuGet packages.
4. Set `Default.aspx` or `Login.aspx` as the start page if necessary.
5. Press **F5** or select **Start Debugging**.

The default IIS Express URL is configured as:

```text
https://localhost:44308/
```

This URL can be changed in:

```text
GrievanceTracker.csproj
```

## Project Structure

```text
GrievanceTracker/
├── Account/                 # Account and ASP.NET Identity pages
├── App_Code/                # Database and security helpers
├── App_Start/               # Bundling, routing, identity startup
├── Content/                 # Bootstrap and site CSS
├── Models/                  # Application models
├── Properties/              # Assembly and service dependency metadata
├── Scripts/                 # JavaScript libraries and Web Forms scripts
├── Uploads/                 # Uploaded grievance images
├── AdminDashboard.aspx      # Administrator dashboard
├── DepartmentDashboard.aspx # Department dashboard
├── UserDashboard.aspx       # User dashboard
├── NewGrievance.aspx        # Grievance submission form
├── ViewGrievance.aspx       # Grievance details page
├── Register.aspx            # Application registration page
├── Login.aspx               # Application login page
├── Web.config               # Application and database configuration
├── packages.config          # NuGet package configuration
└── GrievanceTracker.csproj  # Visual Studio project definition
```

## Grievance Workflow

```text
User registration
      |
      v
User login
      |
      v
Submit grievance
      |
      v
Automatic department lookup by category
      |
      v
Status: Pending
      |
      v
Department accepts, rejects, or updates the grievance
      |
      v
Status: Accepted / InProgress / Completed / Rejected
      |
      v
User tracks the grievance from the dashboard
```

## Configuration

### Password Handling

The custom registration and login implementation uses `SecurityHelper.HashPassword`, which currently hashes passwords using SHA-256.

For production use, password hashing should be replaced or supplemented with a password-hashing scheme that supports salts and adaptive work factors, such as PBKDF2 or Argon2.

### File Uploads

New grievance submissions may upload an image. Files are written beneath:

```text
Uploads/
```

A GUID is used to generate the uploaded filename. The application should validate:

- File type
- File size
- Maximum upload size
- Malicious or disguised executable content

### Sensitive Data

- Do not commit real database credentials or private keys.
- Keep local uploads out of version control where possible.
- The repository `.gitignore` already excludes `.env` files, publish profiles, key files, certificates, and database/SQL files.

## Security Notes

The project should undergo the following improvements before production deployment:

- Replace SHA-256-only password storage with a salted password hasher
- Add server-side authorization checks to every role-protected page
- Prevent logging of passwords or sensitive user values
- Restrict allowed image upload formats and maximum file size
- Store uploads outside the web root or validate them against a secure allowlist
- Enable ASP.NET request validation consistently
- Add anti-CSRF protections for state-changing requests
- Audit SQL queries and enforce parameterized database access
- Use HTTPS and secure cookie/session settings
- Move production credentials to secure configuration or environment-specific settings
- Remove debugging output and sensitive exception details

## Troubleshooting

### Cannot connect to SQL Server

Verify:

- SQL Server or SQL Server LocalDB is running
- `(localdb)\MSSQLLocalDB` is available
- The `GrievanceDB` database exists
- `Web.config` contains the correct connection string

### Packages fail to restore

Restore packages through Visual Studio or execute:

```powershell
nuget restore GrievanceTracker.slnx
```

### Login succeeds but the dashboard redirects incorrectly

Verify that the account record contains a valid `UserType`:

- `User`
- `Department`
- `Admin`

Also verify that `IsActive` is set to `1`.

### Uploaded images are missing

Verify:

- The `Uploads` folder exists or can be created
- IIS/IIS Express has write permissions
- Upload file types and sizes pass application validation

### Visual Studio cannot find the project build targets

Open the project in a Visual Studio edition with the **ASP.NET and Web Development** workload and install the .NET Framework 4.7.2 targeting pack.

## Contributing

Contributions are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Make and test your changes.
4. Commit the changes with a clear description.
5. Open a pull request.

Please avoid committing:

- Local database files
- Uploaded images containing personal or test data
- Visual Studio user files
- Certificates or publish profiles
- API keys or credentials

## License

No license has been specified for this repository. Add a license file before making the project available for public reuse or redistribution.

## Repository

- GitHub: https://github.com/Pratheeksha26/GrievanceTracker
- Main project: `GrievanceTracker.csproj`

---


# 3. Tailor Service

Tailor Service is a native Android application for connecting customers with tailors. It provides role-based dashboards for **customers, tailors, and administrators**, along with authentication, garment measurements, appointments, and appointment status tracking.

The app is built with **Kotlin**, uses Firebase for authentication and cloud data storage, and follows a package structure divided by activities, fragments, adapters, models, and utilities.

## Features

### Authentication
- Firebase email/password registration and login
- Automatic session restoration
- Role-based navigation after login
- Separate dashboards for admins, tailors, and customers

### Customer Features
- Register an account and sign in
- Manage personal profile information
- Submit and view garment measurements
- Browse available tailors
- Create and view appointments

### Tailor Features
- View assigned appointments
- Browse appointments by workflow status
- Update appointment progress
- View customer and measurement details

### Admin Features
- View registered users
- View registered tailors
- Manage appointments and users
- Monitor service activity

### Appointment Workflow
The app includes appointment views for the following states:

- **Appointment:** Newly created appointments
- **Approved:** Accepted appointments
- **In Progress:** Work currently being completed
- **Completed:** Finished appointments

## Tech Stack

| Area | Technology |
|---|---|
| Language | Kotlin |
| Platform | Android |
| UI | XML layouts, ViewBinding, DataBinding |
| Minimum SDK | API 24 (Android 7.0) |
| Target/Compile SDK | API 34 (Android 14) |
| Backend | Firebase Authentication, Cloud Firestore, Firebase Storage |
| Navigation | AndroidX Navigation |
| UI Components | Material Components, RecyclerView, ViewPager |
| Image Loading | Glide |
| Async Operations | Kotlin Coroutines |
| Build System | Gradle Kotlin DSL |
| Testing | JUnit and Espresso |

## Architecture

The project uses Android Activities and Fragments with Firebase accessed directly from the app layer.

```text
app/src/main/java/com/example/tailorservice/
├── activities/       # Authentication, dashboards, and measurement screens
├── adapters/         # RecyclerView and ViewPager adapters
├── fragments/        # Role-specific UI and workflow screens
├── models/           # Firestore data models
└── utils/            # Shared Firebase and helper utilities
```

## Project Structure

```text
TAILOR-SERVICE/
├── app/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/example/tailorservice/
│   │   │   ├── res/
│   │   │   └── AndroidManifest.xml
│   │   ├── test/                 # Local unit tests
│   │   └── androidTest/          # Instrumented Android tests
│   ├── build.gradle.kts          # App module configuration
│   └── proguard-rules.pro
├── gradle/
│   ├── libs.versions.toml        # Dependency version catalog
│   └── wrapper/
├── build.gradle.kts              # Project-level Gradle configuration
├── settings.gradle.kts
├── gradlew                       # Unix Gradle wrapper
└── gradlew.bat                   # Windows Gradle wrapper
```

## Key Source Components

### Activities

- `LoginActivity` — Firebase login and role-based dashboard routing
- `RegisterActivity` — Account registration
- `UserDashboardActivity` — Customer dashboard
- `TailorDashboardActivity` — Tailor dashboard
- `AdminDashboardActivity` — Administrator dashboard
- `MeasurementActivity` — Add garment measurements
- `ViewMeasurementActivity` — Review saved measurements

### Fragments

- `AppointmentFragment` — Appointment creation and scheduling
- `AppointmentListFragment` — Appointment overview
- `ApprovedFragment` — Approved appointments
- `InProgressFragment` — In-progress appointments
- `CompletedFragment` — Completed appointments
- `AdminUserListFragment` — User management for administrators
- `TailorListFragment` — Tailor directory and selection
- `UserAppointmentFragment` — Customer appointment information

### Models

- `User` — Customer account data
- `Tailor` — Tailor account data
- `Admin` — Administrator account data
- `Appointment` — Appointment details and status
- `Measurement` — Customer garment measurements

## Firebase Setup

This app uses Firebase services. Firebase configuration is applied through the Google Services Gradle plugin.

### 1. Create a Firebase project

1. Open the [Firebase Console](https://console.firebase.google.com/).
2. Create a Firebase project or select an existing project.
3. Add an Android application to the project.
4. Set the Android package name to:

```text
com.example.tailorservice
```

### 2. Download configuration

Download `google-services.json` from the Firebase project settings and place it in:

```text
app/google-services.json
```

> This file is required for Firebase Authentication and Firestore to work. Do not commit real or private configuration credentials to public repositories.

### 3. Enable Firebase services

Enable the following products in Firebase:

- **Authentication** → Email/Password provider
- **Cloud Firestore** → Create database
- **Storage** — if image upload features are used

### 4. Configure Firestore collections

The login implementation expects user records to be stored in the `users` collection. Records may use either of these formats:

- The Firestore document ID is the Firebase Authentication UID.
- The document contains a `userId` field matching the Firebase Authentication UID.

Each user document should include a `userType` field:

```text
admin
customer
or tailor
```

After login, the app routes the user to the matching dashboard based on `userType`. The fallback is the customer dashboard.

## Building the Project

### Prerequisites

- Android Studio (recent stable release recommended)
- JDK 11 or newer
- Android SDK Platform 34
- An emulator or Android device running Android 7.0 (API 24) or newer
- Internet access for Gradle dependencies and Firebase

### Run with Android Studio

1. Clone the repository:

```bash
git clone https://github.com/Pratheeksha26/TAILOR-SERVICE.git
```

2. Open the project directory in Android Studio.
3. Add `app/google-services.json` for your Firebase project.
4. Allow Gradle synchronization to complete.
5. Select an emulator or connected device.
6. Run the **app** configuration.

### Run from the terminal

Linux/macOS:

```bash
./gradlew assembleDebug
```

Windows:

```powershell
gradlew.bat assembleDebug
```

The debug APK is generated at:

```text
app/build/outputs/apk/debug/app-debug.apk
```

## Testing

Run local unit tests:

```bash
./gradlew test
```

Run all checks and build tasks:

```bash
./gradlew check
```

Android instrumented tests require a connected device or running emulator:

```bash
./gradlew connectedAndroidTest
```

The project currently includes the standard Android test source sets for JUnit and Espresso.

## Security Recommendations

- Restrict Firebase API access with appropriate authentication and Firestore Security Rules.
- Do not expose unrestricted write access to user, appointment, measurement, or admin collections.
- Validate role changes on the backend or through secure rules rather than relying only on the Android client.
- Keep `google-services.json` configuration separate from API secrets and private credentials.
- Add password validation, account recovery, email verification, and user deletion flows where appropriate.
- Add input validation and limits to prevent malformed Firestore documents.

## Potential Improvements

- Add a repository or service layer for Firebase operations
- Introduce a ViewModel and a unidirectional UI state pattern
- Move role and appointment authorization into hardened Firebase rules
- Add end-to-end appointment and measurement tests
- Add pagination for large user and appointment lists
- Support offline caching and synchronization
- Add loading, empty, error, and retry states consistently
- Improve accessibility and support for dark mode
- Add CI workflows for Gradle builds and tests
- Add screenshots and a demo APK
- Add a license file

## Contributing

1. Fork the repository.
2. Create a feature branch:

```bash
git checkout -b feature/your-feature-name
```

3. Make and test your changes.
4. Commit your changes:

```bash
git commit -m "Add your feature"
```

5. Push the branch and open a Pull Request:

```bash
git push origin feature/your-feature-name
```

## License

No license has been specified for this repository. Add a `LICENSE` file if you intend to make the project open source and choose the permissions and limitations that apply.

## Author

**Pratheeksha26**

- GitHub: [@Pratheeksha26](https://github.com/Pratheeksha26)

---

# 4. Phoenix-Aesthetic

**Phoenix Aesthetics** is a personalized fashion and skincare recommendation platform that leverages AI to deliver tailored style and beauty suggestions. The platform features two intelligent chatbots—one dedicated to **fashion** and the other to **skincare**—designed to provide users with recommendations based on individual preferences, such as **body type**, **skin concerns**, **allergies**, and more.

## ✨ Features

* 🧠 **Dual AI Chatbots**

  * **Fashion Bot**: Offers outfit suggestions, style tips, and wardrobe guidance based on your body type and style preferences.
  * **Skincare Bot**: Recommends skincare routines and products tailored to your skin type, allergies, and concerns.

* 🛍️ **Shop Here (Smart Shopping)**

  * A smart shopping assistant that functions like Google Shopping.
  * Utilizes web scraping to find and compare the best product options across the web.

* 🔍 **Advanced APIs Integration**

  * Powered by **Gemini API** for intelligent and engaging chatbot interactions.
  * Uses **SERP API** to perform real-time product searches and deliver relevant shopping results.

## 🔧 Tech Stack

* **Frontend**: HTML, CSS, JavaScript (or your chosen frontend framework)
* **Backend**: Python / Node.js (based on your implementation)
* **APIs**: Gemini API, SERP API
* **Web Scraping**: Custom Python scripts or Puppeteer/Selenium for extracting shopping data

## 🎯 Use Cases

* Get outfit suggestions that suit your body shape and fashion taste.
* Receive skincare product recommendations that are safe and effective for your skin.
* Search and compare fashion and skincare products from multiple online stores with ease.

## 🚀 Getting Started

To set up Phoenix Aesthetics on your local machine:

1. Clone the repository
2. Install dependencies (`pip install -r requirements.txt` or equivalent)
3. Set up API keys for Gemini and SERP in a `.env` file
4. Run the application (`python app.py` or `npm start`, depending on stack)

## 📦 Future Enhancements

* User profile and history saving
* Real-time chatbot learning and mood-based recommendations
* Integration with more e-commerce platforms for expanded search results

## 🧑‍🤝‍🧑 Contributors
- abhayr10
- Vyshnavi-S
- vanshigatti

---

# 5. Multi-Modal RAG System

## 🎯 System Overview

This is a comprehensive Multi-Modal Retrieval-Augmented Generation (RAG) system that combines multi-agent conversations, document question-answering, YouTube video analysis, and CSV data querying capabilities. The system leverages open-source models via Ollama and provides an intuitive web interface built with Gradio for users to interact with various data sources.

### 🌟 Key Capabilities

#### 🤖 Multi-Agent Assistant
- **Intelligent Routing**: Automatically routes queries to appropriate specialized agents
- **Document QA**: Extract insights from financial reports and SEC filings (EnerSys, Apple, NVIDIA)
- **YouTube Integration**: Search and analyze YouTube video content with transcript extraction
- **General Search**: Web search capabilities for current information
- **Conversational Interface**: Chat-based interaction with memory and thought process visualization

#### 📄 Document QA System
- **Financial Report Analysis**: Process SEC filings and annual reports with company-specific document mapping
- **Semantic Search**: Vector-based document retrieval using Pinecone
- **Page Citation**: Automatic page number references in answers with visual citations
- **Gallery Display**: Show relevant document pages as images in an organized gallery
- **Text-to-Speech**: Convert answers to audio using Google Text-to-Speech (gTTS)
- **Ollama Integration**: Uses Phi-3 mini model for answer generation with fallback mechanisms

#### 🎥 YouTube QA Agent
- **Transcript Extraction**: Automatic transcript retrieval from YouTube videos
- **Video Summarization**: AI-powered video content summarization using multiple Ollama models
- **Question Answering**: Ask specific questions about video content
- **Multiple Models**: Support for phi3:mini, mistral, llama3, gemma models
- **Model Selection**: Dynamic model selection for different use cases

#### 📊 SQL Agent
- **Natural Language to SQL**: Convert plain English queries to SQL using Ollama or rule-based fallback
- **CSV Processing**: Upload and analyze CSV files with automatic schema detection
- **Smart Column Matching**: Fuzzy matching for column names with enhanced error handling
- **Multiple Encodings**: Support for various CSV encodings (utf-8, latin-1, cp1252, iso-8859-1)
- **Query Validation**: Robust error handling with informative error messages
- **Model Integration**: Configurable Ollama model selection with availability checking

## 🏗️ Architecture

The system follows a modular architecture with four main components accessible through a unified Gradio interface:

<img src="Flow diagram/RAG_SYSTEM.png" alt="Architecture">


## 🔧 Core Components

### 1. Vector Database Integration
- **Pinecone**: Primary vector database for document embeddings
- **Sentence Transformers**: Generate embeddings using all-MiniLM-L6-v2 model
- **Document Mapping**: Company-specific PDF mapping (EnerSys, Apple, NVIDIA)
- **Retrieval System**: Semantic search with relevance scoring and page citations
- **Image Citations**: JSON-based image mapping for visual page references

### 2. Language Model Integration
- **Ollama**: Local LLM server with multiple model support
  - Primary: `phi3:mini` for fast responses
  - Alternative: `mistral`, `llama3`, `gemma` for specialized tasks
- **Health Checking**: Automatic Ollama availability detection
- **Fallback Mechanisms**: Rule-based responses when LLM is unavailable
- **Model Management**: Dynamic model selection and refresh capabilities
- **Timeout Handling**: Graceful handling of slow responses (180s timeout)

### 3. Data Processing Pipeline
- **PDF Processing**: Extract text with page mapping and image citations
- **CSV Processing**: Multi-encoding support with automatic schema detection
- **YouTube Processing**: Transcript extraction using youtube-transcript-api
- **Column Matching**: Fuzzy string matching for SQL query generation

### 4. Web Interface (Gradio)
- **Multi-Tab Interface**: Four specialized tabs for different functionalities
- **Real-time Processing**: Async handling with progress indicators
- **Interactive Elements**: Dropdowns, file uploads, model selection
- **Visual Feedback**: Status messages, error handling, and debug information

## ✨ Features

### 🤖 Multi-Agent Assistant
- **Conversational Interface**: Chat-based interaction with message history
- **Intelligent Routing**: Automatic query classification and agent selection
- **Debug Visibility**: Thought process and routing information display
- **Example Queries**: Pre-defined examples for different query types

### 📄 Document QA System
- **Company Selection**: Dropdown for EnerSys, Apple, NVIDIA documents
- **Answer Generation**: Context-aware responses with page citations
- **Visual Citations**: Gallery display of referenced document pages
- **Audio Output**: Text-to-speech functionality for accessibility
- **Page Reference**: Automatic [Page X] citations in responses

### 🎥 YouTube QA Agent
- **URL Processing**: Direct YouTube URL input with transcript fetching
- **Model Selection**: Choose between phi3:mini, mistral, llama3, gemma
- **Question Answering**: Interactive Q&A about video content
- **Video Summarization**: One-click video summary generation
- **Status Tracking**: Real-time status updates for transcript processing

### 📊 SQL Agent
- **File Upload**: Drag-and-drop CSV file support
- **Column Display**: Automatic column listing with data type information
- **Query Generation**: Natural language to SQL conversion
- **Model Toggle**: Enable/disable Ollama integration with fallback
- **Result Display**: Tabular result presentation with error handling

## 🔄 System Workflow

### 1. Multi-Agent Assistant Workflow
```
User Query → Query Analysis → Route to Appropriate Agent → Execute → Unified Response
```

### Document QA Workflow
```
User Upload PDF → Process & Chunk → Generate Embeddings → Store in Pinecone
                                                               ↓
User Query → Semantic Search → Retrieve Relevant Chunks → Generate Answer → Display with Citations
```

### YouTube QA Workflow
```
YouTube URL → Extract Transcript → Store Locally → Process with Ollama → Generate Responses
```

### SQL Agent Workflow
```
CSV Upload → Create SQLite DB → Natural Language Query → Generate SQL → Execute → Return Results
```

## 🛠️ Installation & Setup

### Prerequisites
- Python 3.8+
- Ollama installed and running locally on port 11434
- Pinecone account and API key
- Tavily API key

### Required Ollama Models
```bash
# Install recommended models
ollama pull phi3:mini      # Primary model (fast, efficient)
ollama pull mistral        # Alternative model
ollama pull llama3         # Advanced model
ollama pull gemma          # Google's model
```

### Python Dependencies
```bash
# Core dependencies
pip install gradio>=4.0.0
pip install pinecone-client
pip install sentence-transformers
pip install pandas
pip install requests
pip install python-dotenv
pip install Pillow

# Audio and video processing
pip install gtts
pip install youtube-transcript-api

# Optional dependencies
pip install sqlite3  # Usually included with Python
```

## ⚙️ Configuration

### Environment Variables
Create a `.env` file in the `llm_pipe/Ingestion_Retrieval` directory:
```env
api_key=your_pinecone_api_key_here
TAVILY_API_KEY=your_tavily_api_key_here
```

### Configuration Settings
The system uses the following default settings in `config.py`:
```python
PINECONE_API_KEY: str
INDEX_NAME: str = "document-analysis"
MODELS_DIR: str = "models"
EMBEDDING_MODEL: str = "all-mpnet-base-v2"
OLLAMA_API_BASE: str = "http://localhost:11434/api"
OLLAMA_MODEL: str = "phi3:mini"
```

### Company PDF Mapping
The system is configured with the following document mapping in `config.py`:
```python
COMPANY_PDF_MAPPING = {
    "enersys": ["EnerSys-2023-10K.pdf", "EnerSys-2017-10K.pdf"],
    "amazon": ["Amazon10k2022.pdf"],
    "apple": ["Apple_10-K-2021.pdf"],
    "nvidia": ["Nvidia.pdf"],
    "tesla": ["Tesla.pdf"],
    "lockheed": ["Lockheed_martin_10k.pdf"],
    "advent": ["Advent_Technologies_2022_10K.pdf"],
    "transdigm": ["TransDigm-2022-10K.pdf"]
}
```

### Directory Structure
```
project_root/
├── llm_pipe/
│   ├── Ingestion_Retrieval/
│   │   ├── pinecone_integration.py
│   │   ├── pinecone_retrieval.py
│   │   ├── document_chunker.py
│   │   ├── pdf_parser.py
│   │   ├── youtube_qa_agent.py
│   │   ├── __init__.py
│   │   └── .env
│   ├── gradio_app.py
│   ├── multi_agent.py
│   ├── multi_agent_tools.py
│   └── sql_agent.py
├── jsons/                 # Image citation mappings
├── pdfs/                  # Company PDF documents
├── page_images/          # Extracted page images
├── reports/              # Generated reports
├── notebooks/            # Jupyter notebooks
├── Flow diagram/         # System architecture diagrams
├── config.py             # Application configuration
├── requirements.txt      # Core dependencies
├── full-requirements.txt # All dependencies
├── docker-compose.yml    # Docker configuration
└── Dockerfile           # Docker build file
```

## 📖 Usage Guide

### Running the System

1. **First, ingest documents into Pinecone**:
```bash
python -m llm_pipe.Ingestion_Retrieval.pinecone_integration
```

2. **Then, start the Gradio interface**:
```bash
python -m llm_pipe.gradio_app
```

### 🤖 Multi-Agent Assistant
1. **Ask Questions**: Type questions about companies, YouTube content, or general topics
2. **View Routing**: Check the "Agent's Thought Process" accordion for debug info
3. **Clear Chat**: Use the clear button to reset conversation history
4. **Example Queries**: Use provided examples as templates

### 📄 Document QA System
1. **Select Company**: Choose from EnerSys, Apple, or NVIDIA documents
2. **Enter Query**: Ask specific questions about financial data or business operations
3. **View Results**: Get AI-generated answers with page citations
4. **Visual Citations**: Review source pages in the gallery
5. **Audio Playback**: Listen to the generated response

### 🎥 YouTube QA Agent
1. **Enter URL**: Paste YouTube video URL
2. **Select Model**: Choose appropriate Ollama model for your use case
3. **Fetch Transcript**: Extract video transcript
4. **Ask Questions**: Query specific aspects of the video content
5. **Summarize**: Generate concise video summaries

### 📊 SQL Agent
1. **Upload CSV**: Select CSV file (supports multiple encodings)
2. **Review Columns**: Check available columns and data types
3. **Configure Model**: Enable/disable Ollama integration
4. **Natural Query**: Ask questions in plain English
5. **View Results**: Examine generated SQL and query results

## 🔌 API Integration

### Ollama API Endpoints
- **Health Check**: `GET http://localhost:11434/tags`
- **Generate**: `POST http://localhost:11434/generate`
- **Model List**: `GET http://localhost:11434/tags`

### Key Functions
```python
# Document QA
process_query_and_generate(company, query)

# YouTube processing
handle_url_submit(url)
answer_question(question, url, model)
summarize_transcript(url, model)

# SQL processing
process_query_sql(csv_file, query, model, use_ollama)

# Multi-agent routing
invoke(message, history)
```

## 🐛 Troubleshooting

### Common Issues

#### Ollama Connection Problems
```bash
# Check Ollama status
curl http://localhost:11434/tags

# Restart Ollama service
ollama serve
```

**Solution**: Ensure Ollama is running and accessible on port 11434

#### Pinecone Authentication
```
Error: Pinecone API key not found
```
**Solution**: Verify `.env` file contains valid `PINECONE_API_KEY`

#### CSV Processing Issues
```
UnicodeDecodeError: 'utf-8' codec can't decode
```
**Solution**: System automatically tries multiple encodings (latin-1, cp1252, iso-8859-1)

#### Model Availability
```
Warning: phi3:mini not found in Ollama
```
**Solution**: Install required models using `ollama pull phi3:mini`

#### Memory Issues
```
CUDA out of memory
```
**Solution**: Use smaller models or CPU-based inference

### Performance Optimization

#### Model Selection Guidelines
- **phi3:mini**: Best for speed and efficiency (recommended default)
- **mistral**: Good balance of speed and accuracy
- **llama3**: Higher accuracy, slower response
- **gemma**: Google's optimized model

#### Vector Database Optimization
- Use appropriate index dimensions for your embedding model
- Implement batch processing for large document sets
- Regular index maintenance and optimization

#### Query Performance
- Implement query result caching where possible
- Use connection pooling for database operations
- Optimize chunk sizes for document retrieval

## 🚀 Future Enhancements

### Planned Features
- **Multi-language Support**: Support for non-English documents and queries
- **Advanced Analytics**: Query performance metrics and usage analytics
- **Batch Processing**: Handle multiple files simultaneously
- **API Integration**: RESTful API for external applications
- **User Management**: Authentication and session management

### Technical Improvements
- **Caching Layer**: Redis integration for faster response times
- **Model Fine-tuning**: Domain-specific model adaptations
- **Hybrid Search**: Combine semantic and keyword search
- **Container Deployment**: Docker and Kubernetes support
- **Monitoring**: Health checks and performance monitoring

### UI/UX Enhancements
- **Dark Mode**: Theme switching capabilities
- **Mobile Responsiveness**: Better mobile device support
- **Export Functions**: Save results to various formats
- **Advanced Filters**: Query filtering and sorting options

## 📊 System Requirements

### Minimum Requirements
- **CPU**: 4-core processor
- **RAM**: 8GB (16GB recommended)
- **Storage**: 10GB free space
- **Network**: Internet connection for Pinecone and YouTube APIs

### Recommended Requirements
- **CPU**: 8-core processor with GPU support
- **RAM**: 16GB or higher
- **Storage**: SSD with 20GB+ free space
- **GPU**: NVIDIA GPU with 4GB+ VRAM (for faster model inference)

---

*This documentation provides a comprehensive overview of the Multi-Modal RAG system. For specific implementation details and advanced configuration options, refer to the source code and configuration files.*

---

# 6. Sentiment Analysis of Women’s Clothing Reviews
A machine-learning project that analyzes customer reviews from an e-commerce clothing dataset and predicts whether a review has a Good (positive) or Poor (negative) sentiment.

## Table of Contents

- [Overview](#overview)
- [Dataset](#dataset)
- [Project Objectives](#project-objectives)
- [Methodology](#methodology)
- [Models Used](#models-used)
- [Model Performance](#model-performance)
- [Results](#results)
- [Repository Structure](#repository-structure)
- [Requirements](#requirements)
- [Installation](#installation)
- [Usage](#usage)
- [Known Limitations](#known-limitations)
- [Future Improvements](#future-improvements)
- [Contributing](#contributing)
- [License](#license)

## Overview

Customer reviews contain valuable information about product quality, fit, style, and customer satisfaction. This project uses natural language processing and machine-learning techniques to classify clothing reviews.

The original five-point ratings are converted into a binary sentiment target:

- `0` — Poor review: ratings 1 or 2
- `1` — Good review: ratings 3, 4, or 5

The notebook compares several classification algorithms using review text and positive-feedback counts as input features.

## Dataset

The project uses **Womens Clothing E-Commerce Reviews.csv**, which contains 23,486 records.

### Dataset Columns

| Column | Description |
|---|---|
| Age | Age of the reviewer |
| Review Text | Customer-written review |
| Rating | Product rating from 1 to 5 |
| Positive Feedback Count | Number of users who found the review helpful |
| Division Name | Clothing division |
| Department Name | Clothing department |
| Class Name | Specific clothing category |

The following original columns are removed from the notebook:

- Title
- Unnamed: 0
- Clothing ID
- Recommended IND

## Project Objectives

The project aims to:

- Perform exploratory data analysis
- Handle missing and empty review values
- Convert numerical ratings into binary sentiment labels
- Transform review text into numerical features with TF-IDF
- Compare multiple supervised classification algorithms
- Evaluate models with classification metrics and confusion matrices
- Demonstrate sentiment prediction on a custom review

## Methodology

### 1. Data Import

The CSV dataset is loaded with Pandas:

```python
df = pd.read_csv("Womens Clothing E-Commerce Reviews.csv")
```

> Update the CSV path in the notebook if the file is not in the notebook’s current working directory.

### 2. Missing Value Handling

- Empty review strings are replaced with missing values.
- Missing review values are filled with `"No Review"`.
- Rows containing remaining missing values are removed.

```python
df["Review Text"].replace("", np.nan, inplace=True)
df["Review Text"].fillna("No Review", inplace=True)
df.dropna(axis=0, inplace=True)
```

### 3. Target Variable Creation

The original rating scale is converted into two categories:

```python
df.replace({"Rating": {1: 0, 2: 0, 3: 1, 4: 1, 5: 1}}, inplace=True)
```

### 4. Data Splitting

The dataset is divided into:

- 70% training data
- 30% testing data

The split is stratified to preserve the proportion of both sentiment classes.

```python
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    stratify=y,
    train_size=0.7,
    random_state=42529
)
```

### 5. Text Vectorization

The `Review Text` column is converted to TF-IDF vectors using scikit-learn:

```python
vectorizer = TfidfVectorizer()
X_train_vec = vectorizer.fit_transform(X_train["Review Text"])
X_test_vec = vectorizer.transform(X_test["Review Text"])
```

TF-IDF features are combined with `Positive Feedback Count` before model training.

### 6. Model Training

The following classifiers are trained and evaluated:

- Multinomial Naive Bayes
- Random Forest
- Logistic Regression
- K-Nearest Neighbors

## Models Used

### Multinomial Naive Bayes

A probabilistic classifier that works particularly well with TF-IDF and word-frequency features.

### Random Forest

An ensemble of decision trees that captures complex patterns by combining multiple trees.

### Logistic Regression

A linear classifier that estimates the probability of a review belonging to each sentiment category.

### K-Nearest Neighbors

A distance-based classifier that assigns sentiment according to the classes of nearby training samples.

## Model Performance

The test set contains 7,042 reviews.

| Model | Accuracy |
|---|---:|
| Logistic Regression | 90.90% |
| Random Forest | 89.88% |
| Naive Bayes | 89.75% |
| K-Nearest Neighbors | 89.58% |

### Logistic Regression Classification Report

| Class | Precision | Recall | F1-score | Support |
|---|---:|---:|---:|---:|
| Poor / 0 | 0.67 | 0.22 | 0.33 | 722 |
| Good / 1 | 0.92 | 0.99 | 0.95 | 6320 |

Logistic Regression achieved the highest overall accuracy, but the dataset is strongly imbalanced: 6320 of the 7042 test samples belong to the good-review class.

Because of this imbalance:

- Accuracy may overstate real performance.
- The poor-review class has substantially lower recall.
- Precision, recall, F1-score, macro averages, and class-balanced sampling should be considered during further analysis.

## Results

The notebook includes:

- Department review-count visualizations
- Division review-count visualizations
- Dataset information and shape
- Missing-value summaries
- Rating distributions
- Accuracy scores
- Classification reports
- A confusion matrix
- Prediction for a custom review

Example custom prediction:

```python
new_review_text = "The dress is best"
new_review_feedback = 66

predicted_rating = model.predict(new_review_combined)
# Predicted Rating: 1
```

The result `1` represents a **good review**.

## Repository Structure

```text
Sentiment_Analysis/
├── README.md
├── Women_Clothing_Review.ipynb
└── Womens Clothing E-Commerce Reviews.csv
```

## Requirements

Install Python 3 and the following packages:

```text
pandas
numpy
nltk
scikit-learn
matplotlib
seaborn
jupyter
```

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/Pratheeksha26/Sentiment_Analysis.git
cd Sentiment_Analysis
```

### 2. Create a virtual environment

```bash
python -m venv .venv
```

Activate it:

**Windows**

```bash
.venv\Scripts\activate
```

**Linux or macOS**

```bash
source .venv/bin/activate
```

### 3. Install dependencies

```bash
pip install pandas numpy nltk scikit-learn matplotlib seaborn jupyter
```

### 4. Download NLTK resources

The notebook imports NLTK, so download the required resources when executing relevant preprocessing:

```python
import nltk
nltk.download("stopwords")
nltk.download("punkt")
```

## Usage

Start Jupyter Notebook:

```bash
jupyter notebook
```

Open `Women_Clothing_Review.ipynb` and run the cells sequentially.

Before running, change the dataset path if necessary:

```python
df = pd.read_csv("Womens Clothing E-Commerce Reviews.csv")
```

## Known Limitations

- The notebook uses only basic text preprocessing and TF-IDF.
- The binary labels combine neutral ratings (`3`) with positive ratings.
- The classes are highly imbalanced.
- A local Windows dataset path is hardcoded in the notebook.
- The final prediction uses the last model from the training loop.
- The notebook has not included text cleaning with regex or stop-word removal despite importing the required libraries.
- Numerical and TF-IDF features are combined with `numpy.hstack`, which creates a dense matrix and may consume considerable memory for a large dataset.

## Future Improvements

- Add regex-based text cleaning
- Remove stop words
- Apply stemming or lemmatization
- Use n-grams instead of individual words only
- Implement class weighting or oversampling
- Add cross-validation and hyperparameter tuning
- Include `SVC` and Gradient Boosting models already imported in the notebook
- Evaluate macro F1 and ROC-AUC
- Compare dense and sparse feature representations
- Create reusable preprocessing and prediction functions
- Build a command-line interface or web application
- Add unit tests and experiment tracking
- Save the vectorizer and trained model using `joblib`

## Contributing

Contributions are welcome.

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Open a pull request describing the update

## License

No license has been specified for this repository. Add a license file before permitting commercial or open-source reuse.

---

# 7. Movie Recommendation System

## Movie Recommendation System: Powered by Close Match Algorithm
Movie Recommendation System is a groundbreaking recommendation system engineered specifically for movie enthusiasts. Powered by the Close Match algorithm, Movie Recommendation System meticulously analyzes user inputs, accommodating even the subtlest variations, to suggest movies that closely align with users' preferences.

## Close Match Precision: 
Movie Recommendation System's Close Match algorithm ensures unparalleled accuracy, making it adept at handling typos, misspellings, or minor deviations in movie titles. Users can expect spot-on movie suggestions, enhancing their cinematic journey.

## Tailored Movie Suggestions: 
Whether you're into classics, thrillers, or rom-coms, Movie Recommendation System tailors its recommendations based on your movie choices. Explore a world of cinematic brilliance with handpicked suggestions that match your unique taste.

## Seamless Movie Discovery: 
Discovering movies has never been this intuitive. Movie Recommendation System simplifies the movie-search experience, offering a curated selection of films akin to your cinematic interests. Dive into a cinematic adventure that resonates with your preferences.

## Objective
The objective of this Movie Recommendation System is to provide users with highly accurate and personalized movie suggestions based on their preferences and inputs. Utilizing the Close Match algorithm, this system aims to offer spot-on recommendations, even accommodating minor deviations in movie titles. By tailoring suggestions to individual tastes and ensuring a seamless user experience, this system strives to enhance user engagement and satisfaction, making movie discovery an enjoyable and effortless process for every user.