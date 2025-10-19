import { Link } from 'react-router-dom';
import { Play, FileText, Award, TrendingUp } from 'lucide-react';
import { events } from '../../data/mockEvents';

export default function PastEvents() {
  const pastEvents = events.filter(event => event.status === 'past');

  const hallOfFame = [
    {
      id: '1',
      name: 'Alex Rivera',
      achievement: 'Top Contributor - Python Workshop',
      image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=400',
      stats: '127 commits'
    },
    {
      id: '2',
      name: 'Priya Sharma',
      achievement: '1st Place - AI Hackathon',
      image: 'https://images.pexels.com/photos/3861958/pexels-photo-3861958.jpeg?auto=compress&cs=tinysrgb&w=400',
      stats: 'Perfect score'
    },
    {
      id: '3',
      name: 'Marcus Johnson',
      achievement: 'Most Active Learner - DevOps Summit',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400',
      stats: '98% attendance'
    },
    {
      id: '4',
      name: 'Sofia Chen',
      achievement: 'Best Project - Bootcamp 2024',
      image: 'https://images.pexels.com/photos/3861787/pexels-photo-3861787.jpeg?auto=compress&cs=tinysrgb&w=400',
      stats: '5000+ users'
    }
  ];

  return (
    <div className="min-h-screen">
      <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 border-b border-blue-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Past Events</h1>
          <p className="text-slate-300 text-lg">Relive the moments, watch replays, and celebrate achievements</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <section className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-white mb-2">Hall of Fame</h2>
              <p className="text-slate-400">Celebrating our top learners and contributors</p>
            </div>
            <Award className="w-10 h-10 text-yellow-400" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {hallOfFame.map((member) => (
              <div
                key={member.id}
                className="relative group overflow-hidden rounded-xl bg-gradient-to-br from-slate-900 to-slate-800 border border-yellow-600/30 p-6 hover:border-yellow-500/50 transition-all"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-yellow-500/10 rounded-full blur-2xl group-hover:scale-150 transition-transform" />

                <div className="relative text-center">
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full overflow-hidden border-2 border-yellow-500">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <h3 className="text-lg font-bold text-white mb-1">{member.name}</h3>
                  <p className="text-sm text-slate-400 mb-2">{member.achievement}</p>

                  <div className="flex items-center justify-center space-x-2">
                    <TrendingUp className="w-4 h-4 text-yellow-400" />
                    <span className="text-sm text-yellow-400 font-semibold">{member.stats}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-3xl font-bold text-white mb-8">Event Archive</h2>

          {pastEvents.length === 0 ? (
            <div className="text-center py-16 bg-slate-900/50 rounded-xl border border-slate-800">
              <FileText className="w-16 h-16 text-slate-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-slate-400 mb-2">No past events yet</h3>
              <p className="text-slate-500">Check back soon for event replays and summaries</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pastEvents.map((event) => (
                <div
                  key={event.id}
                  className="group relative overflow-hidden rounded-xl bg-slate-900 border border-blue-800/30 hover:border-blue-500/50 transition-all"
                >
                  <div className="aspect-video overflow-hidden relative">
                    <img
                      src={event.bannerImage}
                      alt={event.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Play className="w-12 h-12 text-white" />
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="text-xs text-blue-400 font-semibold mb-2">{event.categoryName}</div>
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                      {event.title}
                    </h3>
                    <p className="text-slate-400 text-sm mb-4 line-clamp-2">{event.description}</p>

                    <div className="text-sm text-slate-500 mb-4">
                      {new Date(event.eventDate).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </div>

                    <div className="flex gap-3">
                      {event.replayLink && (
                        <a
                          href={event.replayLink}
                          className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors flex items-center justify-center space-x-2 text-sm font-semibold"
                        >
                          <Play className="w-4 h-4" />
                          <span>Watch Replay</span>
                        </a>
                      )}
                      {event.summaryLink && (
                        <a
                          href={event.summaryLink}
                          className="flex-1 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors flex items-center justify-center space-x-2 text-sm font-semibold"
                        >
                          <FileText className="w-4 h-4" />
                          <span>Summary</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
