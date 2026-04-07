from dotenv import load_dotenv
from pathlib import Path

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

from fastapi import FastAPI, APIRouter, HTTPException, Request, Response, Depends
from fastapi.responses import FileResponse, StreamingResponse
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone, timedelta
from io import BytesIO
from reportlab.lib.pagesizes import letter, A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, PageBreak
from reportlab.lib.enums import TA_CENTER, TA_LEFT
import resend
import asyncio
import bcrypt
import jwt
from bson import ObjectId

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Resend setup
resend.api_key = os.environ.get('RESEND_API_KEY', '')
SENDER_EMAIL = os.environ.get('SENDER_EMAIL', 'onboarding@resend.dev')
NOTIFICATION_EMAIL = os.environ.get('NOTIFICATION_EMAIL', 'himabindu3574@gmail.com')

# JWT Setup
JWT_SECRET = os.environ.get('JWT_SECRET', 'default-secret-change-in-production')
JWT_ALGORITHM = "HS256"

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# Password hashing functions
def hash_password(password: str) -> str:
    salt = bcrypt.gensalt()
    hashed = bcrypt.hashpw(password.encode("utf-8"), salt)
    return hashed.decode("utf-8")

def verify_password(plain_password: str, hashed_password: str) -> bool:
    return bcrypt.checkpw(plain_password.encode("utf-8"), hashed_password.encode("utf-8"))

# JWT functions
def create_access_token(user_id: str, email: str) -> str:
    payload = {
        "sub": user_id,
        "email": email,
        "exp": datetime.now(timezone.utc) + timedelta(minutes=15),
        "type": "access"
    }
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGORITHM)

def create_refresh_token(user_id: str) -> str:
    payload = {
        "sub": user_id,
        "exp": datetime.now(timezone.utc) + timedelta(days=7),
        "type": "refresh"
    }
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGORITHM)

# Auth dependency
async def get_current_user(request: Request) -> dict:
    token = request.cookies.get("access_token")
    if not token:
        auth_header = request.headers.get("Authorization", "")
        if auth_header.startswith("Bearer "):
            token = auth_header[7:]
    if not token:
        raise HTTPException(status_code=401, detail="Not authenticated")
    try:
        payload = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGORITHM])
        if payload.get("type") != "access":
            raise HTTPException(status_code=401, detail="Invalid token type")
        user = await db.users.find_one({"_id": ObjectId(payload["sub"])})
        if not user:
            raise HTTPException(status_code=401, detail="User not found")
        user["_id"] = str(user["_id"])
        user.pop("password_hash", None)
        return user
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token expired")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid token")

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
        # Don't raise exception - we don't want email failure to block the main operation
        return None

