
import { useEffect, useState } from 'react'
import {
  Search, BookOpen, Code, Palette, Camera, Languages,
  Briefcase, Music, Brain, ArrowRight, Sparkles,
  Users, GraduationCap, Heart, CheckCircle, Send
} from 'lucide-react'

const skills = [
  { id: 1, title: 'Python Programming', category: 'Technology', description: 'Learn Python fundamentals, problem-solving, and real-world coding.', level: 'Beginner', icon: Code, color: 'bg-blue-100 text-blue-600' },
  { id: 2, title: 'UI/UX Design', category: 'Design', description: 'Explore user-friendly interfaces, wireframes, and design principles.', level: 'Beginner', icon: Palette, color: 'bg-pink-100 text-pink-600' },
  { id: 3, title: 'Photography', category: 'Creative', description: 'Master composition, lighting, and creative photography techniques.', level: 'All levels', icon: Camera, color: 'bg-orange-100 text-orange-600' },
  { id: 4, title: 'English Speaking', category: 'Languages', description: 'Build confidence in conversations and improve communication.', level: 'Beginner', icon: Languages, color: 'bg-green-100 text-green-600' },
  { id: 5, title: 'Digital Marketing', category: 'Business', description: 'Discover social media strategy, content, and marketing basics.', level: 'Intermediate', icon: Briefcase, color: 'bg-purple-100 text-purple-600' },
  { id: 6, title: 'Guitar Basics', category: 'Creative', description: 'Start playing guitar with chords, rhythm, and simple songs.', level: 'Beginner', icon: Music, color: 'bg-yellow-100 text-yellow-700' },
  { id: 7, title: 'Machine Learning', category: 'Technology', description: 'Understand ML concepts, models, and practical applications.', level: 'Intermediate', icon: Brain, color: 'bg-indigo-100 text-indigo-600' },
  { id: 8, title: 'Public Speaking', category: 'Personal Growth', description: 'Improve presentation skills and speak confidently in public.', level: 'All levels', icon: Users, color: 'bg-teal-100 text-teal-600' },
]

const categories = ['All Skills', 'Technology', 'Design', 'Creative', 'Languages', 'Business', 'Personal Growth']

