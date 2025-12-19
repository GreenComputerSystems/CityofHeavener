import { createFileRoute } from '@tanstack/react-router';
import {
  Clock,
  Phone,
  Droplets,
  AlertTriangle,
  Zap,
  Flame,
  Waves,
  Train,
  Bell,
  ExternalLink,
  ArrowRight,
  MapPin,
  Shield,
  Sparkles,
} from 'lucide-react';

export const Route = createFileRoute('/')({
  component: HomePage,
});

const faqItems = [
  {
    icon: Droplets,
    title: 'Water Leak?',
    description: 'Report water leaks immediately to prevent property damage and water waste.',
    action: 'Call 918.653.2217',
    color: 'wolves',
  },
  {
    icon: AlertTriangle,
    title: 'Emergency Contacts',
    description: 'For emergencies, contact local emergency services immediately.',
    action: 'Call 911',
    color: 'red',
  },
  {
    icon: Zap,
    title: 'Electric Services',
    description: 'For electric service inquiries and outage reports.',
    action: 'Learn More',
    color: 'gold',
  },
  {
    icon: Flame,
    title: 'Natural Gas',
    description: 'Natural gas service information and safety guidelines.',
    action: 'Learn More',
    color: 'orange',
  },
  {
    icon: Waves,
    title: 'Water and Sewer',
    description: 'Water and sewer service information for residents.',
    action: 'Learn More',
    color: 'blue',
  },
  {
    icon: Train,
    title: 'Blocked Railroad Crossings',
    description: 'Report railroad crossings blocked for extended periods.',
    action: 'Report Now',
    color: 'slate',
  },
];

const quickActions = [
  {
    title: 'Pay Utility Bill',
    description: 'Pay your water and sewer bills online',
    href: 'https://www.invoicecloud.com/heavenerok',
    icon: Droplets,
    primary: true,
  },
  {
    title: 'Pay Citation',
    description: 'Pay traffic tickets online',
    href: 'https://ezticketpay.com/make-a-payment/',
    icon: Shield,
    primary: false,
  },
  {
    title: 'City Ordinances',
    description: 'View city codes and regulations',
    href: 'https://codemgmt.net/heavener-oklahoma/',
    icon: Sparkles,
    primary: false,
  },
];

