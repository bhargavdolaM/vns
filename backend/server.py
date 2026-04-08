from dotenv import load_dotenv
from pathlib import Path

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

from fastapi import FastAPI
from starlette.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr
import os
import logging
import resend
import asyncio

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# Resend setup
resend.api_key = os.environ.get('RESEND_API_KEY', '')
SENDER_EMAIL = os.environ.get('SENDER_EMAIL', 'onboarding@resend.dev')
NOTIFICATION_EMAIL = os.environ.get('NOTIFICATION_EMAIL', 'himabindu3574@gmail.com')

# Create FastAPI app
app = FastAPI(title="VNS Talent Hub API")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=os.environ.get('FRONTEND_URL', 'http://localhost:3000').split(','),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Email sending function
async def send_email_async(to_email: str, subject: str, html_content: str):
    """Send email asynchronously using Resend"""
    params = {
        "from": SENDER_EMAIL,
        "to": [to_email],
        "subject": subject,
        "html": html_content
    }
    
    try:
        email_result = await asyncio.to_thread(resend.Emails.send, params)
        logger.info(f"Email sent successfully to {to_email}")
        return email_result
    except Exception as e:
        logger.error(f"Failed to send email: {str(e)}")
        return None

# Define Models
class ContactSubmission(BaseModel):
    name: str
    email: EmailStr
    phone: str
    message: str

class DemoBooking(BaseModel):
    name: str
    email: EmailStr
    phone: str
    course: str

