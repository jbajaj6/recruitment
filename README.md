# 🎯 Recruitment Organizer Platform

An AI-powered career management platform that helps you organize your job search, track applications, manage networking, and optimize your technical preparation.

## ✨ Features

### 📝 Input Management
- **Resume Upload & Parsing**: Upload PDF/text resumes with automatic skill extraction
- **LinkedIn Integration**: Link your LinkedIn profile
- **Job Preferences**: Set target industries, roles, locations, and salary expectations
- **Networking Import**: Import contacts from Excel/CSV files
- **Calendar Import**: Upload ICS files from Google Calendar

### 🤖 AI-Powered Insights
- **Job Recommendations**: Get personalized role suggestions based on your profile
- **Firm Classification**: Automatic reach/target/safety analysis for companies
- **Alternative Roles**: Discover career paths you might not have considered
- **Prep Timeline**: Customized technical preparation schedule
- **Stage Requirements**: Know what to be confident about at each interview stage

### 📊 Tracking & Organization
- **Job Board**: Track all job opportunities with filtering and status
- **Application Tracker**: Monitor application status and deadlines
- **Networking Tracker**: Manage contacts and conversation history
- **Calendar**: View upcoming interviews, deadlines, and networking events
- **Dashboard**: Overview of all recruitment activities

### 📚 Preparation Resources
- Curated links to LeetCode, NeetCode, Wall Street Oasis, etc.
- Week-by-week preparation timeline
- Industry-specific interview prep resources
- Confidence requirements by stage

## 🚀 Setup Instructions

### Prerequisites
- Node.js 18+ and npm
- OpenAI API key (for AI features)

### Installation

1. **Clone the repository** (if from Git) or navigate to the project:
   ```bash
   cd recruitment
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and add your OpenAI API key:
   ```
   OPENAI_API_KEY=your_actual_api_key_here
   DATABASE_URL="file:./dev.db"
   NODE_ENV=development
   ```

4. **Initialize the database**:
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. **Run the development server**:
   ```bash
   npm run dev
   ```

6. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📖 Usage Guide

### First-Time Setup
1. Click "Get Started" from the landing page
2. Upload your resume (PDF, TXT, or DOCX)
3. Optionally add your LinkedIn URL
4. Set your job preferences (industries, roles, locations)
5. Complete setup to access the dashboard

### Adding Jobs
1. Go to the Jobs page
2. Click "Add Job"
3. Fill in job details (title, company, location, etc.)
4. Jobs are automatically analyzed for reach/target/safety classification

### Managing Networking
1. Go to Networking page
2. Add contacts manually or import from Excel
3. Excel format: Name, Title, Company, Email, LinkedIn (columns)
4. Track conversations and follow-ups

### Calendar Integration
1. Export calendar from Google Calendar as ICS
2. Go to Calendar page → Import ICS
3. Or manually add interview/deadline events

### Viewing Insights
1. Navigate to Insights page
2. See which firms are reach/target/safety
3. Review alternative role suggestions
4. Classifications update automatically as you add jobs

### Technical Preparation
1. Go to Prep page
2. View resources organized by industry
3. Follow AI-generated preparation timeline
4. Check stage-by-stage requirements

## 🗄️ Database Schema

The app uses SQLite with Prisma ORM. Key models:
- **Resume**: Parsed resume data with skills, experience, education
- **JobPreference**: User's job search criteria
- **Job**: Tracked job opportunities
- **Application**: Job application records
- **NetworkContact**: Networking connections
- **NetworkingActivity**: Conversation logs
- **CalendarEvent**: Interviews and deadlines
- **FirmClassification**: AI-powered reach/target/safety ratings
- **TechnicalPrepItem**: Preparation tasks

## 🔒 Security

- All secrets (API keys) stored in `.env` file
- `.env` is gitignored by default
- Single-user prototype (multi-user auth can be added later)
- Resume and sensitive data stored locally in SQLite

## 🛠️ Technology Stack

- **Framework**: Next.js 14 (App Router) with TypeScript
- **Database**: SQLite + Prisma ORM
- **AI**: OpenAI GPT-4o-mini
- **Styling**: Modern CSS with custom design system
- **File Parsing**: pdf-parse, papaparse, ical.js

## 📁 Project Structure

```
recruitment/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   ├── dashboard/         # Dashboard page
│   ├── jobs/             # Jobs page
│   ├── networking/       # Networking page
│   ├── insights/         # Insights page
│   ├── prep/             # Preparation page
│   ├── calendar/         # Calendar page
│   └── setup/            # Setup wizard
├── components/            # React components
├── lib/                  # Utilities and helpers
│   ├── ai/              # AI recommendation engines
│   └── parsers/         # File parsers
├── prisma/              # Database schema
├── .env.example         # Environment template
└── package.json         # Dependencies
```

## 🎨 Design System

The app uses a modern design system with:
- Purple/blue gradient theme
- Dark mode support (automatic)
- Smooth animations and transitions
- Responsive grid layouts
- Reusable component styles
- Premium, polished aesthetics

## 🔮 Future Enhancements

Potential additions:
- Multi-user authentication (NextAuth.js)
- Real-time web scraping (with proper APIs)
- Google Calendar sync (OAuth)
- Email integration for application tracking
- Mobile app (React Native)
- Interview preparation module
- Offer negotiation calculator
- Analytics and progress tracking

## 📝 Notes

- This is a **single-user prototype** designed for personal use
- Web scraping features were **intentionally omitted** due to ToS concerns
- All data is stored **locally** in SQLite
- AI features require a valid **OpenAI API key**
- The app is **git-safe** with proper .gitignore configuration

## 🤝 Contributing

This is a personal recruitment organizer. Feel free to fork and customize for your needs!

## 📄 License

Private/Personal Use

---

**Happy Job Hunting! 🎉**
