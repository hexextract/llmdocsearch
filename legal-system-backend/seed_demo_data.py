#!/usr/bin/env python3
"""
Demo data seeding script for DocuMind AI Document Search
Creates sample projects and documents for demonstration purposes
"""

import asyncio
from app.models import Base, User, DocumentType, Document
from app.services.database import engine, SessionLocal
from sqlalchemy import text

DEMO_PROJECTS = [
    {
        "fullname": "Tech Innovations Corp",
        "email": "contact@techinnovations.com",
        "phone_number": "+1 (555) 123-4567",
        "address": "123 Innovation Drive, Silicon Valley, CA 94000"
    },
    {
        "fullname": "Green Energy Solutions",
        "email": "info@greenenergysol.com",
        "phone_number": "+1 (555) 987-6543",
        "address": "456 Sustainable Street, Austin, TX 78701"
    },
    {
        "fullname": "Healthcare Plus Inc",
        "email": "admin@healthcareplus.org",
        "phone_number": "+1 (555) 456-7890",
        "address": "789 Medical Center Blvd, Boston, MA 02101"
    },
    {
        "fullname": "Financial Services Group",
        "email": "support@finservicesgroup.com",
        "phone_number": "+1 (555) 321-0987",
        "address": "321 Wall Street, New York, NY 10005"
    }
]

DEMO_DOCUMENT_TYPES = [
    "Contract", "Agreement", "Policy", "Report", "Proposal", "Analysis", "Compliance", "Research"
]

