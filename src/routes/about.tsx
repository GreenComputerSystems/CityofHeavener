import { createFileRoute } from '@tanstack/react-router';
import {
  Building2,
  MapPin,
  Users,
  Mountain,
  History,
  Landmark,
  TreePine,
  Phone,
  Mail,
  ExternalLink,
  ArrowRight,
} from 'lucide-react';

export const Route = createFileRoute('/about')({
  component: AboutPage,
});

const highlights = [
  {
    icon: Mountain,
    title: 'Scenic Beauty',
    description:
      'Nestled in the Poteau Mountains, Heavener offers breathtaking natural landscapes and outdoor recreation.',
  },
  {
    icon: History,
    title: 'Rich History',
    description:
      'Home to the famous Heavener Runestone, believed by some to be evidence of pre-Columbian Viking exploration.',
  },
  {
    icon: Users,
    title: 'Community Spirit',
    description:
      'A welcoming community where neighbors know each other and work together for the common good.',
  },
  {
    icon: TreePine,
    title: 'Outdoor Recreation',
    description:
      'Access to hiking trails, camping, fishing, and nature exploration in nearby state parks.',
  },
];

const cityLeadership = [
  { title: 'Mayor', name: 'City Leadership' },
  { title: 'City Manager', name: 'Administration' },
  { title: 'City Clerk', name: 'Records & Documents' },
  { title: 'Police Chief', name: 'Public Safety' },
];

function AboutPage() {
  return (
    <div>
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-wolves-950 via-wolves-900 to-dark-900" />
        <div className="absolute inset-0 bg-hero-pattern" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-wolves-600/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-wolves-800/50 border border-wolves-700/50 rounded-full text-wolves-300 text-sm font-medium mb-6 backdrop-blur-sm">
              <Building2 className="w-4 h-4" />
              Our Community
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6">
              About Heavener
            </h1>
            <p className="text-xl text-dark-300 leading-relaxed">
              Discover the charm and character of our city nestled in the scenic foothills of
              southeastern Oklahoma.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="inline-flex items-center gap-2 text-wolves-600 font-semibold mb-4">
                <MapPin className="w-5 h-5" />
                Le Flore County, Oklahoma
              </span>
              <h2 className="section-title mb-6">Welcome to Heavener</h2>
              <div className="space-y-5 text-dark-600 leading-relaxed text-lg">
                <p>
                  Heavener is a charming city located in Le Flore County, Oklahoma, in the scenic
                  Ouachita Mountains region. With a population that values community spirit and
                  natural beauty, Heavener offers a quality of life that combines small-town warmth
                  with access to outdoor adventure.
                </p>
                <p>
                  The city is perhaps best known for the Heavener Runestone, a mysterious stone slab
                  bearing runic inscriptions that has fascinated historians and visitors alike. This
                  unique attraction draws tourists from around the world and represents just one
                  facet of our rich local heritage.
                </p>
                <p>
                  Today, Heavener continues to grow while maintaining its authentic character. Our
                  city government works diligently to provide essential services, maintain
                  infrastructure, and foster economic development that benefits all residents.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-wolves-200 to-gold-100 rounded-3xl rotate-3" />
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://picsum.photos/800/600?random=about"
                  alt="Heavener Oklahoma Landscape"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-dark-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-wolves-100 text-wolves-700 rounded-full text-sm font-semibold mb-4">
              <History className="w-4 h-4" />
              What Makes Us Special
            </span>
            <h2 className="section-title">The Heart of Heavener</h2>
            <p className="section-subtitle max-w-2xl mx-auto">
              Our community offers a unique blend of natural beauty, rich history, and welcoming
              neighbors.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((item) => (
              <div key={item.title} className="card-elevated p-8 text-center group hover:-translate-y-1 transition-all">
                <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-wolves-500 to-wolves-600 rounded-2xl mx-auto mb-5 shadow-lg shadow-wolves-500/25 group-hover:shadow-glow transition-shadow">
                  <item.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-dark-900 mb-3">{item.title}</h3>
                <p className="text-dark-500 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <div className="flex items-center gap-4 mb-8">
                <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-dark-700 to-dark-800 rounded-2xl shadow-lg">
                  <Landmark className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-dark-900">City Government</h2>
                  <p className="text-dark-500">Leadership & Administration</p>
                </div>
              </div>
              <p className="text-dark-600 mb-8 text-lg leading-relaxed">
                The City of Heavener operates under a council-manager form of government, ensuring
                professional management of city services while maintaining democratic accountability
                to our citizens.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {cityLeadership.map((leader) => (
                  <div
                    key={leader.title}
                    className="bg-dark-50 rounded-2xl p-5 border-2 border-dark-100 hover:border-wolves-200 transition-colors"
                  >
                    <h4 className="font-bold text-dark-900">{leader.title}</h4>
                    <p className="text-sm text-dark-500 mt-1">{leader.name}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-4 mb-8">
                <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-wolves-500 to-wolves-600 rounded-2xl shadow-lg shadow-wolves-500/25">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-dark-900">Location</h2>
                  <p className="text-dark-500">Find Us</p>
                </div>
              </div>
              <div className="card-elevated overflow-hidden">
                <div className="aspect-[16/10] bg-gradient-to-br from-wolves-100 to-gold-50 flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="flex items-center justify-center w-16 h-16 bg-white rounded-2xl shadow-lg mx-auto mb-5">
                      <MapPin className="w-8 h-8 text-wolves-600" />
                    </div>
                    <p className="text-dark-800 font-bold text-xl">Heavener, Oklahoma</p>
                    <p className="text-dark-500 mt-2">Le Flore County</p>
                    <a
                      href="https://maps.google.com/?q=Heavener,+Oklahoma"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-wolves-600 hover:text-wolves-700 mt-5 font-semibold hover:gap-3 transition-all"
                    >
                      View on Google Maps
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-wolves-700 via-wolves-600 to-wolves-800" />
        <div className="absolute inset-0 bg-hero-pattern opacity-20" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gold-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">Contact City Hall</h2>
            <p className="text-xl text-wolves-100 mb-10 leading-relaxed">
              Have questions about city services, utilities, or community programs? We're here to
              help.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-10">
              <a
                href="tel:19186532217"
                className="flex items-center gap-3 text-white hover:text-gold-300 transition-colors group"
              >
                <span className="flex items-center justify-center w-12 h-12 bg-white/10 rounded-xl group-hover:bg-gold-500 transition-colors">
                  <Phone className="w-6 h-6" />
                </span>
                <span className="font-bold text-xl">918.653.2217</span>
              </a>
              <a
                href="mailto:HeavenerCity@gmail.com"
                className="flex items-center gap-3 text-white hover:text-gold-300 transition-colors group"
              >
                <span className="flex items-center justify-center w-12 h-12 bg-white/10 rounded-xl group-hover:bg-gold-500 transition-colors">
                  <Mail className="w-6 h-6" />
                </span>
                <span className="font-bold text-lg">HeavenerCity@gmail.com</span>
              </a>
            </div>
            <div className="inline-block bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8">
              <h3 className="font-bold text-xl text-white mb-3">Hours of Operation</h3>
              <p className="text-wolves-100 text-lg">Monday - Friday: 8:00 AM - 5:00 PM</p>
              <p className="text-wolves-200 mt-2">(Closed 12:00 PM - 1:00 PM for lunch)</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
