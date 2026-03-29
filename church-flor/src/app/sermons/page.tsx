'use client';

import { useState } from 'react';
import { Play, Search, Calendar, Clock, User, X } from 'lucide-react';
import LiveStreamPlayer from '@/components/LiveStreamPlayer';

const sermonSeries = ['All Series', 'Hebrews: The Better Way', 'Psalms', 'Special Series', 'Foundations'];

const sermons = [
  {
    id: 1,
    title: 'Walking in Faith',
    speaker: 'Pastor James Flor',
    date: 'March 24, 2026',
    duration: '42 min',
    series: 'Hebrews: The Better Way',
    description:
      'What does it mean to walk by faith and not by sight? Pastor James opens Hebrews 11 to reveal the hall of faith and what it means for our lives today.',
    youtubeId: 'dQw4w9WgXcQ',
    tags: ['Faith', 'Hebrews', 'Christian Living'],
  },
  {
    id: 2,
    title: 'The Power of Prayer',
    speaker: 'Pastor James Flor',
    date: 'March 17, 2026',
    duration: '38 min',
    series: 'Hebrews: The Better Way',
    description:
      'Jesus is our High Priest who intercedes for us. This message unpacks what that means for our prayer lives and our access to God.',
    youtubeId: 'dQw4w9WgXcQ',
    tags: ['Prayer', 'Hebrews', 'Intercession'],
  },
  {
    id: 3,
    title: 'Grace and Truth',
    speaker: 'Pastor Sarah Flor',
    date: 'March 10, 2026',
    duration: '45 min',
    series: 'Special Series',
    description:
      'The Gospel is not just good advice — it\'s good news. Pastor Sarah explores what it means to live under grace without abandoning truth.',
    youtubeId: 'dQw4w9WgXcQ',
    tags: ['Grace', 'Gospel', 'Truth'],
  },
  {
    id: 4,
    title: 'Anchored in Hope',
    speaker: 'Pastor James Flor',
    date: 'March 3, 2026',
    duration: '40 min',
    series: 'Hebrews: The Better Way',
    description:
      'In uncertain times, hope is not wishful thinking — it\'s a sure anchor for the soul. A powerful message on the unshakeable promises of God.',
    youtubeId: 'dQw4w9WgXcQ',
    tags: ['Hope', 'Hebrews', 'Promises'],
  },
  {
    id: 5,
    title: 'Praise in the Storm',
    speaker: 'Elder David Thompson',
    date: 'February 24, 2026',
    duration: '35 min',
    series: 'Psalms',
    description:
      'The Psalms are full of raw, honest cries to God. This message explores how to praise God even in our darkest moments.',
    youtubeId: 'dQw4w9WgXcQ',
    tags: ['Worship', 'Psalms', 'Suffering'],
  },
  {
    id: 6,
    title: 'Identity in Christ',
    speaker: 'Minister Grace Okafor',
    date: 'February 17, 2026',
    duration: '37 min',
    series: 'Foundations',
    description:
      'Who are you? The world gives many answers. But Scripture tells a different story. A message on finding your identity in Christ alone.',
    youtubeId: 'dQw4w9WgXcQ',
    tags: ['Identity', 'Foundations', 'Youth'],
  },
];