DEMO_DOCUMENTS = [
    {
        "title": "Software Development Agreement",
        "content": """SOFTWARE DEVELOPMENT AGREEMENT
        
This Software Development Agreement (\"Agreement\") is entered into between Tech Innovations Corp and ABC Client for the development of a comprehensive customer relationship management system.

SCOPE OF WORK:
- Custom CRM development with user authentication
- Integration with third-party APIs
- Mobile-responsive web application
- Database design and optimization
- Testing and quality assurance

TIMELINE: 6 months from project commencement
BUDGET: $150,000 USD
PAYMENT TERMS: 30% upfront, 40% at midpoint, 30% upon completion

TECHNICAL SPECIFICATIONS:
- React.js frontend with TypeScript
- Node.js backend with Express framework
- PostgreSQL database
- AWS cloud infrastructure
- Docker containerization

DELIVERABLES:
1. Complete source code
2. Technical documentation
3. User training materials
4. 6 months of maintenance support

This agreement includes provisions for intellectual property rights, confidentiality, and dispute resolution procedures.""",
        "document_type": "Contract",
        "project_name": "Tech Innovations Corp"
    },
    {
        "title": "AI Implementation Proposal",
        "content": """ARTIFICIAL INTELLIGENCE IMPLEMENTATION PROPOSAL
        
Executive Summary:
This proposal outlines the implementation of machine learning algorithms to enhance Tech Innovations Corp's product recommendation system.

CURRENT CHALLENGES:
- Low customer engagement rates (15%)
- Generic product recommendations
- Limited personalization capabilities
- Poor conversion rates

PROPOSED SOLUTION:
Implementation of advanced AI algorithms including:
- Collaborative filtering systems
- Natural language processing for customer reviews
- Predictive analytics for inventory management
- Real-time recommendation engines

EXPECTED OUTCOMES:
- 40% increase in customer engagement
- 25% improvement in conversion rates
- Enhanced user experience
- Data-driven decision making

TECHNOLOGY STACK:
- Python with scikit-learn and TensorFlow
- Apache Spark for big data processing
- Redis for real-time caching
- RESTful APIs for integration

IMPLEMENTATION PHASES:
Phase 1: Data collection and preprocessing (Month 1-2)
Phase 2: Model development and training (Month 3-4)
Phase 3: Integration and testing (Month 5)
Phase 4: Deployment and monitoring (Month 6)

INVESTMENT: $200,000
ROI PROJECTION: 300% within 18 months""",
        "document_type": "Proposal",
        "project_name": "Tech Innovations Corp"
    },
    {
        "title": "Solar Panel Installation Contract",
        "content": """SOLAR PANEL INSTALLATION AGREEMENT
        
Agreement between Green Energy Solutions and residential customer for solar panel system installation.

SYSTEM SPECIFICATIONS:
- 25 high-efficiency photovoltaic panels
- Total system capacity: 8.5kW
- Inverter: String inverter with 10-year warranty
- Mounting system: Roof-mounted aluminum rails
- Monitoring system: Real-time performance tracking

INSTALLATION DETAILS:
- Professional roof assessment
- Electrical panel upgrades if required
- Grid connection and net metering setup
- System commissioning and testing
- Local permit acquisition

FINANCIAL TERMS:
Total Project Cost: $28,500
Federal Tax Credit: 30% ($8,550)
Net Customer Investment: $19,950
Financing Options Available: 0% APR for 12 months

PERFORMANCE GUARANTEE:
- 25-year manufacturer warranty on panels
- 90% performance guarantee for 10 years
- 80% performance guarantee for 25 years
- Annual system maintenance included

ESTIMATED SAVINGS:
- Monthly electricity savings: $180-220
- Annual CO2 reduction: 6,800 lbs
- Payback period: 8-10 years
- 25-year savings projection: $45,000

Environmental Impact:
This installation will offset approximately 170,000 lbs of CO2 over the system lifetime, equivalent to planting 85 trees annually.""",
        "document_type": "Contract",
        "project_name": "Green Energy Solutions"
    },
    {
        "title": "Renewable Energy Market Analysis",
        "content": """RENEWABLE ENERGY MARKET ANALYSIS 2024
        
Market Overview:
The renewable energy sector continues to experience unprecedented growth, with solar and wind technologies leading the transformation.

KEY MARKET TRENDS:
1. Cost Competitiveness: Solar costs have decreased 60% in the last decade
2. Storage Integration: Battery storage becoming economically viable
3. Corporate Adoption: Fortune 500 companies committing to renewable energy
4. Policy Support: Government incentives driving adoption

SOLAR MARKET INSIGHTS:
- Global solar capacity expected to triple by 2030
- Residential solar installations up 34% year-over-year
- Commercial and industrial segments showing strong growth
- Emerging technologies: Floating solar, agrivoltaics, building-integrated PV

COMPETITIVE LANDSCAPE:
- Tesla continues to innovate in storage solutions
- Traditional utilities investing heavily in renewable infrastructure
- New market entrants focusing on specialized applications
- Installation costs continue to decline due to economies of scale

OPPORTUNITIES FOR GREEN ENERGY SOLUTIONS:
1. Expand into energy storage systems
2. Develop smart grid integration services
3. Target commercial and industrial customers
4. Explore partnerships with EV charging networks

RISK FACTORS:
- Policy changes affecting incentives
- Supply chain disruptions
- Grid interconnection challenges
- Competition from established players

RECOMMENDATIONS:
- Diversify service offerings beyond installation
- Invest in energy storage capabilities
- Develop strategic partnerships
- Focus on customer education and service excellence""",
        "document_type": "Analysis",
        "project_name": "Green Energy Solutions"
    },
    {
        "title": "HIPAA Compliance Policy",
        "content": """HEALTHCARE PLUS INC - HIPAA COMPLIANCE POLICY
        
PURPOSE:
To ensure Healthcare Plus Inc maintains compliance with the Health Insurance Portability and Accountability Act (HIPAA) and protects patient health information.

COVERED INFORMATION:
Protected Health Information (PHI) includes:
- Patient names, addresses, birthdates
- Social security numbers
- Medical record numbers
- Health plan beneficiary numbers
- Biometric identifiers
- Full-face photographs
- Any health information that could identify an individual

ACCESS CONTROLS:
1. Role-based access to PHI
2. Unique user identification for each employee
3. Automatic logoff procedures
4. Encryption for data transmission
5. Regular access reviews and audits

EMPLOYEE RESPONSIBILITIES:
- Complete annual HIPAA training
- Report suspected privacy violations
- Use minimum necessary standard
- Secure workstations when unattended
- Properly dispose of PHI-containing materials

PATIENT RIGHTS:
- Right to access their PHI
- Right to request amendments
- Right to accounting of disclosures
- Right to request restrictions
- Right to file complaints

BREACH NOTIFICATION:
- Immediate internal reporting
- Risk assessment within 24 hours
- Patient notification within 60 days
- HHS notification within 60 days
- Media notification if breach affects 500+ individuals

PENALTIES FOR NON-COMPLIANCE:
- Disciplinary action up to termination
- Civil penalties up to $1.5 million
- Criminal penalties up to $250,000 and 10 years imprisonment

TRAINING REQUIREMENTS:
- Initial HIPAA training for all staff
- Annual refresher training
- Additional training for policy updates
- Specialized training for IT and security personnel""",
        "document_type": "Policy",
        "project_name": "Healthcare Plus Inc"
    },
    {
        "title": "Digital Health Innovation Report",
        "content": """DIGITAL HEALTH INNOVATION REPORT
Healthcare Plus Inc - Q4 2024

EXECUTIVE SUMMARY:
Healthcare Plus Inc has successfully implemented several digital health initiatives, resulting in improved patient outcomes and operational efficiency.

IMPLEMENTED TECHNOLOGIES:

1. TELEMEDICINE PLATFORM:
   - 45% increase in patient consultations
   - 30% reduction in no-show rates
   - 95% patient satisfaction rating
   - Integration with EHR systems

2. AI-POWERED DIAGNOSTIC TOOLS:
   - Machine learning algorithms for radiology
   - Predictive analytics for patient risk assessment
   - Natural language processing for clinical notes
   - 25% improvement in diagnostic accuracy

3. PATIENT PORTAL ENHANCEMENTS:
   - Mobile app with 78% adoption rate
   - Secure messaging with healthcare providers
   - Appointment scheduling and prescription refills
   - Health tracking and medication reminders

4. WEARABLE DEVICE INTEGRATION:
   - Partnership with leading fitness tracker companies
   - Remote monitoring for chronic conditions
   - Real-time health data collection
   - Early intervention capabilities

OUTCOMES AND METRICS:
- Patient engagement scores increased by 40%
- Clinical workflow efficiency improved by 35%
- Medication adherence rates up 50%
- Emergency room visits reduced by 20%

CHALLENGES ADDRESSED:
- Data interoperability issues
- Staff training and adoption
- Cybersecurity concerns
- Regulatory compliance

FUTURE INITIATIVES:
- Artificial intelligence chatbots for patient support
- Blockchain for secure health records
- Virtual reality for pain management
- Genomic medicine integration

INVESTMENT AND ROI:
Total Digital Health Investment: $2.8M
Projected 3-Year ROI: 285%
Cost Savings: $950K annually
Revenue Growth: $1.2M annually""",
        "document_type": "Report",
        "project_name": "Healthcare Plus Inc"
    },
    {
        "title": "Investment Advisory Agreement",
        "content": """INVESTMENT ADVISORY AGREEMENT
Financial Services Group

This Agreement establishes the terms for investment advisory services between Financial Services Group and the Client.

SCOPE OF SERVICES:
1. Portfolio Management
   - Asset allocation strategies
   - Investment selection and monitoring
   - Rebalancing and optimization
   - Risk management

2. Financial Planning
   - Retirement planning analysis
   - Tax optimization strategies
   - Estate planning considerations
   - Insurance needs assessment

3. Reporting and Communication
   - Quarterly performance reports
   - Market outlook updates
   - Annual strategy reviews
   - 24/7 online account access

INVESTMENT PHILOSOPHY:
- Diversified portfolio approach
- Long-term value creation
- Risk-adjusted returns
- Cost-effective investment solutions

ASSET CLASSES:
- Domestic and international equities
- Fixed income securities
- Alternative investments
- Real estate investment trusts (REITs)
- Commodities and precious metals

FEE STRUCTURE:
Management Fee: 1.25% annually on assets under management
Minimum Account Size: $100,000
Performance Fee: 20% of returns above benchmark

CLIENT RESPONSIBILITIES:
- Provide accurate financial information
- Communicate changes in circumstances
- Review and approve investment strategy
- Maintain adequate account funding

RISK DISCLOSURE:
All investments carry inherent risks including:
- Market volatility
- Interest rate changes
- Inflation risk
- Liquidity constraints
- Manager selection risk

TERMINATION:
Either party may terminate with 30 days written notice. Upon termination, securities may be transferred or liquidated per client instructions.""",
        "document_type": "Agreement",
        "project_name": "Financial Services Group"
    },
    {
        "title": "Regulatory Compliance Report",
        "content": """REGULATORY COMPLIANCE REPORT
Financial Services Group - Annual Assessment

REGULATORY FRAMEWORK:
Financial Services Group operates under strict regulatory oversight including:
- Securities and Exchange Commission (SEC)
- Financial Industry Regulatory Authority (FINRA)
- Commodity Futures Trading Commission (CFTC)
- State securities regulators
- Anti-Money Laundering (AML) requirements

COMPLIANCE PROGRAM COMPONENTS:

1. CODE OF ETHICS:
   - Personal trading policies
   - Gift and entertainment guidelines
   - Conflicts of interest procedures
   - Whistleblower protections

2. CUSTOMER IDENTIFICATION PROGRAM:
   - Know Your Customer (KYC) procedures
   - Beneficial ownership requirements
   - Enhanced due diligence for high-risk accounts
   - Ongoing monitoring systems

3. ANTI-MONEY LAUNDERING:
   - Suspicious Activity Report (SAR) filing
   - Currency Transaction Report (CTR) compliance
   - OFAC sanctions screening
   - Employee training programs

4. RECORDKEEPING:
   - Electronic communications supervision
   - Trade blotter maintenance
   - Customer complaint logs
   - Financial and operational records

AUDIT FINDINGS:
- Zero material deficiencies identified
- Minor procedural improvements implemented
- Technology upgrades completed
- Staff training updated and certified

REGULATORY EXAMINATIONS:
- SEC examination: No enforcement actions
- FINRA audit: Satisfactory rating
- State examinations: Clean findings
- Self-assessment: Continuous improvement process

KEY METRICS:
- 100% employee certification compliance
- Zero regulatory violations
- 99.8% customer satisfaction rating
- $2.5B assets under management

AREAS FOR ENHANCEMENT:
- Cybersecurity framework updates
- Digital communication monitoring
- Third-party vendor assessments
- Business continuity planning

CONCLUSION:
Financial Services Group maintains a robust compliance culture with comprehensive policies and procedures that exceed regulatory requirements.""",
        "document_type": "Compliance",
        "project_name": "Financial Services Group"
    }
]