function App() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All Skills')
  const [name, setName] = useState('')
  const [teach, setTeach] = useState('')
  const [learn, setLearn] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const [exchanges, setExchanges] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('skillswap-exchanges')) || []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem('skillswap-exchanges', JSON.stringify(exchanges))
  }, [exchanges])

  const filteredSkills = skills.filter((skill) => {
    const matchesSearch =
      skill.title.toLowerCase().includes(search.toLowerCase()) ||
      skill.description.toLowerCase().includes(search.toLowerCase())

    const matchesCategory =
      category === 'All Skills' || skill.category === category

    return matchesSearch && matchesCategory
  })

  function handleSubmit(event) {
    event.preventDefault()

    const newExchange = {
      id: Date.now(),
      name,
      teach,
      learn,
    }

    setExchanges((previous) => [...previous, newExchange])
    setSubmitted(true)
    setName('')
    setTeach('')
    setLearn('')
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-white/50 bg-white/90 backdrop-blur-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <a href="#" className="flex items-center gap-2 text-2xl font-extrabold tracking-tight text-purple-700">
            <span className="rounded-xl bg-gradient-to-br from-purple-600 to-pink-500 p-2 text-white">
              <BookOpen size={22} />
            </span>
            SkillSwap
          </a>

          <div className="hidden items-center gap-8 font-medium text-slate-600 md:flex">
            <a href="#skills" className="hover:text-purple-600">Explore Skills</a>
            <a href="#how-it-works" className="hover:text-purple-600">How It Works</a>
            <a href="#join" className="rounded-full bg-purple-600 px-6 py-2.5 text-white transition hover:bg-purple-700">
              Join the Community
            </a>
          </div>

          <a href="#join" className="rounded-full bg-purple-600 px-4 py-2 text-sm font-semibold text-white md:hidden">
            Join Us
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-violet-700 via-purple-600 to-pink-500 px-5 py-20 text-white md:py-28">
        <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full bg-pink-400/20 blur-3xl" />
        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-blue-400/20 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm">
              <Sparkles size={16} />
              Share knowledge. Build connections.
            </div>

            <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">
              Your skills are valuable. <span className="text-yellow-300">Share them.</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-purple-100">
              Learn something new by teaching what you already know.
              Connect with people, exchange skills, and grow together.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a href="#skills" className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-bold text-purple-700 shadow-lg transition hover:-translate-y-1">
                Explore Skills <ArrowRight size={18} />
              </a>
              <a href="#join" className="rounded-full border border-white/60 px-7 py-3.5 font-bold transition hover:bg-white/10">
                Start Swapping
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-8 text-sm text-purple-100">
              <div className="flex items-center gap-2"><Users size={19} /> Learn together</div>
              <div className="flex items-center gap-2"><Heart size={19} /> Share freely</div>
            </div>
          </div>

          <div className="mx-auto w-full max-w-md rounded-3xl border border-white/30 bg-white/10 p-6 shadow-2xl backdrop-blur-md md:p-8">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-sm text-purple-100">The idea is simple</p>
                <h2 className="mt-1 text-2xl font-bold">Give a skill. Get a skill.</h2>
              </div>
              <div className="rounded-2xl bg-yellow-300 p-3 text-purple-800">
                <GraduationCap size={30} />
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-2xl bg-white p-4 text-slate-800">
                <p className="text-xs font-semibold uppercase tracking-wider text-purple-500">You can teach</p>
                <p className="mt-1 text-lg font-bold">Python Programming</p>
              </div>
              <div className="flex justify-center">
                <div className="rounded-full bg-yellow-300 p-3 text-purple-800">
                  <ArrowRight size={22} />
                </div>
              </div>
              <div className="rounded-2xl bg-white p-4 text-slate-800">
                <p className="text-xs font-semibold uppercase tracking-wider text-pink-500">You want to learn</p>
                <p className="mt-1 text-lg font-bold">UI/UX Design</p>
              </div>
            </div>
            <p className="mt-5 text-center text-sm text-purple-100">No money. Just knowledge and collaboration.</p>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-20">
        <div className="text-center">
          <p className="font-bold uppercase tracking-widest text-purple-600">Discover & Learn</p>
          <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">Explore popular skills</h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-500">
            Find something you want to learn or discover a skill you can share with others.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-2xl">
          <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm focus-within:border-purple-400">
            <Search className="shrink-0 text-purple-500" size={21} />
            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search skills, e.g. Python, design, photography..."
              className="w-full bg-transparent outline-none placeholder:text-slate-400"
            />
          </div>
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                category === item
                  ? 'bg-purple-600 text-white shadow-md'
                  : 'bg-white text-slate-600 hover:bg-purple-50 hover:text-purple-700'
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredSkills.map((skill) => {
            const Icon = skill.icon
            return (
              <article key={skill.id} className="group rounded-3xl border border-slate-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">
                <div className={`mb-5 inline-flex rounded-2xl p-3 ${skill.color}`}>
                  <Icon size={27} />
                </div>
                <p className="text-xs font-bold uppercase tracking-wider text-purple-500">{skill.category}</p>
                <h3 className="mt-2 text-xl font-bold">{skill.title}</h3>
                <p className="mt-3 min-h-16 text-sm leading-relaxed text-slate-500">{skill.description}</p>
                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">{skill.level}</span>
                  <a href="#join" onClick={() => setLearn(skill.title)} className="inline-flex items-center gap-1 text-sm font-bold text-purple-600 hover:text-pink-600">
                    Learn <ArrowRight size={16} />
                  </a>
                </div>
              </article>
            )
          })}
        </div>

        {filteredSkills.length === 0 && (
          <div className="py-16 text-center text-slate-500">
            No skills found. Try another search or category.
          </div>
        )}
      </section>

      {/* How it works */}
      <section id="how-it-works" className="bg-purple-50 px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="font-bold uppercase tracking-widest text-purple-600">Simple process</p>
            <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">How SkillSwap works</h2>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              { number: '01', title: 'Share your skills', text: 'Tell the community what you are good at and what you can teach.', icon: BookOpen },
              { number: '02', title: 'Find your match', text: 'Discover skills you want to learn and people who can help.', icon: Search },
              { number: '03', title: 'Learn & grow', text: 'Connect, exchange knowledge, and grow together.', icon: GraduationCap },
            ].map((step) => {
              const Icon = step.icon
              return (
                <div key={step.number} className="rounded-3xl bg-white p-8 text-center shadow-sm">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600 to-pink-500 text-white">
                    <Icon size={30} />
                  </div>
                  <p className="mt-5 text-sm font-bold text-purple-500">STEP {step.number}</p>
                  <h3 className="mt-2 text-xl font-bold">{step.title}</h3>
                  <p className="mt-3 leading-relaxed text-slate-500">{step.text}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Join form */}
      <section id="join" className="scroll-mt-20 px-5 py-20">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:items-center">
          <div>
            <p className="font-bold uppercase tracking-widest text-purple-600">Join the community</p>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight md:text-5xl">
              Ready to exchange your knowledge?
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-500">
              Everyone has something to teach and something new to learn.
              Tell us about your skills and take your first step.
            </p>
            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-3"><CheckCircle className="text-green-500" /> Share what you already know</div>
              <div className="flex items-center gap-3"><CheckCircle className="text-green-500" /> Discover new learning opportunities</div>
              <div className="flex items-center gap-3"><CheckCircle className="text-green-500" /> Connect through knowledge exchange</div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-100 bg-white p-7 shadow-xl md:p-9">
            <h3 className="text-2xl font-bold">Create your skill profile</h3>
            <p className="mt-2 text-sm text-slate-500">Let others know what you can share and learn.</p>

            {submitted ? (
              <div className="mt-8 rounded-2xl bg-green-50 p-6 text-center">
                <CheckCircle className="mx-auto text-green-600" size={42} />
                <h4 className="mt-3 text-xl font-bold text-green-800">You're on the list!</h4>
                <p className="mt-2 text-sm text-green-700">Your skill exchange details have been saved successfully.</p>
                <button onClick={() => setSubmitted(false)} className="mt-5 font-bold text-green-800 underline">Submit another response</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                <div>
                  <label className="mb-2 block text-sm font-semibold">Your name</label>
                  <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your name" className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100" />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-semibold">Skill you can teach</label>
                  <input required value={teach} onChange={(e) => setTeach(e.target.value)} placeholder="e.g. Python, Graphic Design..." className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100" />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-semibold">Skill you want to learn</label>
                  <input required value={learn} onChange={(e) => setLearn(e.target.value)} placeholder="e.g. UI/UX Design, Public Speaking..." className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100" />
                </div>
                <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 py-3.5 font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl">
                  Submit My Skills <Send size={18} />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 px-5 py-10 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 text-center md:flex-row md:text-left">
          <div>
            <h2 className="text-2xl font-extrabold">SkillSwap</h2>
            <p className="mt-2 text-sm text-slate-400">Learn a skill. Share a skill. Grow together.</p>
          </div>
          <p className="text-sm text-slate-400">Made for curious minds. © 2026 SkillSwap.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