function SermonModal({ sermon, onClose }: { sermon: typeof sermons[0]; onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl w-full max-w-3xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Video embed */}
        <div className="relative aspect-video bg-black">
          <iframe
            src={`https://www.youtube.com/embed/${sermon.youtubeId}?autoplay=1`}
            title={sermon.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 w-full h-full"
          />
        </div>
        {/* Info */}
        <div className="p-6">
          <div className="flex justify-between items-start gap-4">
            <div>
              <p className="text-gold-500 text-sm font-semibold mb-1">{sermon.series}</p>
              <h2 className="font-serif font-bold text-2xl text-navy-900">{sermon.title}</h2>
              <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-gray-500">
                <span className="flex items-center gap-1"><User className="w-4 h-4" />{sermon.speaker}</span>
                <span className="flex items-center gap-1"><Calendar className="w-4 h-4" />{sermon.date}</span>
                <span className="flex items-center gap-1"><Clock className="w-4 h-4" />{sermon.duration}</span>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-xl hover:bg-gray-100 text-gray-400 hover:text-gray-700 transition-colors flex-shrink-0"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <p className="text-gray-600 mt-4 leading-relaxed">{sermon.description}</p>
          <div className="flex flex-wrap gap-2 mt-4">
            {sermon.tags.map((tag) => (
              <span key={tag} className="bg-gray-100 text-gray-600 text-xs px-3 py-1 rounded-full">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SermonsPage() {
  const [selectedSeries, setSelectedSeries] = useState('All Series');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSpeaker, setActiveSpeaker] = useState('All');
  const [playingSermon, setPlayingSermon] = useState<typeof sermons[0] | null>(null);

  const speakers = ['All', ...Array.from(new Set(sermons.map((s) => s.speaker)))];

  const filtered = sermons.filter((s) => {
    const matchSeries = selectedSeries === 'All Series' || s.series === selectedSeries;
    const matchSpeaker = activeSpeaker === 'All' || s.speaker === activeSpeaker;
    const matchSearch =
      !searchQuery ||
      s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.speaker.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchSeries && matchSpeaker && matchSearch;
  });

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[55vh] flex items-center justify-center px-4 bg-gradient-to-br from-navy-950 to-navy-800 overflow-hidden">
        <div className="absolute inset-0 opacity-5 text-white font-serif text-[30rem] leading-none flex items-center justify-center select-none">
          ✝
        </div>
        <div className="relative z-10 text-center max-w-3xl mt-20">
          <span className="text-gold-400 font-semibold text-sm uppercase tracking-widest mb-3 block">
            Messages & Media
          </span>
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white leading-tight mb-6">
            Watch Sermons
          </h1>
          <p className="text-white/70 text-xl leading-relaxed mb-8">
            Access powerful, life-transforming messages from our pastoral team.
            Stream live or watch on demand — anytime, anywhere.
          </p>

          {/* Live badge */}
          <div className="inline-flex items-center gap-3 bg-red-600/90 border border-red-500 text-white px-5 py-3 rounded-full text-sm font-semibold">
            <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
            Live Every Sunday · 9:00 AM
            <button className="bg-white text-red-600 text-xs px-3 py-1 rounded-full hover:bg-red-50 transition-colors">
              Join Now
            </button>
          </div>
        </div>
      </section>

      {/* Live stream — WebRTC/WHEP */}
      <section className="bg-navy-900 py-12 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-6">
            <h2 className="font-serif text-2xl font-bold text-white">Live Stream</h2>
            <div className="flex items-center gap-2 bg-white/5 border border-white/10 text-white/60 text-xs px-3 py-1.5 rounded-full">
              <span className="italic">Broadcast via</span>
              <span className="font-semibold text-gold-400">WebRTC · Ultra-low latency</span>
            </div>
          </div>
          <LiveStreamPlayer />
          <p className="text-white/40 text-xs text-center mt-4">
            Broadcasters: stream to your WHEP endpoint using OBS 30+ or any WHIP-compatible encoder.
            Viewers enjoy sub-second latency.
          </p>
        </div>
      </section>

      {/* Sermon Library */}
      <section className="section-pad px-4">
        <div className="max-w-7xl mx-auto">
          <div className="mb-10">
            <h2 className="section-heading mb-2">Sermon Library</h2>
            <p className="text-gray-500">Browse and search our full archive of messages.</p>
          </div>

          {/* Filters */}
          <div className="flex flex-col md:flex-row gap-4 mb-10">
            {/* Search  */}
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search by title, speaker, or topic..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input-field pl-11"
              />
            </div>

            {/* Series filter */}
            <select
              value={selectedSeries}
              onChange={(e) => setSelectedSeries(e.target.value)}
              className="input-field md:w-56"
            >
              {sermonSeries.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>

          {/* Speaker tabs */}
          <div className="flex flex-wrap gap-2 mb-10">
            {speakers.map((speaker) => (
              <button
                key={speaker}
                onClick={() => setActiveSpeaker(speaker)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeSpeaker === speaker
                    ? 'bg-gold-500 text-white shadow-md'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {speaker}
              </button>
            ))}
          </div>

          {/* Results */}
          {filtered.length === 0 ? (
            <div className="text-center py-20 text-gray-400">
              <Search className="w-12 h-12 mx-auto mb-4 opacity-40" />
              <p className="text-lg">No sermons found. Try adjusting your filters.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((sermon) => (
                <button
                  key={sermon.id}
                  onClick={() => setPlayingSermon(sermon)}
                  className="card text-left group focus:outline-none focus:ring-2 focus:ring-gold-400"
                >
                  {/* Thumbnail */}
                  <div className="relative bg-gradient-to-br from-navy-800 to-navy-950 aspect-video flex items-center justify-center overflow-hidden">
                    <div className="bg-white/10 p-5 rounded-full group-hover:bg-gold-500 transition-all duration-200 group-hover:scale-110">
                      <Play className="w-8 h-8 text-white fill-white" />
                    </div>
                    <span className="absolute bottom-3 right-3 bg-black/70 text-white text-xs px-2 py-1 rounded-md">
                      {sermon.duration}
                    </span>
                    <span className="absolute top-3 left-3 bg-gold-500 text-white text-xs px-2 py-1 rounded-md font-semibold">
                      {sermon.series}
                    </span>
                  </div>

                  {/* Info */}
                  <div className="p-5">
                    <h3 className="font-serif font-bold text-navy-900 text-lg mb-2 group-hover:text-gold-600 transition-colors">
                      {sermon.title}
                    </h3>
                    <p className="text-gray-500 text-sm mb-3 line-clamp-2">{sermon.description}</p>
                    <div className="flex items-center justify-between text-xs text-gray-400 pt-3 border-t border-gray-100">
                      <span className="flex items-center gap-1">
                        <User className="w-3.5 h-3.5" />
                        {sermon.speaker}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {sermon.date}
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Podcast CTA */}
      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="section-heading mb-4">Listen on the Go</h2>
          <p className="text-gray-600 mb-8">
            Subscribe to the Fulfilling Word Int'l Church podcast and never miss a message —
            available on Spotify, Apple Podcasts, and more.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {['Spotify', 'Apple Podcasts', 'Google Podcasts'].map((platform) => (
              <a
                key={platform}
                href="#"
                className="bg-white border border-gray-200 hover:border-gold-300 hover:shadow-md text-gray-700 font-medium px-5 py-3 rounded-xl transition-all duration-200 text-sm flex items-center gap-2"
              >
                🎧 {platform}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Modal */}
      {playingSermon && (
        <SermonModal sermon={playingSermon} onClose={() => setPlayingSermon(null)} />
      )}
    </>
  );
}