def create_demo_data():
    """Create demo data for the DocuMind system"""
    db = SessionLocal()
    
    try:
        print("🗄️  Creating demo data for DocuMind...")
        
        print("Clearing existing data...")
        db.execute(text("DELETE FROM document_embeddings"))
        db.execute(text("DELETE FROM documents"))
        db.execute(text("DELETE FROM document_types"))
        db.execute(text("DELETE FROM users"))
        db.commit()
        
        print("Creating demo projects...")
        created_projects = {}
        
        for project_data in DEMO_PROJECTS:
            project = User(**project_data)
            db.add(project)
            db.flush()
            created_projects[project_data['fullname']] = project
            print(f"  ✅ Created project: {project.fullname}")
        
        print("Creating document types...")
        doc_types_map = {}
        
        for project_name, project in created_projects.items():
            for doc_type_name in DEMO_DOCUMENT_TYPES:
                doc_type = DocumentType(
                    name=doc_type_name,
                    user_id=project.id
                )
                db.add(doc_type)
                db.flush()
                doc_types_map[(project_name, doc_type_name)] = doc_type
                print(f"  📝 Created document type '{doc_type_name}' for {project_name}")
        
        print("Creating demo documents...")
        for doc_data in DEMO_DOCUMENTS:
            project_name = doc_data['project_name']
            doc_type_name = doc_data['document_type']
            
            project = created_projects[project_name]
            doc_type = doc_types_map[(project_name, doc_type_name)]
            
            document = Document(
                title=doc_data['title'],
                content=doc_data['content'],
                document_type_id=doc_type.id,
                user_id=project.id
            )
            db.add(document)
            print(f"  📄 Created document: {doc_data['title']} for {project_name}")
        
        db.commit()
        
        print("✅ Demo data creation completed successfully!")
        print(f"Created {len(DEMO_PROJECTS)} projects with {len(DEMO_DOCUMENTS)} documents")
        print("You can now explore the demo with realistic data!")
        
    except Exception as e:
        print(f"❌ Error creating demo data: {e}")
        db.rollback()
        raise
    finally:
        db.close()

if __name__ == "__main__":
    create_demo_data()