# Course data
COURSES_DATA = {
    "data-analytics": {
        "title": "Data Analytics",
        "duration": "6 months",
        "fees": "₹60,000",
        "demand_rating": 4.8,
        "description": "Master data analysis with Excel, SQL, Python, and visualization tools",
        "curriculum": [
            "Introduction to Data Analytics & Business Intelligence",
            "Data Lifecycle: Collection, Cleaning, Analysis, Visualization",
            "Microsoft Excel: Advanced Formulas (VLOOKUP, INDEX-MATCH)",
            "Excel Power Query: Data Transformation & Cleaning",
            "Pivot Tables & Pivot Charts for Summarization",
            "Statistics 101: Mean, Median, Mode, Standard Deviation",
            "Probability Distributions & Central Limit Theorem",
            "Hypothesis Testing: P-Values and Z-Tests",
            "SQL Basics: SELECT, FROM, WHERE, and Operators",
            "SQL Joins: Inner, Left, Right, Full, and Cross Joins",
            "SQL Aggregations: GROUP BY, HAVING, and COUNT",
            "SQL Advanced: Window Functions (RANK, Lead/Lag)",
            "Python Fundamentals: Data Types, Lists, and Dictionaries",
            "Control Flow in Python: If-statements and For-loops",
            "NumPy: Array Manipulation and Numerical Operations",
            "Pandas 1: DataFrames and Series Ingestion",
            "Pandas 2: Handling Missing Data and Duplicates",
            "Pandas 3: Grouping, Merging, and Pivoting",
            "Data Visualization with Matplotlib",
            "Advanced Visualization with Seaborn",
            "Exploratory Data Analysis (EDA) Techniques",
            "Introduction to Regression Analysis",
            "Time Series Analysis & Forecasting",
            "Storytelling with Data: Designing Executive Summaries",
            "Data Ethics & Privacy (GDPR/HIPAA)",
            "Connecting Python to SQL Databases",
            "Web Scraping for Data Collection (BeautifulSoup)",
            "NoSQL Basics: Introduction to MongoDB",
            "Big Data Overview: Hadoop and Spark",
            "Final Capstone: End-to-End Analysis Project"
        ]
    },
    "cyber-security": {
        "title": "Cyber Security",
        "duration": "2-4 months",
        "fees": "₹30,000 - ₹50,000",
        "demand_rating": 4.9,
        "description": "Learn ethical hacking, network security, and penetration testing",
        "curriculum": [
            "Networking Fundamentals: TCP/IP vs. OSI Model",
            "Common Protocols: HTTP, DNS, DHCP, FTP, SSH",
            "Introduction to Cryptography: Symmetric vs. Asymmetric",
            "Hashing Algorithms: MD5, SHA-256, and Salts",
            "Linux for Security: Command Line and Permissions",
            "Windows Security & Active Directory Basics",
            "Information Security Governance (CIA Triad)",
            "Physical Security and Social Engineering",
            "Footprinting & Reconnaissance (Nmap, Shodan)",
            "Scanning Networks & Vulnerability Analysis",
            "System Hacking: Password Cracking & Escalation",
            "Malware Analysis: Trojans, Viruses, and Worms",
            "Sniffing & Man-in-the-Middle (MITM) Attacks",
            "Web Application Security: OWASP Top 10",
            "SQL Injection: Detection and Mitigation",
            "Cross-Site Scripting (XSS) and CSRF",
            "Wireless Network Security (WEP/WPA2/WPA3)",
            "Firewall Technologies: Stateless vs. Stateful",
            "Intrusion Detection & Prevention Systems (IDS/IPS)",
            "End-to-End Capstone: Penetration Testing Project"
        ]
    },
    "web-development": {
        "title": "Web Development",
        "duration": "3-4 months",
        "fees": "₹40,000 - ₹60,000",
        "demand_rating": 4.7,
        "description": "Full-stack web development with React, Node.js, and databases",
        "curriculum": [
            "HTML5 Fundamentals and Semantic Markup",
            "CSS3: Flexbox and Grid Layout",
            "Responsive Design and Mobile-First Approach",
            "JavaScript ES6+: Modern JavaScript Features",
            "DOM Manipulation and Event Handling",
            "Asynchronous JavaScript: Promises and Async/Await",
            "React Fundamentals: Components and Hooks",
            "State Management with Context API",
            "React Router for Navigation",
            "Node.js Basics and Express Framework",
            "REST API Design and Best Practices",
            "Database Fundamentals: SQL vs. NoSQL",
            "MongoDB: Document-Based Database",
            "SQL: MySQL and PostgreSQL",
            "Authentication and Authorization",
            "Password Hashing and Security Best Practices",
            "Deployment: Heroku, Vercel, and AWS",
            "Version Control: Git and GitHub",
            "Testing: Unit Tests and Integration Tests",
            "Final Capstone: Full-Stack Application"
        ]
    },
    "python-programming": {
        "title": "Python Programming",
        "duration": "3 months",
        "fees": "₹35,000",
        "demand_rating": 4.9,
        "description": "Master Python from basics to advanced - perfect for beginners and career switchers",
        "curriculum": [
            "Python Basics: Syntax and Data Types",
            "Variables, Operators, and Control Flow",
            "Functions and Modules",
            "Object-Oriented Programming (OOP)",
            "File Handling and Exception Handling",
            "Working with Libraries: NumPy, Pandas",
            "Web Scraping with BeautifulSoup",
            "Regular Expressions (Regex)",
            "Decorators and Generators",
            "Unit Testing and Debugging",
            "Working with APIs",
            "Game Development with Pygame",
            "Automation Scripts",
            "Final Capstone: Complete Python Project"
        ]
    },
    "cloud-computing": {
        "title": "Cloud Computing (AWS)",
        "duration": "4 months",
        "fees": "₹50,000",
        "demand_rating": 4.8,
        "description": "Learn AWS infrastructure, deployment, and scaling for modern applications",
        "curriculum": [
            "Cloud Computing Fundamentals",
            "AWS Account Setup and IAM",
            "EC2: Elastic Compute Cloud",
            "S3: Simple Storage Service",
            "RDS: Relational Database Service",
            "Lambda: Serverless Computing",
            "VPC: Virtual Private Cloud",
            "CloudFront: Content Delivery",
            "Auto-Scaling and Load Balancing",
            "CloudFormation: Infrastructure as Code",
            "Monitoring and Logging",
            "Security Best Practices",
            "Cost Optimization",
            "Final Capstone: Deploy Production Application"
        ]
    },
    "machine-learning": {
        "title": "Machine Learning",
        "duration": "5 months",
        "fees": "₹60,000",
        "demand_rating": 4.9,
        "description": "Build intelligent systems using ML algorithms and deep learning techniques",
        "curriculum": [
            "ML Fundamentals and Algorithms",
            "Supervised Learning: Regression",
            "Supervised Learning: Classification",
            "Unsupervised Learning: Clustering",
            "Dimensionality Reduction",
            "Feature Engineering",
            "Model Evaluation and Validation",
            "Ensemble Methods",
            "Decision Trees and Random Forests",
            "Support Vector Machines (SVM)",
            "Neural Networks Basics",
            "Deep Learning with TensorFlow",
            "Natural Language Processing (NLP)",
            "Final Capstone: Real-world ML Project"
        ]
    },
    "java-development": {
        "title": "Java Development",
        "duration": "4 months",
        "fees": "₹45,000",
        "demand_rating": 4.7,
        "description": "Build enterprise-grade applications with Java and Spring Framework",
        "curriculum": [
            "Java Basics and OOP Concepts",
            "Collections Framework",
            "Exception Handling",
            "Multithreading and Concurrency",
            "File I/O and Serialization",
            "Design Patterns",
            "Spring Framework Basics",
            "Spring Boot Development",
            "REST API Development",
            "Database Integration with JPA",
            "Integration Testing",
            "Maven and Build Tools",
            "Microservices Architecture",
            "Final Capstone: Enterprise Application"
        ]
    },
    "devops": {
        "title": "DevOps Engineering",
        "duration": "4 months",
        "fees": "₹55,000",
        "demand_rating": 4.8,
        "description": "Master containerization, CI/CD, and infrastructure automation",
        "curriculum": [
            "DevOps Principles and Culture",
            "Linux Fundamentals",
            "Shell Scripting",
            "Git and Version Control",
            "Docker: Containerization",
            "Docker Compose and Networking",
            "Kubernetes: Orchestration",
            "CI/CD Pipelines with Jenkins",
            "GitLab CI/CD",
            "Infrastructure as Code (Terraform)",
            "Configuration Management (Ansible)",
            "Monitoring and Logging Stack",
            "Cloud Deployment and Management",
            "Final Capstone: Complete DevOps Setup"
        ]
    },
    "mobile-development": {
        "title": "Mobile Development",
        "duration": "4 months",
        "fees": "₹45,000",
        "demand_rating": 4.7,
        "description": "Build native iOS and Android apps using React Native and Flutter",
        "curriculum": [
            "Mobile Development Fundamentals",
            "React Native Basics",
            "Components and Styling",
            "State Management",
            "Navigation in React Native",
            "API Integration",
            "Local Storage and Databases",
            "Authentication and Security",
            "Performance Optimization",
            "Testing Mobile Applications",
            "App Publishing Process",
            "Firebase Integration",
            "Push Notifications",
            "Final Capstone: Production Mobile App"
        ]
    }
}

