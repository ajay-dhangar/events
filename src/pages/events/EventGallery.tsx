import { useState } from 'react';
import { X, Play, Calendar } from 'lucide-react';

interface MediaItem {
  id: string;
  type: 'image' | 'video';
  url: string;
  caption: string;
  category: string;
  year: number;
}

const galleryItems: MediaItem[] = [
  {
    id: '1',
    type: 'image',
    url: 'https://images.pexels.com/photos/3861958/pexels-photo-3861958.jpeg?auto=compress&cs=tinysrgb&w=800',
    caption: 'React Workshop 2024 - Participants collaborating',
    category: 'Workshop',
    year: 2024
  },
  {
    id: '2',
    type: 'image',
    url: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800',
    caption: 'DevOps Summit keynote presentation',
    category: 'Webinar',
    year: 2024
  },
  {
    id: '3',
    type: 'image',
    url: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=800',
    caption: 'Data Science Workshop hands-on session',
    category: 'Workshop',
    year: 2024
  },
  {
    id: '4',
    type: 'image',
    url: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800',
    caption: 'AI Hackathon team collaboration',
    category: 'Hackathon',
    year: 2025
  },
  {
    id: '5',
    type: 'image',
    url: 'https://images.pexels.com/photos/8439093/pexels-photo-8439093.jpeg?auto=compress&cs=tinysrgb&w=800',
    caption: 'Web3 Bootcamp coding session',
    category: 'Bootcamp',
    year: 2025
  },
  {
    id: '6',
    type: 'image',
    url: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=800',
    caption: 'Cloud Architecture masterclass',
    category: 'Webinar',
    year: 2025
  },
  {
    id: '7',
    type: 'image',
    url: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800',
    caption: 'Community meetup networking session',
    category: 'Meetup',
    year: 2024
  },
  {
    id: '8',
    type: 'image',
    url: 'https://images.pexels.com/photos/6771900/pexels-photo-6771900.jpeg?auto=compress&cs=tinysrgb&w=800',
    caption: 'Blockchain development workshop',
    category: 'Workshop',
    year: 2025
  },
  {
    id: '9',
    type: 'image',
    url: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=800',
    caption: 'Open source program kickoff',
    category: 'Open Source',
    year: 2025
  },
  {
    id: '10',
    type: 'image',
    url: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=800',
    caption: 'Tech talk and speaker session',
    category: 'Webinar',
    year: 2024
  },
  {
    id: '11',
    type: 'image',
    url: 'https://images.pexels.com/photos/3861787/pexels-photo-3861787.jpeg?auto=compress&cs=tinysrgb&w=800',
    caption: 'Hackathon winner announcement',
    category: 'Hackathon',
    year: 2024
  },
  {
    id: '12',
    type: 'image',
    url: 'https://images.pexels.com/photos/7376/startup-photos.jpg?auto=compress&cs=tinysrgb&w=800',
    caption: 'Full-stack bootcamp graduation',
    category: 'Bootcamp',
    year: 2024
  }
];

export default function EventGallery() {
  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedYear, setSelectedYear] = useState<string>('all');

  const categories = ['all', 'Workshop', 'Hackathon', 'Webinar', 'Meetup', 'Bootcamp', 'Open Source'];
  const years = ['all', '2025', '2024'];

  const filteredItems = galleryItems.filter(item => {
    const categoryMatch = selectedCategory === 'all' || item.category === selectedCategory;
    const yearMatch = selectedYear === 'all' || item.year.toString() === selectedYear;
    return categoryMatch && yearMatch;
  });

  return (
    <div className="min-h-screen">
      <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 border-b border-blue-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Event Gallery</h1>
          <p className="text-slate-300 text-lg">Moments captured from our amazing events and programs</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="flex items-center space-x-2">
            <Calendar className="w-5 h-5 text-slate-400" />
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-colors cursor-pointer"
            >
              {years.map(year => (
                <option key={year} value={year}>
                  {year === 'all' ? 'All Years' : year}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-900 text-slate-400 hover:bg-slate-800 border border-slate-700'
                }`}
              >
                {category === 'all' ? 'All Types' : category}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <p className="text-slate-400">
            Showing {filteredItems.length} {filteredItems.length === 1 ? 'item' : 'items'}
          </p>
        </div>

        {filteredItems.length === 0 ? (
          <div className="text-center py-16">
            <Calendar className="w-16 h-16 text-slate-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-slate-400 mb-2">No media found</h3>
            <p className="text-slate-500">Try adjusting your filters</p>
          </div>
        ) : (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="break-inside-avoid group relative overflow-hidden rounded-xl cursor-pointer"
                onClick={() => setSelectedMedia(item)}
              >
                <div className="relative">
                  <img
                    src={item.url}
                    alt={item.caption}
                    className="w-full rounded-xl transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-xl">
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <p className="text-white font-semibold mb-1">{item.caption}</p>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-blue-400">{item.category}</span>
                        <span className="text-slate-300">{item.year}</span>
                      </div>
                    </div>
                  </div>

                  {item.type === 'video' && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-16 h-16 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Play className="w-8 h-8 text-white ml-1" />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        <section className="mt-16 bg-gradient-to-br from-blue-900/30 to-purple-900/30 rounded-xl border border-blue-800/30 p-8 text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Want to See Your Event Here?</h2>
          <p className="text-slate-300 mb-6 max-w-2xl mx-auto">
            Host your own event and create memorable experiences for the CodeHarborHub community
          </p>
          <a
            href="/events/host"
            className="inline-block px-8 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg hover:from-blue-500 hover:to-cyan-500 transition-all font-semibold"
          >
            Host an Event
          </a>
        </section>
      </div>

      {selectedMedia && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          onClick={() => setSelectedMedia(null)}
        >
          <button
            className="absolute top-4 right-4 w-10 h-10 bg-slate-900 hover:bg-slate-800 rounded-full flex items-center justify-center transition-colors"
            onClick={() => setSelectedMedia(null)}
          >
            <X className="w-6 h-6 text-white" />
          </button>

          <div className="max-w-5xl w-full" onClick={(e) => e.stopPropagation()}>
            <img
              src={selectedMedia.url}
              alt={selectedMedia.caption}
              className="w-full rounded-lg"
            />
            <div className="mt-4 bg-slate-900/80 backdrop-blur-sm rounded-lg p-4">
              <h3 className="text-white font-bold text-lg mb-2">{selectedMedia.caption}</h3>
              <div className="flex items-center space-x-4 text-sm">
                <span className="text-blue-400">{selectedMedia.category}</span>
                <span className="text-slate-400">{selectedMedia.year}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
