import { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Calendar, MapPin, Filter, Clock } from 'lucide-react';
import { events, eventCategories } from '../../data/mockEvents';

export default function UpcomingEvents() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');
  const [searchQuery, setSearchQuery] = useState('');

  const upcomingEvents = useMemo(() => {
    return events
      .filter(event => event.status === 'upcoming')
      .filter(event => {
        if (selectedCategory === 'all') return true;
        const category = eventCategories.find(c => c.id === event.categoryId);
        return category?.slug === selectedCategory;
      })
      .filter(event => {
        if (!searchQuery) return true;
        return event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
               event.description.toLowerCase().includes(searchQuery.toLowerCase());
      })
      .sort((a, b) => new Date(a.eventDate).getTime() - new Date(b.eventDate).getTime());
  }, [selectedCategory, searchQuery]);

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    if (category === 'all') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', category);
    }
    setSearchParams(searchParams);
  };

  const getTimeUntilEvent = (eventDate: string) => {
    const now = new Date();
    const event = new Date(eventDate);
    const diffTime = event.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return 'Starting soon';
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Tomorrow';
    if (diffDays < 7) return `${diffDays} days`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks`;
    return `${Math.floor(diffDays / 30)} months`;
  };

  return (
    <div className="min-h-screen">
      <div className="bg-gradient-to-r from-blue-900/50 to-cyan-900/50 border-b border-blue-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Upcoming Events</h1>
          <p className="text-slate-300 text-lg">Join us for workshops, hackathons, and learning experiences</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row gap-6 mb-8">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search events..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>

          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-slate-400" />
            <select
              value={selectedCategory}
              onChange={(e) => handleCategoryChange(e.target.value)}
              className="px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-colors cursor-pointer"
            >
              <option value="all">All Categories</option>
              {eventCategories.map(category => (
                <option key={category.id} value={category.slug}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mb-6 flex items-center justify-between">
          <p className="text-slate-400">
            Showing {upcomingEvents.length} {upcomingEvents.length === 1 ? 'event' : 'events'}
          </p>
        </div>

        {upcomingEvents.length === 0 ? (
          <div className="text-center py-16">
            <Calendar className="w-16 h-16 text-slate-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-slate-400 mb-2">No upcoming events found</h3>
            <p className="text-slate-500">Try adjusting your filters or check back later</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {upcomingEvents.map((event) => (
              <Link
                key={event.id}
                to={`/events/${event.slug}`}
                className="group relative overflow-hidden rounded-xl bg-slate-900 border border-blue-800/30 hover:border-blue-500/50 transition-all hover:shadow-lg hover:shadow-blue-500/20"
              >
                <div className="flex flex-col sm:flex-row">
                  <div className="sm:w-48 h-48 sm:h-auto overflow-hidden flex-shrink-0">
                    <img
                      src={event.bannerImage}
                      alt={event.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>

                  <div className="flex-1 p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="text-xs text-blue-400 font-semibold mb-2">{event.categoryName}</div>
                        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                          {event.title}
                        </h3>
                      </div>
                      <div className="px-3 py-1 bg-blue-900/50 text-blue-300 text-xs font-semibold rounded-full border border-blue-700/50">
                        {getTimeUntilEvent(event.eventDate)}
                      </div>
                    </div>

                    <p className="text-slate-400 text-sm mb-4 line-clamp-2">{event.description}</p>

                    <div className="space-y-2 text-sm">
                      <div className="flex items-center text-slate-400">
                        <Calendar className="w-4 h-4 mr-2 text-blue-400" />
                        {new Date(event.eventDate).toLocaleDateString('en-US', {
                          weekday: 'short',
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric'
                        })}
                      </div>
                      <div className="flex items-center text-slate-400">
                        <Clock className="w-4 h-4 mr-2 text-blue-400" />
                        {new Date(event.eventDate).toLocaleTimeString('en-US', {
                          hour: 'numeric',
                          minute: '2-digit'
                        })}
                      </div>
                      <div className="flex items-center text-slate-400">
                        <MapPin className="w-4 h-4 mr-2 text-blue-400" />
                        {event.location}
                      </div>
                    </div>

                    <div className="mt-4 pt-4 border-t border-slate-800 flex items-center justify-between">
                      <span className="text-sm text-slate-500">Hosted by {event.host}</span>
                      <span className="text-blue-400 font-semibold group-hover:translate-x-1 transition-transform">
                        View Details →
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
