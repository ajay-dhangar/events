import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, Users, Globe, ExternalLink, Github, Clock, CheckCircle2 } from 'lucide-react';
import { openSourcePrograms } from '../../data/mockEvents';

export default function ProgramDetails() {
  const { programSlug } = useParams();
  const program = openSourcePrograms.find(p => p.slug === programSlug);

  if (!program) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Program Not Found</h2>
          <Link to="/events/open-source" className="text-blue-400 hover:text-blue-300">
            ← Back to Programs
          </Link>
        </div>
      </div>
    );
  }

  const galleryImages = [
    'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/3861958/pexels-photo-3861958.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=800'
  ];

  const relatedPrograms = openSourcePrograms
    .filter(p => p.id !== program.id && p.isActive)
    .slice(0, 3);

  const howToApplySteps = [
    'Visit the program website and review the eligibility criteria',
    'Create or update your GitHub profile with relevant projects',
    'Explore the list of participating organizations and projects',
    'Submit your application with a clear proposal',
    'Connect with mentors and start contributing'
  ];

  return (
    <div className="min-h-screen">
      <div className="relative h-96 overflow-hidden">
        <img
          src={program.bannerImage}
          alt={program.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent" />

        <div className="absolute bottom-0 left-0 right-0">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
            <Link
              to="/events/open-source"
              className="inline-flex items-center text-slate-300 hover:text-white mb-4 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Programs
            </Link>

            <div className="flex items-start space-x-6">
              <div className="w-24 h-24 rounded-xl overflow-hidden border-2 border-slate-700 bg-slate-900 flex-shrink-0">
                <img
                  src={program.logoImage}
                  alt={`${program.name} logo`}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-3">
                  <h1 className="text-4xl font-bold text-white">{program.name}</h1>
                  <span className="px-3 py-1 bg-gradient-to-r from-green-600 to-blue-600 text-white text-xs font-semibold rounded-full">
                    {program.programType}
                  </span>
                </div>
                <p className="text-slate-300 text-lg">{program.organizer}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">About the Program</h2>
              <p className="text-slate-300 leading-relaxed">{program.description}</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">How to Apply</h2>
              <div className="space-y-4">
                {howToApplySteps.map((step, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-600 to-cyan-600 flex items-center justify-center flex-shrink-0 text-white font-bold text-sm">
                      {index + 1}
                    </div>
                    <p className="text-slate-300 pt-1">{step}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">Program Highlights</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-start space-x-3 p-4 bg-slate-900 rounded-lg border border-slate-800">
                  <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-white font-semibold mb-1">Expert Mentorship</h3>
                    <p className="text-slate-400 text-sm">Learn from industry professionals</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3 p-4 bg-slate-900 rounded-lg border border-slate-800">
                  <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-white font-semibold mb-1">Real Projects</h3>
                    <p className="text-slate-400 text-sm">Contribute to production code</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3 p-4 bg-slate-900 rounded-lg border border-slate-800">
                  <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-white font-semibold mb-1">Certificates</h3>
                    <p className="text-slate-400 text-sm">Recognition for your contributions</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3 p-4 bg-slate-900 rounded-lg border border-slate-800">
                  <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-white font-semibold mb-1">Community</h3>
                    <p className="text-slate-400 text-sm">Join a global developer network</p>
                  </div>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">Gallery</h2>
              <div className="grid grid-cols-2 gap-4">
                {galleryImages.map((image, index) => (
                  <div key={index} className="aspect-video rounded-lg overflow-hidden">
                    <img
                      src={image}
                      alt={`Program highlight ${index + 1}`}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              <div className="bg-slate-900 rounded-xl border border-blue-800/30 p-6">
                <h3 className="text-xl font-bold text-white mb-4">Program Details</h3>

                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <Clock className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm text-slate-400 mb-1">Duration</div>
                      <div className="text-white font-medium">{program.duration}</div>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Users className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm text-slate-400 mb-1">Eligibility</div>
                      <div className="text-white font-medium">{program.eligibility}</div>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Globe className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm text-slate-400 mb-1">Type</div>
                      <div className="text-white font-medium">{program.programType} Program</div>
                    </div>
                  </div>

                  {program.startDate && (
                    <div className="flex items-start space-x-3">
                      <Calendar className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="text-sm text-slate-400 mb-1">Program Dates</div>
                        <div className="text-white font-medium">
                          {new Date(program.startDate).toLocaleDateString()} - {new Date(program.endDate!).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-6 space-y-3">
                  <a
                    href={program.participationLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full px-4 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg hover:from-blue-500 hover:to-cyan-500 transition-all font-semibold text-center flex items-center justify-center space-x-2"
                  >
                    <span>Join Program</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>

                  {program.githubRepo && (
                    <a
                      href={program.githubRepo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full px-4 py-3 bg-slate-800 text-white rounded-lg hover:bg-slate-700 transition-all font-semibold text-center flex items-center justify-center space-x-2"
                    >
                      <Github className="w-4 h-4" />
                      <span>View Repository</span>
                    </a>
                  )}
                </div>
              </div>

              <div className="bg-gradient-to-br from-blue-900/30 to-cyan-900/30 rounded-xl border border-blue-800/30 p-6">
                <h3 className="text-white font-bold mb-2">Need Help?</h3>
                <p className="text-slate-300 text-sm mb-4">
                  Join our community to get guidance on your application and contribution journey.
                </p>
                <button className="w-full px-4 py-2 bg-slate-800 text-white rounded-lg hover:bg-slate-700 transition-all text-sm font-semibold">
                  Join Community
                </button>
              </div>
            </div>
          </div>
        </div>

        {relatedPrograms.length > 0 && (
          <section className="mt-16">
            <h2 className="text-3xl font-bold text-white mb-8">More Programs</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPrograms.map((relatedProgram) => (
                <Link
                  key={relatedProgram.id}
                  to={`/events/open-source/${relatedProgram.slug}`}
                  className="group relative overflow-hidden rounded-xl bg-slate-900 border border-blue-800/30 hover:border-blue-500/50 transition-all"
                >
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={relatedProgram.bannerImage}
                      alt={relatedProgram.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="text-lg font-bold text-white mb-2 group-hover:text-blue-400 transition-colors line-clamp-2">
                      {relatedProgram.name}
                    </h3>
                    <p className="text-slate-400 text-sm line-clamp-2">{relatedProgram.description}</p>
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
