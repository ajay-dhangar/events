import { useState } from 'react';
import { CheckCircle2, Upload, Calendar, MapPin, Users, Type, FileText, Image as ImageIcon } from 'lucide-react';

export default function HostEvent() {
  const [formData, setFormData] = useState({
    eventName: '',
    eventType: 'workshop',
    description: '',
    date: '',
    time: '',
    location: '',
    expectedAttendees: '',
    hostName: '',
    hostEmail: '',
    bannerImage: null as File | null
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData(prev => ({ ...prev, bannerImage: e.target.files![0] }));
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center">
          <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">Submission Received!</h2>
          <p className="text-slate-300 mb-8">
            Thank you for your event proposal. Our team will review your submission and get back to you within 2-3 business days.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors font-semibold"
          >
            Submit Another Event
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className="relative overflow-hidden bg-gradient-to-r from-blue-900/50 to-purple-900/50 border-b border-blue-800/30">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Host an Event</h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Share your knowledge and passion with the CodeHarborHub community
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <div className="bg-slate-900 rounded-xl border border-slate-800 p-6">
            <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4">
              <span className="text-white font-bold text-xl">1</span>
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Submit Proposal</h3>
            <p className="text-slate-400 text-sm">
              Fill out the form with your event details and vision
            </p>
          </div>

          <div className="bg-slate-900 rounded-xl border border-slate-800 p-6">
            <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4">
              <span className="text-white font-bold text-xl">2</span>
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Review Process</h3>
            <p className="text-slate-400 text-sm">
              Our team reviews your proposal and provides feedback
            </p>
          </div>

          <div className="bg-slate-900 rounded-xl border border-slate-800 p-6">
            <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4">
              <span className="text-white font-bold text-xl">3</span>
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Go Live</h3>
            <p className="text-slate-400 text-sm">
              Once approved, we'll help you promote and run your event
            </p>
          </div>
        </div>

        <div className="bg-slate-900 rounded-xl border border-blue-800/30 p-8">
          <h2 className="text-2xl font-bold text-white mb-6">Event Proposal Form</h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="flex items-center space-x-2 text-slate-300 mb-2 font-medium">
                  <Type className="w-4 h-4" />
                  <span>Event Name</span>
                </label>
                <input
                  type="text"
                  name="eventName"
                  value={formData.eventName}
                  onChange={handleChange}
                  required
                  placeholder="e.g., Advanced React Workshop"
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>

              <div>
                <label className="flex items-center space-x-2 text-slate-300 mb-2 font-medium">
                  <Users className="w-4 h-4" />
                  <span>Event Type</span>
                </label>
                <select
                  name="eventType"
                  value={formData.eventType}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-colors cursor-pointer"
                >
                  <option value="workshop">Workshop</option>
                  <option value="hackathon">Hackathon</option>
                  <option value="webinar">Webinar</option>
                  <option value="meetup">Meetup</option>
                  <option value="bootcamp">Bootcamp</option>
                </select>
              </div>
            </div>

            <div>
              <label className="flex items-center space-x-2 text-slate-300 mb-2 font-medium">
                <FileText className="w-4 h-4" />
                <span>Event Description</span>
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
                rows={5}
                placeholder="Describe your event, what attendees will learn, and what makes it unique..."
                className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors resize-none"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="flex items-center space-x-2 text-slate-300 mb-2 font-medium">
                  <Calendar className="w-4 h-4" />
                  <span>Event Date</span>
                </label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>

              <div>
                <label className="flex items-center space-x-2 text-slate-300 mb-2 font-medium">
                  <Calendar className="w-4 h-4" />
                  <span>Start Time</span>
                </label>
                <input
                  type="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="flex items-center space-x-2 text-slate-300 mb-2 font-medium">
                  <MapPin className="w-4 h-4" />
                  <span>Location</span>
                </label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  required
                  placeholder="Virtual or Physical Address"
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>

              <div>
                <label className="flex items-center space-x-2 text-slate-300 mb-2 font-medium">
                  <Users className="w-4 h-4" />
                  <span>Expected Attendees</span>
                </label>
                <input
                  type="number"
                  name="expectedAttendees"
                  value={formData.expectedAttendees}
                  onChange={handleChange}
                  required
                  placeholder="e.g., 50"
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="flex items-center space-x-2 text-slate-300 mb-2 font-medium">
                  <Type className="w-4 h-4" />
                  <span>Your Name</span>
                </label>
                <input
                  type="text"
                  name="hostName"
                  value={formData.hostName}
                  onChange={handleChange}
                  required
                  placeholder="John Doe"
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>

              <div>
                <label className="flex items-center space-x-2 text-slate-300 mb-2 font-medium">
                  <Type className="w-4 h-4" />
                  <span>Your Email</span>
                </label>
                <input
                  type="email"
                  name="hostEmail"
                  value={formData.hostEmail}
                  onChange={handleChange}
                  required
                  placeholder="john@example.com"
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="flex items-center space-x-2 text-slate-300 mb-2 font-medium">
                <ImageIcon className="w-4 h-4" />
                <span>Event Banner Image</span>
              </label>
              <div className="relative">
                <input
                  type="file"
                  onChange={handleFileChange}
                  accept="image/*"
                  className="hidden"
                  id="banner-upload"
                />
                <label
                  htmlFor="banner-upload"
                  className="flex items-center justify-center w-full px-4 py-8 bg-slate-800 border-2 border-dashed border-slate-700 rounded-lg text-slate-400 hover:border-blue-500 hover:text-blue-400 transition-colors cursor-pointer"
                >
                  <div className="text-center">
                    <Upload className="w-8 h-8 mx-auto mb-2" />
                    <p className="font-medium">
                      {formData.bannerImage ? formData.bannerImage.name : 'Click to upload banner image'}
                    </p>
                    <p className="text-sm mt-1">PNG, JPG up to 5MB</p>
                  </div>
                </label>
              </div>
            </div>

            <div className="flex items-start space-x-3 p-4 bg-blue-900/20 border border-blue-800/30 rounded-lg">
              <CheckCircle2 className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-slate-300">
                By submitting this form, you agree to our event hosting guidelines and commit to delivering a high-quality learning experience.
              </p>
            </div>

            <div className="flex gap-4">
              <button
                type="submit"
                className="flex-1 px-6 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg hover:from-blue-500 hover:to-cyan-500 transition-all font-semibold text-lg"
              >
                Submit Event Proposal
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