# Define Models
class ContactSubmission(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    phone: str
    message: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class ContactSubmissionCreate(BaseModel):
    name: str
    email: EmailStr
    phone: str
    message: str

class DemoBooking(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    phone: str
    course: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class DemoBookingCreate(BaseModel):
    name: str
    email: EmailStr
    phone: str
    course: str

class InterviewUpdate(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    company: Optional[str] = None
    description: str
    date: str
    category: str  # "hiring_drive", "interview_questions", "market_trends"
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class InterviewUpdateCreate(BaseModel):
    title: str
    company: Optional[str] = None
    description: str
    date: str
    category: str

class LoginRequest(BaseModel):
    email: EmailStr
    password: str

class UserResponse(BaseModel):
    id: str
    email: str
    name: str
    role: str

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
            "Honeypots and Deception Technology",
            "Cloud Security Fundamentals (AWS/Azure)",
            "Identity & Access Management (IAM)",
            "Incident Response Lifecycle",
            "Digital Forensics: Evidence Collection & Analysis",
            "SIEM Tools: Splunk and ELK Stack",
            "Penetration Testing Methodologies",
            "Risk Management Frameworks (NIST, ISO 27001)",
            "Compliance: GDPR, SOC2, and PCI-DSS",
            "Mobile Platform Security (iOS/Android)",
            "IoT and Operational Technology (OT) Security"
        ]
    },
    "power-bi": {
        "title": "Power BI",
        "duration": "2 months",
        "fees": "₹25,000",
        "demand_rating": 4.7,
        "description": "Master business intelligence and data visualization with Power BI",
        "curriculum": [
            "Introduction to Power BI Desktop, Service, and Mobile",
            "Data Sourcing: Excel, SQL, Web, and PDF",
            "Power Query: Splitting Columns and Merging Queries",
            "Power Query: Unpivoting Data and Transposing",
            "Data Modeling: Star Schema vs. Snowflake Schema",
            "Relationship Management: One-to-Many and Many-to-Many",
            "Introduction to DAX (Data Analysis Expressions)",
            "DAX Measures vs. Calculated Columns",
            "Essential DAX: SUM, AVERAGE, MIN, MAX",
            "Logical DAX: IF, SWITCH, AND, OR",
            "Filter Context and Row Context in DAX",
            "The CALCULATE Function: The 'God' Function of DAX",
            "Time Intelligence: YTD, QTD, and MTD",
            "Time Intelligence: Prior Year and Period Comparisons",
            "Visualization: Bar Charts, Line Charts, and Pies",
            "Visualization: Using Slicers and Sync Slicers",
            "Map Visuals: Bubble Maps and Filled Maps",
            "Matrix Visuals and Hierarchical Drill-downs",
            "Report Interactions and Highlighting",
            "Using Bookmarks and Buttons for Navigation",
            "Tooltips: Default and Custom Report Tooltips",
            "Power BI Service: Creating Workspaces",
            "Publishing Reports and Creating Dashboards",
            "Scheduled Refresh and Personal Gateways",
            "Row-Level Security (RLS): Static and Dynamic",
            "Q&A Feature and Natural Language Querying",
            "Power BI Mobile Optimization",
            "Data Alerts and Subscriptions",
            "Power BI Integration with PowerPoint and Teams",
            "Sharing and Collaborating: Apps and Permissions"
        ]
    },
    "linux-administration": {
        "title": "Linux Administration",
        "duration": "2 months",
        "fees": "₹20,000",
        "demand_rating": 4.6,
        "description": "Learn Linux system administration and server management",
        "curriculum": [
            "Linux History and Philosophy (Open Source)",
            "Choosing a Distribution: Ubuntu, RHEL, CentOS, Debian",
            "The Boot Process: BIOS/UEFI to Systemd",
            "Directory Structure: Root, Home, Bin, Etc, Var",
            "Shell Basics: Bash, Zsh, and Command Syntax",
            "File Manipulation: touch, mkdir, cp, mv, rm",
            "Viewing Files: cat, less, tail, head",
            "Text Editors: Vi/Vim, Nano, and Emacs",
            "User Management: adduser, usermod, deluser",
            "Group Management and Sudoers File",
            "Permissions: Chmod (Numeric/Symbolic) and Chown",
            "Standard I/O: Redirection (> >>) and Pipes (|)",
            "Grep, Sed, and Awk for Text Processing",
            "Package Management: APT (Debian) and YUM/DNF (RHEL)",
            "Process Management: top, ps, kill, htop",
            "Job Scheduling: Crontab and At commands",
            "Disk Management: fdisk, df, du, and Partitions",
            "Logical Volume Management (LVM) Basics",
            "File Systems: EXT4, XFS, and NFS",
            "Networking: IP configuration, ifconfig, and ip addr",
            "SSH: Secure Remote Access and Key-based Auth",
            "Network Troubleshooting: ping, traceroute, netstat",
            "System Logging: rsyslog and Journalctl",
            "Archiving and Compression: tar, gzip, zip",
            "Shell Scripting 1: Variables and Arguments",
            "Shell Scripting 2: If/Else and Case statements",
            "Shell Scripting 3: For and While Loops",
            "Firewall Management: UFW and Firewalld",
            "SELinux and AppArmor Fundamentals",
            "Monitoring System Performance and Health"
        ]
    },
    "sap-fico": {
        "title": "SAP FICO",
        "duration": "2-6 months",
        "fees": "₹30,000 - ₹60,000",
        "demand_rating": 4.5,
        "description": "Master SAP Financial Accounting and Controlling modules",
        "curriculum": [
            "Enterprise Structure: Company, Company Code, Business Areas",
            "Financial Accounting Global Settings: Fiscal Year Variants",
            "Posting Period Variants and Field Status Variants",
            "Document Types and Number Ranges",
            "General Ledger (GL) Accounting: Chart of Accounts",
            "Account Groups and GL Master Records",
            "Retained Earnings Account Configuration",
            "Posting GL Documents and Document Parking",
            "Accounts Payable (AP): Vendor Master Data",
            "Payment Terms and Cash Discount",
            "House Banks and Bank Accounts",
            "Automatic Payment Program (APP) Configuration",
            "Withholding Tax Configuration",
            "Accounts Receivable (AR): Customer Master Data",
            "Dunning Procedures and Dunning Run",
            "Down Payments from Customers",
            "Asset Accounting (AA): Chart of Depreciation",
            "Asset Classes and Screen Layout Rules",
            "Asset Acquisition: External and In-house",
            "Asset Retirement and Scrapping",
            "Depreciation Calculation and Posting Runs",
            "Bank Accounting: Bank Master Data",
            "Electronic Bank Statement (EBS) Configuration",
            "Manual Bank Reconciliation",
            "Cost Element Accounting: Primary and Secondary",
            "Cost Center Accounting: Hierarchy and Planning",
            "Internal Orders: Budget and Settlement",
            "Profit Center Accounting: Hierarchies",
            "Product Costing: BOM and Routing",
            "Profitability Analysis (CO-PA): Characteristics and Value Fields"
        ]
    },
    "aws-devops": {
        "title": "AWS DevOps",
        "duration": "2-4 months",
        "fees": "₹30,000 - ₹50,000",
        "demand_rating": 4.9,
        "description": "Learn cloud infrastructure and DevOps practices on AWS",
        "curriculum": [
            "Introduction to DevOps Culture and AWS",
            "AWS Cloud Infrastructure: Regions and AZs",
            "IAM (Identity and Access Management): Users, Groups, Roles",
            "Networking: VPC, Subnets, Route Tables, IGW",
            "Compute: EC2 Instance Lifecycle and Instance Types",
            "Storage: S3 Buckets, Policies, and Versioning",
            "Version Control with Git and AWS CodeCommit",
            "Introduction to CI/CD (Continuous Integration/Deployment)",
            "AWS CodeBuild: Creating Build Projects",
            "AWS CodeDeploy: Deployment Strategies (All-at-once, Blue/Green)",
            "AWS CodePipeline: Orchestrating the Workflow",
            "Infrastructure as Code (IaC): Introduction to CloudFormation",
            "Terraform Basics: Providers, Resources, and State",
            "Docker 1: Creating Dockerfiles and Images",
            "Docker 2: Container Networking and Volumes",
            "Amazon ECR (Elastic Container Registry)",
            "Amazon ECS (Elastic Container Service): Fargate vs. EC2",
            "Introduction to Kubernetes and Amazon EKS",
            "Configuration Management: AWS Systems Manager (SSM)",
            "Ansible for AWS: Automation Playbooks",
            "Monitoring: Amazon CloudWatch Metrics and Logs",
            "CloudWatch Alarms and SNS Notifications",
            "Governance: AWS CloudTrail and AWS Config",
            "Serverless DevOps: AWS Lambda and API Gateway",
            "Secrets Management: AWS Secrets Manager and Parameter Store",
            "Database Management for DevOps: RDS and DynamoDB",
            "High Availability: Auto Scaling Groups and ELB",
            "DevSecOps: Integrating Scanning into Pipelines",
            "Cost Optimization and AWS Trusted Advisor",
            "Final Capstone: Building a Production-Ready Pipeline"
        ]
    },
    "automation-testing": {
        "title": "Automation Testing",
        "duration": "2-4 months",
        "fees": "₹35,000 - ₹50,000",
        "demand_rating": 4.7,
        "description": "Master test automation with Selenium, Java, and modern frameworks",
        "curriculum": [
            "Software Testing Life Cycle (STLC) Overview",
            "Manual vs. Automation: When to Automate?",
            "Java for Testers 1: Variables, Strings, and Arrays",
            "Java for Testers 2: Classes, Objects, and Methods",
            "Java for Testers 3: Inheritance, Polymorphism, Encapsulation",
            "Java for Testers 4: Collections Framework (Lists/Maps)",
            "Introduction to Selenium WebDriver",
            "Locators: ID, Name, Class, LinkText",
            "Advanced Locators: XPath (Absolute/Relative) and CSS Selectors",
            "Handling Web Elements: Buttons, Checkboxes, Dropdowns",
            "Synchronization: Implicit, Explicit, and Fluent Waits",
            "Handling Alerts, Frames, and Multiple Windows",
            "Mouse and Keyboard Actions (Actions Class)",
            "Screenshots and JavaScriptExecutor",
            "TestNG Framework: Annotations and Priority",
            "TestNG Parameters, DataProviders, and XML Suites",
            "Page Object Model (POM) Design Pattern",
            "Page Factory Implementation",
            "Data Driven Testing using Excel (Apache POI)",
            "Introduction to Maven for Build Management",
            "Log4j for Logging Test Steps",
            "Introduction to BDD (Behavior Driven Development)",
            "Cucumber: Feature Files and Gherkin Keywords",
            "Cucumber: Step Definitions and Runner Classes",
            "API Testing Basics: HTTP Methods (GET, POST, PUT, DELETE)",
            "Postman for Manual API Testing",
            "RestAssured for API Automation",
            "Integrating Automation with Jenkins (CI/CD)",
            "Reporting: Extent Reports and Allure Reports",
            "Parallel Execution and Cross-Browser Testing"
        ]
    },
    "digital-marketing": {
        "title": "Digital Marketing",
        "duration": "2-6 months",
        "fees": "₹30,000 - ₹65,000",
        "demand_rating": 4.6,
        "description": "Master SEO, SEM, social media marketing, and digital advertising",
        "curriculum": [
            "Introduction to Digital Marketing Channels",
            "Creating a Digital Marketing Strategy",
            "SEO 1: Keyword Research and Competitor Analysis",
            "SEO 2: On-Page Optimization (Meta tags, H1, Alt text)",
            "SEO 3: Technical SEO (Sitemaps, Robots.txt, Page Speed)",
            "SEO 4: Off-Page SEO and Link Building",
            "Content Marketing Strategy and Storytelling",
            "Copywriting for Ads vs. Blogs",
            "Social Media Marketing: Facebook and Instagram Business",
            "Social Media Marketing: LinkedIn and Twitter for Brands",
            "Paid Search (SEM): Google Ads Search Campaigns",
            "Google Ads Display and Video (YouTube) Ads",
            "PPC Bidding Strategies and Quality Score",
            "Facebook Ads Manager: Audience Targeting & Pixels",
            "Email Marketing: List Building and Lead Magnets",
            "Email Automation and Drip Campaigns (Mailchimp)",
            "Marketing Automation Tools (HubSpot)",
            "Influencer Marketing and Affiliate Marketing",
            "Video Marketing: Strategy and Production Basics",
            "Mobile Marketing and App Store Optimization (ASO)",
            "Introduction to Google Analytics 4 (GA4)",
            "Setting up Conversions and Event Tracking",
            "Google Search Console for Web Performance",
            "Conversion Rate Optimization (CRO) and A/B Testing",
            "E-commerce Marketing (Shopify/Amazon)",
            "Online Reputation Management (ORM)",
            "Budgeting and ROI Calculation",
            "Digital Marketing Ethics and Legal (CCPA)",
            "AI in Digital Marketing (ChatGPT, Midjourney)",
            "Final Capstone: Launching a Live Marketing Campaign"
        ]
    },
    "cloud-ai": {
        "title": "Cloud & AI",
        "duration": "3-4 months",
        "fees": "₹35,000",
        "demand_rating": 4.8,
        "description": "Learn cloud computing and artificial intelligence fundamentals",
        "curriculum": [
            "Fundamentals of Cloud Computing (SaaS, PaaS, IaaS)",
            "Comparison: AWS vs. Azure vs. Google Cloud",
            "Virtualization and Container Technology",
            "Cloud Storage and Database Paradigms",
            "Introduction to Artificial Intelligence vs. Machine Learning",
            "Types of ML: Supervised, Unsupervised, Reinforcement",
            "The AI Project Lifecycle: Data to Deployment",
            "Python for AI: Essential Libraries",
            "Mathematics for AI: Linear Algebra and Calculus Basics",
            "Data Preprocessing for Machine Learning",
            "Regression Models (Linear and Logistic)",
            "Decision Trees and Random Forests",
            "Support Vector Machines (SVM)",
            "Introduction to Neural Networks",
            "Deep Learning Foundations: Perceptrons and Activation",
            "Computer Vision: Image Classification (CNNs)",
            "Natural Language Processing: Text Processing and Sentiment",
            "Sequence Models: RNNs and LSTMs",
            "Introduction to Generative AI and Transformers",
            "Large Language Models (LLMs) and Prompt Engineering",
            "Cloud AI Services: AWS SageMaker Basics",
            "Azure Cognitive Services (Vision, Speech, Language)",
            "Google Vertex AI Overview",
            "MLOps: Managing the ML Lifecycle on Cloud",
            "Deploying AI Models as APIs",
            "Ethics in AI: Bias, Fairness, and Explainability",
            "AI for Business: Recommendation Systems",
            "Edge AI: Running Models on IoT Devices",
            "Future of AI: AGI and Quantum Computing",
            "Final Project: Building and Deploying a Cloud-Based AI App"
        ]
    }
}

