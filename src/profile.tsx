import reactLogo from './assets/me.jpg'
import './index.css'

function profile() {
  return (
    <>
      {/* Static Header — mirrors Dashboard/Mini Blog header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex flex-col items-center gap-3">
          <img
            src={reactLogo}
            alt="Profile"
            className="w-auto h-50 rounded-full border-4 border-blue-200 shadow-md"
          />
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-800">Reynaldo D Aquit</h2>
          </div>
        </div>
      </div>

      {/* Scrollable Content — mirrors Dashboard/Mini Blog body */}
      <div className="h-96 lg:h-[calc(100vh-12rem)] overflow-y-auto p-6 space-y-6">

        {/* Profile Description */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">About</h3>
          <div className="grid grid-cols-1 gap-2">
            {[
              { icon: '📍', label: 'Location', value: 'Philippines', color: 'from-rose-50 to-pink-50', border: 'border-rose-100', accent: 'text-rose-600' },
              { icon: '💼', label: 'Experience', value: '3+ years', color: 'from-amber-50 to-yellow-50', border: 'border-amber-100', accent: 'text-amber-600' },
              { icon: '💻', label: 'Setup', value: 'Work From Home', color: 'from-sky-50 to-cyan-50', border: 'border-sky-100', accent: 'text-sky-600' },
              {
                icon: '🎓',
                label: 'Education',
                value: [
                  { text: 'BS in Information Technology', tag: 'Bachelor (4Years)' },
                  { text: 'MS in Information Technology', tag: 'Masters (2years + summer class)' },
                  { text: ['Computer Technician (5 months)', 'SPARK: 3D Animation (1 month)'], tag: 'Diploma(s)' },
                ],
                color: 'from-violet-50 to-purple-50',
                border: 'border-violet-100',
                accent: 'text-violet-600',
              },
              { icon: '🛠️', label: 'NC2', value: 'Computer System Servicing (CSS)', color: 'from-emerald-50 to-green-50', border: 'border-emerald-100', accent: 'text-emerald-600' },
            ].map(({ icon, label, value, color, border, accent }) => {
              const items = Array.isArray(value)
                ? value.map((item) => (typeof item === 'string' ? { text: [item], tag: undefined } : { text: Array.isArray(item.text) ? item.text : [item.text], tag: item.tag }))
                : value
                  .split(/<br\s*\/?>|\n/i)
                  .map((s) => s.trim())
                  .filter(Boolean)
                  .map((text) => ({ text: [text], tag: undefined }))
              return (
                <div
                  key={label}
                  className={`flex items-start gap-3 bg-gradient-to-r ${color} border ${border} rounded-xl p-3 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 group cursor-default`}
                >
                  <span className="text-lg group-hover:scale-125 transition-transform duration-200 inline-block mt-0.5">{icon}</span>
                  <div className="min-w-0 flex-1">
                    <p className={`text-xs font-semibold uppercase tracking-wider ${accent}`}>{label}</p>
                    <div className="mt-1 space-y-2">
                      {items.map(({ text, tag }) => (
                        <div key={text.join('-')} className="flex flex-col items-start gap-1">
                          {text.map((line) => (
                            <p key={line} className="text-sm font-medium text-gray-700 leading-snug">
                              {line}
                            </p>
                          ))}
                          {tag && (
                            <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold bg-white text-violet-700 border border-violet-200 shadow-xs">
                              {tag}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Skills Section */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">Technical Skills</h3>
          <div className="space-y-3">

            {/* 3D Animation */}
            <div className="bg-gradient-to-br from-orange-50 to-orange-50 border border-blue-100 rounded-xl p-3 hover:shadow-md transition-shadow duration-200">
              <div className="flex items-center gap-2 mb-2.5">
                <span className="text-base">📹</span>
                <span className="text-xs font-bold text-orange-800 uppercase tracking-wider">3D Animation</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {['Blender'].map((skill) => (
                  <span key={skill} className="px-2.5 py-1 bg-white text-orange-700 rounded-lg text-xs font-semibold border border-blue-200 shadow-sm hover:border-blue-400 hover:shadow-md hover:-translate-y-0.5 transition-all duration-150 cursor-default">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Frontend */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 rounded-xl p-3 hover:shadow-md transition-shadow duration-200">
              <div className="flex items-center gap-2 mb-2.5">
                <span className="text-base">🖥️</span>
                <span className="text-xs font-bold text-blue-800 uppercase tracking-wider">Frontend</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {['React', 'Nuxt.js', 'Vue.js', 'bootstrap'].map((skill) => (
                  <span key={skill} className="px-2.5 py-1 bg-white text-blue-700 rounded-lg text-xs font-semibold border border-blue-200 shadow-sm hover:border-blue-400 hover:shadow-md hover:-translate-y-0.5 transition-all duration-150 cursor-default">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Backend */}
            <div className="bg-gradient-to-br from-emerald-50 to-green-50 border border-emerald-100 rounded-xl p-3 hover:shadow-md transition-shadow duration-200">
              <div className="flex items-center gap-2 mb-2.5">
                <span className="text-base">⚙️</span>
                <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider">Backend & DB</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {['Node.js', 'PHP', 'Laravel', 'Hono', 'MySQL', 'Rest API'].map((skill) => (
                  <span key={skill} className="px-2.5 py-1 bg-white text-emerald-700 rounded-lg text-xs font-semibold border border-emerald-200 shadow-sm hover:border-emerald-400 hover:shadow-md hover:-translate-y-0.5 transition-all duration-150 cursor-default">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Styling */}
            <div className="bg-gradient-to-br from-pink-50 to-rose-50 border border-pink-100 rounded-xl p-3 hover:shadow-md transition-shadow duration-200">
              <div className="flex items-center gap-2 mb-2.5">
                <span className="text-base">🎨</span>
                <span className="text-xs font-bold text-pink-800 uppercase tracking-wider">Styling</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {['Tailwindcss', 'Bootstrap'].map((skill) => (
                  <span key={skill} className="px-2.5 py-1 bg-white text-pink-700 rounded-lg text-xs font-semibold border border-pink-200 shadow-sm hover:border-pink-400 hover:shadow-md hover:-translate-y-0.5 transition-all duration-150 cursor-default">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Tools Section */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">Tools</h3>
          <div className="space-y-3">

            {/* AI Tools */}
            <div className="bg-gradient-to-br from-indigo-50 to-violet-50 border border-indigo-100 rounded-xl p-3 hover:shadow-md transition-shadow duration-200">
              <div className="flex items-center gap-2 mb-2.5">
                <span className="text-base">🤖</span>
                <span className="text-xs font-bold text-indigo-800 uppercase tracking-wider">AI Pair Programming</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {['Antigravity Agent', 'GitHub Copilot Chat'].map((tool) => (
                  <span key={tool} className="px-2.5 py-1 bg-white text-indigo-700 rounded-lg text-xs font-semibold border border-indigo-200 shadow-sm hover:border-indigo-400 hover:shadow-md hover:-translate-y-0.5 transition-all duration-150 cursor-default">
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* Dev Tools */}
            <div className="bg-gradient-to-br from-slate-50 to-gray-100 border border-slate-200 rounded-xl p-3 hover:shadow-md transition-shadow duration-200">
              <div className="flex items-center gap-2 mb-2.5">
                <span className="text-base">🛠️</span>
                <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">Development</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {['VSCode', 'Antigravity IDE', 'Git', 'XAMPP'].map((tool) => (
                  <span key={tool} className="px-2.5 py-1 bg-white text-slate-700 rounded-lg text-xs font-semibold border border-slate-200 shadow-sm hover:border-slate-400 hover:shadow-md hover:-translate-y-0.5 transition-all duration-150 cursor-default">
                    {tool}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Contact Section */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">Contact & Links</h3>
          <div className="space-y-2">
            {[
              { icon: '📞', label: 'Phone', value: '+63 906 290 5452', href: 'tel:+639062905452', color: 'from-green-50 to-emerald-50', border: 'border-green-100', accent: 'text-green-600', hover: 'hover:border-green-300' },
              { icon: '📧', label: 'Email', value: 'aquit.reynaldo@gmail.com', href: 'mailto:aquit.reynaldo@gmail.com', color: 'from-sky-50 to-cyan-50', border: 'border-sky-100', accent: 'text-sky-600', hover: 'hover:border-sky-300' },
              { icon: '🔗', label: 'LinkedIn', value: 'reynaldo-aquit', href: 'https://linkedin.com/in/reynaldo-aquit-70b715257/', color: 'from-blue-50 to-indigo-50', border: 'border-blue-100', accent: 'text-blue-600', hover: 'hover:border-blue-300' },
              { icon: '🐙', label: 'GitHub', value: 'reynaldo-aquit', href: 'https://github.com/reynaldo-aquit', color: 'from-slate-50 to-gray-100', border: 'border-slate-200', accent: 'text-slate-600', hover: 'hover:border-slate-400' },
            ].map(({ icon, label, value, href, color, border, accent, hover }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noreferrer' : undefined}
                className={`flex items-center gap-3 bg-gradient-to-r ${color} border ${border} ${hover} rounded-xl p-3 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 group cursor-pointer`}
              >
                <span className="text-lg group-hover:scale-125 transition-transform duration-200 inline-block">{icon}</span>
                <div className="min-w-0">
                  <p className={`text-xs font-semibold uppercase tracking-wider ${accent}`}>{label}</p>
                  <p className="text-sm font-medium text-gray-700 truncate group-hover:text-gray-900 transition-colors">{value}</p>
                </div>
                <span className="ml-auto text-gray-300 group-hover:text-gray-500 group-hover:translate-x-0.5 transition-all text-sm">→</span>
              </a>
            ))}
          </div>
        </div>

      </div>
    </>
  )
}
export default profile;

