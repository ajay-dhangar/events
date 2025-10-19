import { Link } from 'react-router-dom';
import { ArrowRight, Globe, Users as UsersIcon, GitBranch, Calendar } from 'lucide-react';
import { openSourcePrograms } from '../../data/mockEvents';

export default function OpenSourcePrograms() {
  const activePrograms = openSourcePrograms.filter(p => p.isActive);

  return (
    <div className="min-h-screen">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-green-600/20 via-blue-600/20 to-purple-600/20" />
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-green-500/30 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          <div className="inline-block mb-4">
            <div className="flex items-center space-x-2 px-4 py-2 bg-green-900/30 rounded-full border border-green-500/30">
              <GitBranch className="w-4 h-4 text-green-400" />
              <span className="text-green-400 text-sm font-semibold">Open Source Programs</span>
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-green-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
            Code. Collaborate. Contribute.
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 mb-12 max-w-3xl mx-auto">
            Join global and CodeHarborHub-led open-source programs to grow your skills and network.
          </p>

          <div className="flex flex-wrap justify-center gap-8 text-center">
            <div className="px-6 py-4 bg-slate-900/50 backdrop-blur-sm rounded-xl border border-slate-700">
              <div className="text-3xl font-bold text-white mb-1">{activePrograms.length}+</div>
              <div className="text-slate-400 text-sm">Active Programs</div>
            </div>
            <div className="px-6 py-4 bg-slate-900/50 backdrop-blur-sm rounded-xl border border-slate-700">
              <div className="text-3xl font-bold text-white mb-1">10K+</div>
              <div className="text-slate-400 text-sm">Contributors</div>
            </div>
            <div className="px-6 py-4 bg-slate-900/50 backdrop-blur-sm rounded-xl border border-slate-700">
              <div className="text-3xl font-bold text-white mb-1">500+</div>
              <div className="text-slate-400 text-sm">Projects</div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">Featured Programs</h2>
          <p className="text-slate-400 text-lg">
            Contribute to meaningful open-source projects and make an impact
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activePrograms.map((program) => (
            <Link
              key={program.id}
              to={`/events/open-source/${program.slug}`}
              className="group relative overflow-hidden rounded-xl bg-slate-900 border border-blue-800/30 hover:border-blue-500/50 transition-all hover:shadow-lg hover:shadow-blue-500/20"
            >
              <div className="absolute top-0 right-0 px-3 py-1 bg-gradient-to-r from-green-600 to-blue-600 text-white text-xs font-semibold rounded-bl-xl">
                {program.programType}
              </div>

              <div className="aspect-video overflow-hidden">
                <img
                  src={program.bannerImage}
                  alt={program.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>

              <div className="p-6">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-12 h-12 rounded-lg overflow-hidden border border-slate-700 flex-shrink-0">
                    <img
                      src={program.logoImage}
                      alt={`${program.name} logo`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors line-clamp-2">
                    {program.name}
                  </h3>
                </div>

                <p className="text-slate-400 text-sm mb-4 line-clamp-3">{program.description}</p>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-slate-400">
                    <Globe className="w-4 h-4 mr-2 text-blue-400" />
                    {program.organizer}
                  </div>
                  <div className="flex items-center text-sm text-slate-400">
                    <Calendar className="w-4 h-4 mr-2 text-blue-400" />
                    {program.duration}
                  </div>
                  <div className="flex items-center text-sm text-slate-400">
                    <UsersIcon className="w-4 h-4 mr-2 text-blue-400" />
                    {program.eligibility}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-800">
                  <span className="text-sm text-green-400 font-semibold">Active</span>
                  <div className="flex items-center text-blue-400 font-semibold group-hover:translate-x-1 transition-transform">
                    <span className="text-sm">Learn More</span>
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-green-600 to-blue-600 p-12">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjEiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-20" />

          <div className="relative text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Why Contribute to Open Source?
            </h2>
            <p className="text-green-100 text-lg mb-8 max-w-2xl mx-auto">
              Build your portfolio, learn from experts, and make a real impact in the developer community.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <GitBranch className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-white font-bold mb-2">Real Experience</h3>
                <p className="text-green-100 text-sm">
                  Work on production-grade projects used by thousands
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <UsersIcon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-white font-bold mb-2">Mentorship</h3>
                <p className="text-green-100 text-sm">
                  Learn from experienced developers and industry experts
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Globe className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-white font-bold mb-2">Global Network</h3>
                <p className="text-green-100 text-sm">
                  Connect with developers from around the world
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