# API Routes
@api_router.get("/")
async def root():
    return {"message": "VNS Talent Hub API"}

@api_router.get("/courses")
async def get_courses():
    """Get all courses"""
    courses_list = []
    for slug, data in COURSES_DATA.items():
        courses_list.append({
            "slug": slug,
            "title": data["title"],
            "duration": data["duration"],
            "fees": data["fees"],
            "demand_rating": data["demand_rating"],
            "description": data["description"]
        })
    return {"courses": courses_list}

@api_router.get("/courses/{course_slug}")
async def get_course(course_slug: str):
    """Get specific course details"""
    if course_slug not in COURSES_DATA:
        raise HTTPException(status_code=404, detail="Course not found")
    
    course_data = COURSES_DATA[course_slug]
    return {
        "slug": course_slug,
        **course_data
    }

@api_router.get("/courses/{course_slug}/pdf")
async def download_course_pdf(course_slug: str):
    """Generate and download course curriculum PDF"""
    if course_slug not in COURSES_DATA:
        raise HTTPException(status_code=404, detail="Course not found")
    
    course_data = COURSES_DATA[course_slug]
    
    # Create PDF in memory
    buffer = BytesIO()
    doc = SimpleDocTemplate(buffer, pagesize=A4, topMargin=0.75*inch, bottomMargin=0.75*inch)
    
    # Define styles
    styles = getSampleStyleSheet()
    title_style = ParagraphStyle(
        'CustomTitle',
        parent=styles['Heading1'],
        fontSize=24,
        textColor='#002FA7',
        spaceAfter=12,
        alignment=TA_CENTER
    )
    
    heading_style = ParagraphStyle(
        'CustomHeading',
        parent=styles['Heading2'],
        fontSize=14,
        textColor='#002FA7',
        spaceAfter=10,
        spaceBefore=10
    )
    
    body_style = ParagraphStyle(
        'CustomBody',
        parent=styles['Normal'],
        fontSize=11,
        spaceAfter=8
    )
    
    # Build PDF content
    content = []
    
    # Title
    content.append(Paragraph(f"{course_data['title']} - Course Curriculum", title_style))
    content.append(Spacer(1, 0.3*inch))
    
    # Course details
    content.append(Paragraph(f"<b>Duration:</b> {course_data['duration']}", body_style))
    content.append(Paragraph(f"<b>Fees:</b> {course_data['fees']}", body_style))
    content.append(Paragraph(f"<b>Description:</b> {course_data['description']}", body_style))
    content.append(Spacer(1, 0.3*inch))
    
    # Curriculum
    content.append(Paragraph("Course Syllabus (30 Sessions)", heading_style))
    content.append(Spacer(1, 0.1*inch))
    
    for idx, topic in enumerate(course_data['curriculum'], 1):
        content.append(Paragraph(f"{idx}. {topic}", body_style))
    
    content.append(Spacer(1, 0.5*inch))
    
    # Footer
    content.append(Paragraph("<b>VNS Talent Hub</b>", body_style))
    content.append(Paragraph("Trading Name: VNS Consulting & Services", body_style))
    content.append(Paragraph("Contact: +91 8500722789", body_style))
    content.append(Paragraph("Website: www.vnstalenthub.in", body_style))
    
    # Build PDF
    doc.build(content)
    buffer.seek(0)
    
    return StreamingResponse(
        buffer,
        media_type="application/pdf",
        headers={"Content-Disposition": f"attachment; filename={course_slug}-curriculum.pdf"}
    )

