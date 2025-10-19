import { Link } from 'react-router-dom';
import { ArrowRight, Wrench, Code, Video, Users, Rocket, GitBranch } from 'lucide-react';
import { eventCategories, events } from '../../data/mockEvents';

const iconMap = {
  wrench: Wrench,
  code: Code,
  video: Video,
  users: Users,
  rocket: Rocket,
  'git-branch': GitBranch
};

export default function EventsHome() {
  const featuredEvents = events.filter(e => e.isFeatured && e.status === 'upcoming').slice(0, 3);

  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-purple-600/20 to-cyan-600/20" />
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-400 bg-clip-text text-transparent animate-[gradient_8s_ease_infinite]">
            Learn. Build. Contribute.
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 mb-12 max-w-3xl mx-auto">
            From live workshops to open-source programs — explore events that help you grow and connect.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/events/upcoming"
              className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg hover:from-blue-500 hover:to-cyan-500 transition-all shadow-lg shadow-blue-500/50 flex items-center justify-center space-x-2"
            >
              <span className="font-semibold">View Upcoming Events</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/events/open-source"
              className="group px-8 py-4 bg-slate-800/50 backdrop-blur-sm text-white rounded-lg hover:bg-slate-700/50 transition-all border border-slate-600 flex items-center justify-center space-x-2"
            >
              <span className="font-semibold">Explore Open Source</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {featuredEvents.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="text-3xl font-bold text-white mb-8">Featured Events</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredEvents.map((event) => (
              <Link
                key={event.id}
                to={`/events/${event.slug}`}
                className="group relative overflow-hidden rounded-xl bg-slate-900 border border-blue-800/30 hover:border-blue-500/50 transition-all"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={event.bannerImage}
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <div className="text-xs text-blue-400 font-semibold mb-2">{event.categoryName}</div>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                    {event.title}
                  </h3>
                  <p className="text-slate-400 text-sm mb-4 line-clamp-2">{event.description}</p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">{new Date(event.eventDate).toLocaleDateString()}</span>
                    <span className="text-blue-400 group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">Event Categories</h2>
          <p className="text-slate-400 text-lg">Choose the learning experience that fits your goals</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {eventCategories.map((category) => {
            const Icon = iconMap[category.icon as keyof typeof iconMap];
            const categoryPath = category.slug === 'open-source'
              ? '/events/open-source'
              : `/events/upcoming?category=${category.slug}`;

            return (
              <Link
                key={category.id}
                to={categoryPath}
                className="group relative overflow-hidden rounded-xl bg-slate-900/50 backdrop-blur-sm border border-blue-800/30 hover:border-blue-500/50 p-8 transition-all hover:shadow-lg hover:shadow-blue-500/20"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full blur-2xl group-hover:scale-150 transition-transform" />

                <div className="relative">
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    {Icon && <Icon className="w-7 h-7 text-white" />}
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-slate-400 mb-4">{category.description}</p>

                  <div className="flex items-center text-blue-400 font-semibold group-hover:translate-x-2 transition-transform">
                    <span>Explore</span>
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-600 p-12 text-center">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjEiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-20" />

          <div className="relative">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Join Our Community
            </h2>
            <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
              Connect with thousands of developers, attend exclusive events, and accelerate your learning journey.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/events/upcoming"
                className="px-8 py-4 bg-white text-blue-600 rounded-lg hover:bg-blue-50 transition-all font-semibold shadow-lg"
              >
                Browse Events
              </Link>
              <Link
                to="/events/host"
                className="px-8 py-4 bg-blue-700 text-white rounded-lg hover:bg-blue-800 transition-all font-semibold"
              >
                Host an Event
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
