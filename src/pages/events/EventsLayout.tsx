import { Outlet, Link } from 'react-router-dom';
import { Calendar, Home } from 'lucide-react';

export default function EventsLayout() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-blue-950 to-slate-950">
      <nav className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur-lg border-b border-blue-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/events" className="flex items-center space-x-3 group">
              <Calendar className="w-8 h-8 text-blue-400 group-hover:text-blue-300 transition-colors" />
              <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                CodeHarborHub Events
              </span>
            </Link>

            <div className="flex items-center space-x-6">
              <Link
                to="/events"
                className="text-slate-300 hover:text-white transition-colors flex items-center space-x-2"
              >
                <Home className="w-4 h-4" />
                <span>Home</span>
              </Link>
              <Link
                to="/events/upcoming"
                className="text-slate-300 hover:text-white transition-colors"
              >
                Upcoming
              </Link>
              <Link
                to="/events/past"
                className="text-slate-300 hover:text-white transition-colors"
              >
                Past Events
              </Link>
              <Link
                to="/events/open-source"
                className="text-slate-300 hover:text-white transition-colors"
              >
                Open Source
              </Link>
              <Link
                to="/events/gallery"
                className="text-slate-300 hover:text-white transition-colors"
              >
                Gallery
              </Link>
              <Link
                to="/events/host"
                className="px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg hover:from-blue-500 hover:to-cyan-500 transition-all"
              >
                Host Event
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main>
        <Outlet />
      </main>

      <footer className="bg-slate-900 border-t border-blue-800/30 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <Calendar className="w-8 h-8 text-blue-400" />
                <span className="text-xl font-bold text-white">CodeHarborHub Events</span>
              </div>
              <p className="text-slate-400 mb-4">
                The world's most powerful learning platform. Join workshops, hackathons, and open-source programs.
              </p>
            </div>

            <div>
              <h3 className="text-white font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><Link to="/events/upcoming" className="text-slate-400 hover:text-white transition-colors">Upcoming Events</Link></li>
                <li><Link to="/events/past" className="text-slate-400 hover:text-white transition-colors">Past Events</Link></li>
                <li><Link to="/events/open-source" className="text-slate-400 hover:text-white transition-colors">Open Source</Link></li>
                <li><Link to="/events/gallery" className="text-slate-400 hover:text-white transition-colors">Gallery</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-semibold mb-4">Get Involved</h3>
              <ul className="space-y-2">
                <li><Link to="/events/host" className="text-slate-400 hover:text-white transition-colors">Host an Event</Link></li>
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Become a Speaker</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Sponsor</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 mt-8 pt-8 text-center text-slate-400">
            <p>&copy; 2025 CodeHarborHub. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