@api_router.post("/contact", response_model=ContactSubmission)
async def submit_contact(input: ContactSubmissionCreate):
    """Submit contact form"""
    contact_dict = input.model_dump()
    contact_obj = ContactSubmission(**contact_dict)
    
    doc = contact_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    await db.contact_submissions.insert_one(doc)
    
    # Send email notification
    html_content = f"""
    <html>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
            <h2 style="color: #002FA7;">New Contact Form Submission - VNS Talent Hub</h2>
            <p><strong>Name:</strong> {contact_obj.name}</p>
            <p><strong>Email:</strong> {contact_obj.email}</p>
            <p><strong>Phone:</strong> {contact_obj.phone}</p>
            <p><strong>Message:</strong></p>
            <p style="background: #f4f4f5; padding: 15px; border-left: 4px solid #002FA7;">
                {contact_obj.message}
            </p>
            <p style="color: #666; font-size: 12px; margin-top: 20px;">
                Submitted on: {contact_obj.timestamp.strftime('%B %d, %Y at %I:%M %p')}
            </p>
        </body>
    </html>
    """
    
    # Send email asynchronously
    asyncio.create_task(send_email_async(
        NOTIFICATION_EMAIL,
        f"New Contact Form: {contact_obj.name}",
        html_content
    ))
    
    return contact_obj

