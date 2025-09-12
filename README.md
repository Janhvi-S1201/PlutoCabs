# PlutoCabs – Ride Sharing / Cab Booking System

PlutoCabs is a web-based **ride-sharing and cab booking platform** built as a college project.  
It allows users (riders) to book cabs, while drivers can accept ride requests and manage their trips.  
The system provides seamless ride booking, driver allocation, fare estimation, and payment integration.

---

## 🚀 Features

### For Riders
- Register, login, and manage profile
- Request a ride with pickup & drop-off
- View assigned driver details
- Track ride status (requested → accepted → started → completed)
- View ride history
- Make payments securely

### For Drivers
- Register & login with vehicle details
- Accept or reject ride requests
- Update ride status (accepted, started, completed)
- View daily/weekly earnings

### General
- Secure authentication system
- Fare calculation
- Payment gateway integration (mock for now)
- Admin monitoring & system reporting

---

## 🛠️ Tech Stack

### Frontend
- HTML5, CSS3, JavaScript
- Responsive design (Flexbox/Grid, media queries)

### Backend
- Java with Spring Boot
- REST APIs for ride, user, driver, and payment modules

### Database
- MySQL (user accounts, ride history, transactions)

### Tools
- Git & GitHub for version control
- UML diagrams for planning (Class Diagram, Sequence Diagram)
- SDLC Model: Agile / Incremental

---



## 📂 Project Structure

PlutoCabs/
│── README.md
│── .gitignore
│── package.json / pom.xml          # (depends: NodeJS frontend OR Spring Boot backend build)
│── index.html                      # Static homepage (UI entry point if frontend only)
│
├── frontend/                       # All client-side code
│   ├── assets/
│   │   ├── css/
│   │   │   ├── style.css           # Global styles
│   │   │   ├── header.css
│   │   │   ├── footer.css
│   │   │   └── pages/              # Page-specific styles
│   │   ├── js/
│   │   │   ├── app.js              # Common functions (API calls, UI logic)
│   │   │   ├── booking.js          # Ride booking logic (frontend)
│   │   │   ├── payment.js          # Payment UI integration
│   │   │   └── auth.js             # Login/Register JS
│   │   ├── img/                    # Logos, icons, assets
│   │   └── fonts/                  # Custom fonts (if any)
│   │
│   ├── pages/
│   │   ├── home.html               # Homepage
│   │   ├── book.html               # Ride booking page
│   │   ├── pricing.html            # Fare estimator
│   │   ├── account.html            # User account dashboard
│   │   ├── driver.html             # Driver dashboard
│   │   ├── contact.html            # Contact page
│   │   ├── faq.html                # FAQs / Support
│   │   ├── terms.html              # Terms & Conditions
│   │   └── privacy.html            # Privacy Policy
│   │
│   └── components/                 # Reusable HTML components
│       ├── header.html
│       └── footer.html
│
├── backend/                        # Java Spring Boot backend
│   ├── src/main/java/com/plutocabs/
│   │   ├── PlutoCabsApplication.java
│   │   ├── controller/             # REST controllers
│   │   │   ├── UserController.java
│   │   │   ├── RiderController.java
│   │   │   ├── DriverController.java
│   │   │   ├── RideController.java
│   │   │   └── PaymentController.java
│   │   ├── model/                  # Entities
│   │   │   ├── User.java
│   │   │   ├── Rider.java
│   │   │   ├── Driver.java
│   │   │   ├── Ride.java
│   │   │   └── Payment.java
│   │   ├── repository/             # Data access
│   │   │   ├── UserRepository.java
│   │   │   ├── RiderRepository.java
│   │   │   ├── DriverRepository.java
│   │   │   ├── RideRepository.java
│   │   │   └── PaymentRepository.java
│   │   ├── service/                # Business logic
│   │   │   ├── UserService.java
│   │   │   ├── RiderService.java
│   │   │   ├── DriverService.java
│   │   │   ├── RideService.java
│   │   │   └── PaymentService.java
│   │   └── dto/                    # Data transfer objects
│   │       ├── RideRequestDTO.java
│   │       └── PaymentDTO.java
│   │
│   └── src/main/resources/
│       ├── application.properties  # DB config, server port
│       ├── static/                 # Optional static files
│       └── templates/              # Thymeleaf/JSP if server-rendered
│
├── database/
│   ├── schema.sql                  # DB schema (tables: users, riders, drivers, rides, payments)
│   └── seed.sql                    # Sample data
│
└── docs/
    ├── UML_Diagrams/
    │   ├── class_diagram.png
    │   └── sequence_diagram.png
    ├── project_report.docx
    └── README_technical.md         # For developers
