import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, MapPin, Clock, User, ExternalLink, Twitter, Linkedin, Github } from 'lucide-react';
import { events, speakers, eventSchedules } from '../../data/mockEvents';

export default function EventDetails() {
  const { eventSlug } = useParams();
  const event = events.find(e => e.slug === eventSlug);

  if (!event) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Event Not Found</h2>
          <Link to="/events/upcoming" className="text-blue-400 hover:text-blue-300">
            ← Back to Events
          </Link>
        </div>
      </div>
    );
  }

  const eventSpeakers = speakers[event.id] || [];
  const schedule = eventSchedules[event.id] || [];
  const relatedEvents = events
    .filter(e => e.id !== event.id && e.categoryId === event.categoryId && e.status === 'upcoming')
    .slice(0, 3);

  const eventGallery = [
    'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=800'
  ];

  return (
    <div className="min-h-screen">
      <div className="relative h-96 overflow-hidden">
        <img
          src={event.bannerImage}
          alt={event.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent" />

        <div className="absolute bottom-0 left-0 right-0">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
            <Link
              to="/events/upcoming"
              className="inline-flex items-center text-slate-300 hover:text-white mb-4 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Events
            </Link>

            <div className="flex items-center space-x-3 mb-4">
              <span className="px-3 py-1 bg-blue-600 text-white text-xs font-semibold rounded-full">
                {event.categoryName}
              </span>
              <span className="px-3 py-1 bg-green-600 text-white text-xs font-semibold rounded-full capitalize">
                {event.status}
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{event.title}</h1>

            <div className="flex flex-wrap gap-6 text-slate-300">
              <div className="flex items-center space-x-2">
                <Calendar className="w-5 h-5 text-blue-400" />
                <span>
                  {new Date(event.eventDate).toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-5 h-5 text-blue-400" />
                <span>
                  {new Date(event.eventDate).toLocaleTimeString('en-US', {
                    hour: 'numeric',
                    minute: '2-digit'
                  })}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-5 h-5 text-blue-400" />
                <span>{event.location}</span>
              </div>
              <div className="flex items-center space-x-2">
                <User className="w-5 h-5 text-blue-400" />
                <span>Hosted by {event.host}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">About This Event</h2>
              <p className="text-slate-300 leading-relaxed text-lg">{event.description}</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">What You'll Learn</h2>
              <ul className="space-y-3">
                <li className="flex items-start space-x-3">
                  <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white text-xs">✓</span>
                  </div>
                  <p className="text-slate-300">Hands-on experience with industry-standard tools and frameworks</p>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white text-xs">✓</span>
                  </div>
                  <p className="text-slate-300">Best practices and real-world implementation strategies</p>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white text-xs">✓</span>
                  </div>
                  <p className="text-slate-300">Interactive Q&A sessions with expert instructors</p>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white text-xs">✓</span>
                  </div>
                  <p className="text-slate-300">Networking opportunities with fellow developers</p>
                </li>
              </ul>
            </section>

            {eventSpeakers.length > 0 && (
              <section>
                <h2 className="text-2xl font-bold text-white mb-6">Speakers</h2>
                <div className="space-y-6">
                  {eventSpeakers.map((speaker) => (
                    <div
                      key={speaker.id}
                      className="flex items-start space-x-4 p-6 bg-slate-900 rounded-xl border border-slate-800"
                    >
                      <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-blue-500 flex-shrink-0">
                        <img
                          src={speaker.image}
                          alt={speaker.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-white mb-2">{speaker.name}</h3>
                        <p className="text-slate-400 mb-4">{speaker.bio}</p>

                        <div className="flex space-x-3">
                          {speaker.socialLinks.twitter && (
                            <a
                              href={speaker.socialLinks.twitter}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="w-8 h-8 bg-slate-800 hover:bg-blue-600 rounded-full flex items-center justify-center transition-colors"
                            >
                              <Twitter className="w-4 h-4 text-white" />
                            </a>
                          )}
                          {speaker.socialLinks.linkedin && (
                            <a
                              href={speaker.socialLinks.linkedin}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="w-8 h-8 bg-slate-800 hover:bg-blue-600 rounded-full flex items-center justify-center transition-colors"
                            >
                              <Linkedin className="w-4 h-4 text-white" />
                            </a>
                          )}
                          {speaker.socialLinks.github && (
                            <a
                              href={speaker.socialLinks.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="w-8 h-8 bg-slate-800 hover:bg-slate-700 rounded-full flex items-center justify-center transition-colors"
                            >
                              <Github className="w-4 h-4 text-white" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {schedule.length > 0 && (
              <section>
                <h2 className="text-2xl font-bold text-white mb-6">Event Schedule</h2>
                <div className="relative">
                  <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-600 to-cyan-600" />

                  <div className="space-y-6">
                    {schedule.map((item) => (
                      <div key={item.id} className="relative pl-12">
                        <div className="absolute left-0 w-8 h-8 bg-blue-600 rounded-full border-4 border-slate-950 flex items-center justify-center">
                          <Clock className="w-4 h-4 text-white" />
                        </div>

                        <div className="bg-slate-900 rounded-lg border border-slate-800 p-4">
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="text-lg font-bold text-white">{item.activity}</h3>
                            <span className="text-blue-400 font-semibold text-sm">{item.time}</span>
                          </div>
                          {item.description && (
                            <p className="text-slate-400">{item.description}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            )}

            <section>
              <h2 className="text-2xl font-bold text-white mb-6">Event Gallery</h2>
              <div className="grid grid-cols-3 gap-4">
                {eventGallery.map((image, index) => (
                  <div
                    key={index}
                    className="aspect-square rounded-lg overflow-hidden cursor-pointer group"
                  >
                    <img
                      src={image}
                      alt={`Event moment ${index + 1}`}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              <div className="bg-slate-900 rounded-xl border border-blue-800/30 p-6">
                <h3 className="text-xl font-bold text-white mb-4">
                  {event.status === 'upcoming' ? 'Register Now' : 'Event Concluded'}
                </h3>

                {event.status === 'upcoming' && (
                  <>
                    <div className="space-y-4 mb-6">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-400">Price</span>
                        <span className="text-white font-semibold">Free</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-400">Duration</span>
                        <span className="text-white font-semibold">Full Day</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-400">Format</span>
                        <span className="text-white font-semibold">{event.location}</span>
                      </div>
                    </div>

                    <a
                      href={event.registrationLink}
                      className="block w-full px-4 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg hover:from-blue-500 hover:to-cyan-500 transition-all font-semibold text-center flex items-center justify-center space-x-2"
                    >
                      <span>Register Now</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </>
                )}

                {event.status === 'past' && (
                  <div className="space-y-3">
                    {event.replayLink && (
                      <a
                        href={event.replayLink}
                        className="block w-full px-4 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg hover:from-blue-500 hover:to-cyan-500 transition-all font-semibold text-center"
                      >
                        Watch Replay
                      </a>
                    )}
                    {event.summaryLink && (
                      <a
                        href={event.summaryLink}
                        className="block w-full px-4 py-3 bg-slate-800 text-white rounded-lg hover:bg-slate-700 transition-all font-semibold text-center"
                      >
                        Read Summary
                      </a>
                    )}
                  </div>
                )}
              </div>

              <div className="bg-gradient-to-br from-blue-900/30 to-cyan-900/30 rounded-xl border border-blue-800/30 p-6">
                <h3 className="text-white font-bold mb-2">Have Questions?</h3>
                <p className="text-slate-300 text-sm mb-4">
                  Get answers about the event, schedule, or registration process.
                </p>
                <button className="w-full px-4 py-2 bg-slate-800 text-white rounded-lg hover:bg-slate-700 transition-all text-sm font-semibold">
                  Contact Support
                </button>
              </div>
            </div>
          </div>
        </div>

        {relatedEvents.length > 0 && (
          <section className="mt-16">
            <h2 className="text-3xl font-bold text-white mb-8">Similar Events</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedEvents.map((relatedEvent) => (
                <Link
                  key={relatedEvent.id}
                  to={`/events/${relatedEvent.slug}`}
                  className="group relative overflow-hidden rounded-xl bg-slate-900 border border-blue-800/30 hover:border-blue-500/50 transition-all"
                >
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={relatedEvent.bannerImage}
                      alt={relatedEvent.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <div className="text-xs text-blue-400 font-semibold mb-2">{relatedEvent.categoryName}</div>
                    <h3 className="text-lg font-bold text-white mb-2 group-hover:text-blue-400 transition-colors line-clamp-2">
                      {relatedEvent.title}
                    </h3>
                    <div className="text-sm text-slate-400">
                      {new Date(relatedEvent.eventDate).toLocaleDateString()}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