@api_router.post("/demo-booking", response_model=DemoBooking)
async def book_demo(input: DemoBookingCreate):
    """Book a demo class"""
    booking_dict = input.model_dump()
    booking_obj = DemoBooking(**booking_dict)
    
    doc = booking_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    await db.demo_bookings.insert_one(doc)
    
    # Send email notification
    html_content = f"""
    <html>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
            <h2 style="color: #002FA7;">New Demo Class Booking - VNS Talent Hub</h2>
            <p><strong>Name:</strong> {booking_obj.name}</p>
            <p><strong>Email:</strong> {booking_obj.email}</p>
            <p><strong>Phone:</strong> {booking_obj.phone}</p>
            <p><strong>Course:</strong> <span style="color: #002FA7; font-weight: bold;">{booking_obj.course}</span></p>
            <p style="color: #666; font-size: 12px; margin-top: 20px;">
                Requested on: {booking_obj.timestamp.strftime('%B %d, %Y at %I:%M %p')}
            </p>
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
        f"Demo Booking: {booking_obj.course} - {booking_obj.name}",
        html_content
    ))
    
    return booking_obj

@api_router.get("/interview-updates")
async def get_interview_updates():
    """Get interview preparation updates"""
    updates = await db.interview_updates.find({}, {"_id": 0}).sort("timestamp", -1).limit(20).to_list(20)
    
    for update in updates:
        if isinstance(update.get('timestamp'), str):
            update['timestamp'] = datetime.fromisoformat(update['timestamp'])
    
    # If no updates exist, return sample data
    if not updates:
        sample_updates = [
            {
                "id": "sample-1",
                "title": "TCS Off-Campus Drive 2026",
                "company": "TCS",
                "description": "TCS is hiring freshers for various IT roles. Apply before March 15th.",
                "date": "2026-03-15",
                "category": "hiring_drive",
                "timestamp": datetime.now(timezone.utc)
            },
            {
                "id": "sample-2",
                "title": "Top 10 AWS Interview Questions",
                "description": "Most frequently asked AWS questions in 2026 interviews.",
                "date": "2026-01-20",
                "category": "interview_questions",
                "timestamp": datetime.now(timezone.utc)
            },
            {
                "id": "sample-3",
                "title": "IT Job Market Trends 2026",
                "description": "Cloud and AI skills are in highest demand. Data Analytics and Cyber Security show strong growth.",
                "date": "2026-01-15",
                "category": "market_trends",
                "timestamp": datetime.now(timezone.utc)
            }
        ]
        return {"updates": sample_updates}
    
    return {"updates": updates}

# Auth endpoints
@api_router.post("/auth/login")
async def login(request: LoginRequest, response: Response):
    """Login with email and password"""
    email = request.email.lower()
    user = await db.users.find_one({"email": email})
    
    if not user or not verify_password(request.password, user["password_hash"]):
        raise HTTPException(status_code=401, detail="Invalid email or password")
    
    user_id = str(user["_id"])
    access_token = create_access_token(user_id, email)
    refresh_token = create_refresh_token(user_id)
    
    response.set_cookie(
        key="access_token",
        value=access_token,
        httponly=True,
        secure=False,
        samesite="lax",
        max_age=900,
        path="/"
    )
    response.set_cookie(
        key="refresh_token",
        value=refresh_token,
        httponly=True,
        secure=False,
        samesite="lax",
        max_age=604800,
        path="/"
    )
    
    return {
        "id": user_id,
        "email": user["email"],
        "name": user.get("name", "Admin"),
        "role": user.get("role", "admin")
    }

@api_router.get("/auth/me")
async def get_current_user_info(current_user: dict = Depends(get_current_user)):
    """Get current user info"""
    return current_user

@api_router.post("/auth/logout")
async def logout(response: Response):
    """Logout user"""
    response.delete_cookie("access_token", path="/")
    response.delete_cookie("refresh_token", path="/")
    return {"message": "Logged out successfully"}

# Admin endpoints
@api_router.get("/admin/contact-submissions")
async def get_contact_submissions(current_user: dict = Depends(get_current_user)):
    """Get all contact submissions (admin only)"""
    submissions = await db.contact_submissions.find({}, {"_id": 0}).sort("timestamp", -1).to_list(100)
    
    for sub in submissions:
        if isinstance(sub.get('timestamp'), str):
            sub['timestamp'] = datetime.fromisoformat(sub['timestamp'])
    
    return {"submissions": submissions}

@api_router.get("/admin/demo-bookings")
async def get_demo_bookings(current_user: dict = Depends(get_current_user)):
    """Get all demo bookings (admin only)"""
    bookings = await db.demo_bookings.find({}, {"_id": 0}).sort("timestamp", -1).to_list(100)
    
    for booking in bookings:
        if isinstance(booking.get('timestamp'), str):
            booking['timestamp'] = datetime.fromisoformat(booking['timestamp'])
    
    return {"bookings": bookings}

@api_router.post("/admin/interview-updates", response_model=InterviewUpdate)
async def create_interview_update(
    input: InterviewUpdateCreate,
    current_user: dict = Depends(get_current_user)
):
    """Create new interview update (admin only)"""
    update_dict = input.model_dump()
    update_obj = InterviewUpdate(**update_dict)
    
    doc = update_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    await db.interview_updates.insert_one(doc)
    return update_obj

@api_router.delete("/admin/interview-updates/{update_id}")
async def delete_interview_update(
    update_id: str,
    current_user: dict = Depends(get_current_user)
):
    """Delete interview update (admin only)"""
    result = await db.interview_updates.delete_one({"id": update_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Update not found")
    return {"message": "Update deleted successfully"}

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[os.environ.get('FRONTEND_URL', 'http://localhost:3000')],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Startup event - seed admin
@app.on_event("startup")
async def startup_event():
    """Seed admin user and create indexes"""
    admin_email = os.environ.get("ADMIN_EMAIL", "admin@vnstalenthub.in")
    admin_password = os.environ.get("ADMIN_PASSWORD", "VNSAdmin@2026")
    
    existing = await db.users.find_one({"email": admin_email})
    if existing is None:
        hashed = hash_password(admin_password)
        await db.users.insert_one({
            "email": admin_email,
            "password_hash": hashed,
            "name": "Admin",
            "role": "admin",
            "created_at": datetime.now(timezone.utc)
        })
        logger.info(f"Admin user created: {admin_email}")
    elif not verify_password(admin_password, existing["password_hash"]):
        await db.users.update_one(
            {"email": admin_email},
            {"$set": {"password_hash": hash_password(admin_password)}}
        )
        logger.info(f"Admin password updated")
    
    # Create indexes
    await db.users.create_index("email", unique=True)
    logger.info("Database indexes created")
    
    # Write credentials to file
    creds_path = Path("/app/memory/test_credentials.md")
    creds_path.parent.mkdir(exist_ok=True)
    creds_path.write_text(f"""# Test Credentials

## Admin User
- Email: {admin_email}
- Password: {admin_password}
- Role: admin

## API Endpoints
- Login: POST /api/auth/login
- Get Current User: GET /api/auth/me
- Logout: POST /api/auth/logout
- Contact Submissions: GET /api/admin/contact-submissions
- Demo Bookings: GET /api/admin/demo-bookings
- Create Interview Update: POST /api/admin/interview-updates
- Delete Interview Update: DELETE /api/admin/interview-updates/:id
""")
    logger.info("Test credentials written to /app/memory/test_credentials.md")

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