function HomePage() {
  return (
    <div>
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-wolves-950 via-wolves-900 to-dark-900" />
        <div className="absolute inset-0 bg-hero-pattern" />
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-wolves-600/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gold-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-wolves-800/50 border border-wolves-700/50 rounded-full text-wolves-300 text-sm font-medium mb-8 backdrop-blur-sm">
                <span className="w-2 h-2 bg-gold-400 rounded-full animate-pulse" />
                Home of the Wolves
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6 leading-[1.1] tracking-tight">
                Welcome to{' '}
                <span className="bg-gradient-to-r from-wolves-400 via-wolves-300 to-gold-400 bg-clip-text text-transparent">
                  Heavener
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-dark-300 mb-10 leading-relaxed max-w-xl">
                A welcoming Oklahoma community where neighbors become family and traditions run deep.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="https://www.invoicecloud.com/heavenerok"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold group"
                >
                  <span>Pay Utility Bill</span>
                  <ExternalLink className="w-4 h-4 ml-2 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
                <a
                  href="https://ezticketpay.com/make-a-payment/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline group"
                >
                  <span>Pay Citation</span>
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>

            <div className="hidden lg:block relative">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-wolves-500 to-wolves-700 rounded-3xl rotate-6 opacity-50" />
                <div className="relative bg-gradient-to-br from-wolves-600 to-wolves-800 rounded-3xl p-8 shadow-2xl shadow-wolves-900/50">
                  <div className="grid grid-cols-2 gap-4">
                    {quickActions.map((action) => (
                      <a
                        key={action.title}
                        href={action.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`p-5 rounded-2xl transition-all duration-300 group ${
                          action.primary
                            ? 'bg-gold-500 text-dark-900 col-span-2 hover:bg-gold-400'
                            : 'bg-white/10 hover:bg-white/20 text-white'
                        }`}
                      >
                        <action.icon className={`w-8 h-8 mb-3 ${action.primary ? 'text-dark-800' : 'text-wolves-300'}`} />
                        <h3 className="font-bold text-lg">{action.title}</h3>
                        <p className={`text-sm mt-1 ${action.primary ? 'text-dark-700' : 'text-white/70'}`}>
                          {action.description}
                        </p>
                        <ExternalLink className={`w-4 h-4 mt-3 ${action.primary ? 'text-dark-600' : 'text-white/50'} group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform`} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" className="w-full h-auto">
            <path
              d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
              fill="currentColor"
              className="text-dark-50"
            />
          </svg>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-dark-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="card-elevated p-8 md:p-10">
              <div className="flex items-center gap-4 mb-8">
                <div className="flex items-center justify-center w-14 h-14 bg-gradient-to-br from-wolves-500 to-wolves-600 rounded-2xl shadow-lg shadow-wolves-500/25">
                  <Clock className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-dark-900">Hours of Operation</h2>
                  <p className="text-dark-500">City Hall</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-center justify-between py-4 border-b border-dark-100">
                  <span className="text-dark-600 font-medium">Monday - Friday</span>
                  <span className="text-dark-900 font-bold text-lg">8:00 AM - 5:00 PM</span>
                </div>
                <div className="bg-gradient-to-r from-gold-50 to-gold-100 border border-gold-200 rounded-xl p-5">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-gold-500 rounded-full" />
                    <p className="text-gold-800 font-semibold">
                      Closed for Lunch: 12:00 PM - 1:00 PM
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between py-4">
                  <span className="text-dark-600 font-medium">Saturday - Sunday</span>
                  <span className="text-dark-400 font-medium">Closed</span>
                </div>
              </div>
            </div>

            <div className="card-elevated p-8 md:p-10">
              <div className="flex items-center gap-4 mb-8">
                <div className="flex items-center justify-center w-14 h-14 bg-gradient-to-br from-dark-700 to-dark-800 rounded-2xl shadow-lg">
                  <Phone className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-dark-900">Phone Numbers</h2>
                  <p className="text-dark-500">Contact Us</p>
                </div>
              </div>
              <div className="space-y-4">
                <a
                  href="tel:19186532217"
                  className="flex items-center justify-between p-5 bg-wolves-50 hover:bg-wolves-100 rounded-xl transition-all group"
                >
                  <div>
                    <span className="text-dark-800 font-semibold block">City Hall / Water Dept</span>
                    <span className="text-dark-500 text-sm">General inquiries & utilities</span>
                  </div>
                  <span className="text-wolves-600 font-bold text-xl group-hover:scale-105 transition-transform">918.653.2217</span>
                </a>
                <a
                  href="tel:19186532921"
                  className="flex items-center justify-between p-5 bg-dark-100 hover:bg-dark-200 rounded-xl transition-all group"
                >
                  <div>
                    <span className="text-dark-800 font-semibold block">Police Department</span>
                    <span className="text-dark-500 text-sm">Non-emergency line</span>
                  </div>
                  <span className="text-dark-700 font-bold text-xl group-hover:scale-105 transition-transform">918.653.2921</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-wolves-100 text-wolves-700 rounded-full text-sm font-semibold mb-4">
              <Bell className="w-4 h-4" />
              Resources
            </span>
            <h2 className="section-title">FAQ & Guidelines</h2>
            <p className="section-subtitle max-w-2xl mx-auto">
              Quick access to important city services and emergency contacts
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {faqItems.map((item) => (
              <div
                key={item.title}
                className="card p-6 group hover:border-wolves-200 border-2 border-transparent cursor-pointer hover:-translate-y-1 transition-all duration-300"
              >
                <div className={`flex items-center justify-center w-14 h-14 rounded-2xl mb-5 transition-all duration-300
                  ${item.color === 'wolves' ? 'bg-wolves-100 group-hover:bg-wolves-200' : ''}
                  ${item.color === 'red' ? 'bg-red-100 group-hover:bg-red-200' : ''}
                  ${item.color === 'gold' ? 'bg-gold-100 group-hover:bg-gold-200' : ''}
                  ${item.color === 'orange' ? 'bg-orange-100 group-hover:bg-orange-200' : ''}
                  ${item.color === 'blue' ? 'bg-blue-100 group-hover:bg-blue-200' : ''}
                  ${item.color === 'slate' ? 'bg-slate-100 group-hover:bg-slate-200' : ''}
                `}>
                  <item.icon className={`w-7 h-7
                    ${item.color === 'wolves' ? 'text-wolves-600' : ''}
                    ${item.color === 'red' ? 'text-red-600' : ''}
                    ${item.color === 'gold' ? 'text-gold-600' : ''}
                    ${item.color === 'orange' ? 'text-orange-600' : ''}
                    ${item.color === 'blue' ? 'text-blue-600' : ''}
                    ${item.color === 'slate' ? 'text-slate-600' : ''}
                  `} />
                </div>
                <h3 className="text-lg font-bold text-dark-900 mb-2">{item.title}</h3>
                <p className="text-dark-500 text-sm mb-5 leading-relaxed">{item.description}</p>
                <span className="text-wolves-600 font-semibold text-sm flex items-center gap-2 group-hover:gap-3 transition-all">
                  {item.action}
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-8 bg-gradient-to-r from-gold-500 via-gold-400 to-gold-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center justify-center w-12 h-12 bg-white/20 rounded-xl">
                <Bell className="w-6 h-6 text-dark-800" />
              </div>
              <div>
                <h3 className="font-bold text-dark-900 text-lg">Text Alerts Guide</h3>
                <p className="text-dark-700 text-sm">
                  Sign up for emergency alerts and city notifications
                </p>
              </div>
            </div>
            <button className="px-6 py-3 bg-dark-900 text-white font-semibold rounded-xl hover:bg-dark-800 transition-colors">
              Learn More
            </button>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-dark-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-wolves-200 to-gold-100 rounded-3xl -rotate-3" />
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://picsum.photos/800/600?random=runestone"
                  alt="Heavener Runestone State Park"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900/60 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/90 backdrop-blur rounded-full text-sm font-semibold text-dark-700">
                    <MapPin className="w-4 h-4 text-wolves-600" />
                    Heavener Runestone State Park
                  </span>
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <span className="inline-flex items-center gap-2 text-wolves-600 font-semibold mb-4">
                <Sparkles className="w-5 h-5" />
                Local Attraction
              </span>
              <h2 className="section-title mb-6">Visit the Heavener Runestone</h2>
              <p className="text-dark-600 text-lg leading-relaxed mb-6">
                Discover one of Oklahoma's most intriguing historical mysteries. The Heavener Runestone features
                carved symbols that some believe were left by Viking explorers centuries before Columbus
                reached America.
              </p>
              <p className="text-dark-500 leading-relaxed mb-8">
                Located in Heavener Runestone State Park, this fascinating artifact continues to draw visitors
                and researchers from around the world. The park offers hiking trails, picnic areas, and
                breathtaking views of the surrounding Poteau Mountains.
              </p>
              <a
                href="https://www.travelok.com/listings/view.profile/id.3850"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-wolves group"
              >
                Plan Your Visit
                <ExternalLink className="w-4 h-4 ml-2 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-wolves-900 via-wolves-800 to-dark-900" />
        <div className="absolute inset-0 bg-hero-pattern opacity-30" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-wolves-600/20 rounded-full blur-3xl" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">Have Questions?</h2>
          <p className="text-xl text-dark-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            Our team is here to help. Contact City Hall for any inquiries about city services,
            utilities, or community programs.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="tel:19186532217"
              className="btn-gold group"
            >
              <Phone className="w-5 h-5 mr-2" />
              Call City Hall
            </a>
            <a
              href="mailto:HeavenerCity@gmail.com"
              className="btn-outline"
            >
              Send an Email
              <ArrowRight className="w-4 h-4 ml-2" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
