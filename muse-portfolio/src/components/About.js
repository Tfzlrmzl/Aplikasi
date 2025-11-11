import React from 'react';

const About = () => {
  return (
    <section id="about" className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Tentang Saya
            </h2>
            <p className="text-gray-600 text-lg">
              Passionate web designer dengan fokus pada Adobe Muse
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 mb-8">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <div className="aspect-square bg-gradient-to-br from-purple-400 to-blue-500 rounded-2xl flex items-center justify-center text-white text-6xl font-bold">
                  MS
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Web Designer & Developer
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  Saya adalah seorang web designer yang berpengalaman dalam menggunakan Adobe Muse untuk menciptakan website yang menarik dan fungsional. Dengan lebih dari 5 tahun pengalaman, saya telah membantu berbagai klien mewujudkan visi digital mereka.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Keahlian saya meliputi desain UI/UX, responsive design, dan optimasi website untuk performa terbaik. Saya percaya bahwa desain yang baik adalah kombinasi antara estetika dan fungsionalitas.
                </p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-2">Creative Design</h4>
              <p className="text-gray-600">Desain kreatif yang unik dan menarik perhatian</p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-2">Responsive</h4>
              <p className="text-gray-600">Website yang sempurna di semua perangkat</p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-2">Fast Performance</h4>
              <p className="text-gray-600">Optimasi untuk kecepatan loading maksimal</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
