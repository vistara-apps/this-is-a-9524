# KnowMyRightsAI

Your pocket guide to legal rights during police interactions.

## 🚀 Overview

KnowMyRightsAI is a mobile-first web application that provides users with instant, state-specific legal information and guidance for police interactions. The app empowers users with clear, actionable knowledge of their rights, reducing uncertainty and fear during stressful encounters.

## ✨ Features

### Core Features
- **State-Specific Rights Guides**: One-page, easy-to-understand legal guides tailored to the user's current location/state
- **Essential Scripts & Phrasing**: Pre-written scripts in English and Spanish with "what to say"/"what NOT to say" advice
- **Real-time Interaction Assistance**: Quick record button and alert contact features for documentation and safety
- **Mobile-Optimized Content**: All guides and information presented in a concise, mobile-first format

### Premium Features
- Unlimited recordings and storage
- Spanish translations and bilingual support
- Advanced state-specific legal guides with case law references
- Custom script generator
- Unlimited emergency contacts
- Priority customer support
- Ad-free experience
- Offline access to guides

## 🛠 Tech Stack

- **Frontend**: React 18, Vite, Tailwind CSS
- **Backend**: Supabase (PostgreSQL, Auth, Real-time)
- **AI**: OpenAI GPT-3.5-turbo for content generation
- **Payments**: Stripe for subscription management
- **Deployment**: Vercel/Netlify ready

## 📋 Prerequisites

- Node.js 18+ and npm/yarn
- Supabase account and project
- OpenAI API key
- Stripe account (for payments)

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone https://github.com/vistara-apps/this-is-a-9524.git
cd this-is-a-9524
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Setup

Copy the environment template:

```bash
cp .env.example .env
```

Fill in your environment variables:

```env
# Supabase Configuration
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key

# OpenAI Configuration
VITE_OPENAI_API_KEY=your_openai_api_key

# Stripe Configuration
VITE_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key

# App Configuration
VITE_APP_ENV=development
VITE_APP_URL=http://localhost:5173
```

### 4. Database Setup

1. Create a new Supabase project at [supabase.com](https://supabase.com)
2. Run the database schema:

```bash
# Copy the contents of database/schema.sql
# Paste and run in your Supabase SQL editor
```

### 5. Start Development Server

```bash
npm run dev
```

Visit `http://localhost:5173` to see the app running.

## 🏗 Project Structure

```
src/
├── components/          # React components
│   ├── AppShell.jsx    # Main app layout
│   ├── StateGuideCard.jsx
│   ├── ScriptButton.jsx
│   ├── AlertButton.jsx
│   ├── RecordButton.jsx
│   └── PremiumModal.jsx
├── contexts/           # React contexts
│   └── AuthContext.jsx # Authentication & user management
├── hooks/              # Custom React hooks
│   ├── useLocation.js  # Geolocation hook
│   └── useOpenAI.js    # OpenAI integration
├── services/           # API services
│   ├── database.js     # Supabase database operations
│   └── stripe.js       # Stripe payment integration
├── lib/                # Utility libraries
│   └── supabase.js     # Supabase client configuration
└── App.jsx             # Main app component
```

## 🔧 Configuration

### Supabase Setup

1. **Create Project**: Set up a new Supabase project
2. **Database Schema**: Run the SQL from `database/schema.sql`
3. **Row Level Security**: Policies are automatically created
4. **Environment Variables**: Add your Supabase URL and anon key

### OpenAI Setup

1. **API Key**: Get your API key from [OpenAI Platform](https://platform.openai.com)
2. **Usage Limits**: Monitor your usage to avoid quota issues
3. **Fallback**: The app includes mock responses when OpenAI is unavailable

### Stripe Setup

1. **Account**: Create a Stripe account
2. **Products**: Set up subscription products in Stripe Dashboard
3. **Webhooks**: Configure webhooks for subscription events
4. **Environment**: Add your publishable key

## 🚀 Deployment

### Vercel Deployment

1. Connect your GitHub repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Netlify Deployment

1. Connect repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Add environment variables

## 📱 Mobile Optimization

The app is designed mobile-first with:
- Responsive design using Tailwind CSS
- Touch-friendly interface elements
- Optimized for various screen sizes
- Fast loading with code splitting

## 🔒 Security Features

- **Row Level Security**: Database access controlled by user authentication
- **Environment Variables**: Sensitive data stored securely
- **HTTPS Only**: All API communications encrypted
- **Input Validation**: All user inputs validated and sanitized

## 🧪 Testing

```bash
# Run tests (when implemented)
npm test

# Run linting
npm run lint

# Type checking (if using TypeScript)
npm run type-check
```

## 📊 Analytics & Monitoring

The app includes:
- User interaction logging
- Error tracking and reporting
- Performance monitoring
- Usage analytics (privacy-compliant)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 Legal Disclaimer

⚠️ **Important**: This application provides general legal information only and is not a substitute for professional legal advice. The information provided should not be relied upon as legal advice for specific situations. Users should consult with qualified attorneys for legal advice tailored to their specific circumstances.

## 📞 Support

- **Documentation**: Check this README and inline code comments
- **Issues**: Report bugs via GitHub Issues
- **Premium Support**: Available for Premium subscribers

## 📜 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Legal information sourced from public legal resources
- UI components inspired by modern design systems
- Community feedback and contributions

---

**Built with ❤️ for civil rights and community safety**