# Routes

@app.get("/")
async def read_root():
    return {"message": "VNS Talent Hub API", "status": "running"}

@app.get("/api/courses")
async def get_courses():
    """Get all available courses"""
    courses = []
    for slug, data in COURSES_DATA.items():
        courses.append({
            "slug": slug,
            **data
        })
    return {"courses": courses}

@app.get("/api/courses/{course_slug}")
async def get_course(course_slug: str):
    """Get course details by slug"""
    if course_slug not in COURSES_DATA:
        return {"error": "Course not found"}, 404
    
    return {
        "slug": course_slug,
        **COURSES_DATA[course_slug]
    }

@app.post("/api/contact")
async def submit_contact(input: ContactSubmission):
    """Submit contact form"""
    
    # Email to admin
    html_content = f"""
    <html>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
            <h2 style="color: #002FA7;">New Contact Form Submission - VNS Talent Hub</h2>
            <p><strong>Name:</strong> {input.name}</p>
            <p><strong>Email:</strong> {input.email}</p>
            <p><strong>Phone:</strong> {input.phone}</p>
            <p><strong>Message:</strong></p>
            <p style="background: #f4f4f5; padding: 15px; border-left: 4px solid #002FA7;">
                {input.message}
            </p>
            <hr style="border: none; border-top: 1px solid #ddd; margin: 20px 0;">
            <p style="color: #666; font-size: 12px;">
                Contact them at: {input.email} | {input.phone}
            </p>
        </body>
    </html>
    """
    
    # Send email asynchronously
    asyncio.create_task(send_email_async(
        NOTIFICATION_EMAIL,
        f"New Contact Form: {input.name}",
        html_content
    ))
    
    return {"status": "success", "message": "Message sent! We will contact you soon."}

@app.post("/api/demo-booking")
async def book_demo(input: DemoBooking):
    """Book a demo class"""
    
    # Email to admin
    html_content = f"""
    <html>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
            <h2 style="color: #002FA7;">New Demo Class Booking - VNS Talent Hub</h2>
            <p><strong>Name:</strong> {input.name}</p>
            <p><strong>Email:</strong> {input.email}</p>
            <p><strong>Phone:</strong> {input.phone}</p>
            <p><strong>Course:</strong> <span style="color: #002FA7; font-weight: bold;">{input.course}</span></p>
            <hr style="border: none; border-top: 1px solid #ddd; margin: 20px 0;">
            <p style="font-size: 14px; color: #666;">
                Please contact the student to schedule the demo class.
            </p>
        </body>
    </html>
    """
    
    # Send email asynchronously
    asyncio.create_task(send_email_async(
        NOTIFICATION_EMAIL,
        f"Demo Class Request: {input.name} - {input.course}",
        html_content
    ))
    
    return {"status": "success", "message": "Demo booking scheduled! We will contact you soon."}

# Health check
@app.get("/health")
async def health():
    return {"status": "healthy"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
