import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-900 font-sans overflow-hidden">
      {/* Top Banner */}
      <div className="w-full bg-brand-pink text-white py-2 px-6 flex justify-between items-center text-sm font-medium">
        <div className="flex gap-6 mx-auto max-w-6xl w-full">
          <span className="bg-yellow-400 text-black px-3 py-1 rounded-full text-xs font-bold">Pupil Login</span>
          <Link href="#" className="hover:text-red-200 transition">Parent Login</Link>
          <Link href="#" className="hover:text-yellow-200 transition">School Login</Link>
        </div>
        <div className="flex gap-4">
          <a href="#" aria-label="Facebook">FB</a>
          <a href="#" aria-label="Twitter">TW</a>
          <a href="#" aria-label="Instagram">IG</a>
        </div>
      </div>

      {/* Header */}
      <header className="max-w-6xl mx-auto w-full flex justify-between items-center py-6 px-4">
        <div className="flex items-center gap-2">
          {/* Logo */}
          <div className="relative w-12 h-10 flex-shrink-0 mr-1">
            <div className="absolute bottom-1 left-0 w-6 h-7 bg-[#3b82f6] text-white text-[12px] font-bold flex items-center justify-center rounded-[4px] transform -rotate-6 border-[1.5px] border-white shadow-sm">A</div>
            <div className="absolute top-0 left-3 w-6 h-7 bg-[#fbbf24] text-white text-[12px] font-bold flex items-center justify-center rounded-[4px] transform rotate-6 z-10 border-[1.5px] border-white shadow-sm">B</div>
            <div className="absolute bottom-0 right-0 w-6 h-7 bg-[#8b5cf6] text-white text-[12px] font-bold flex items-center justify-center rounded-[4px] z-20 border-[1.5px] border-white shadow-sm">C</div>
          </div>
          <span className="text-2xl font-bold tracking-tight"><span className="text-[#ed487e]">Learning</span><span className="text-[#0f172a]">Loom</span></span>
        </div>
        <nav className="hidden md:flex gap-8 text-sm font-semibold text-gray-600">
          <Link href="#" className="text-yellow-500">For School</Link>
          <Link href="#" className="hover:text-gray-900">Parents</Link>
          <Link href="#" className="hover:text-gray-900">Year 7 Intervention</Link>
          <Link href="#" className="hover:text-gray-900">Blog</Link>
        </nav>
        <button className="bg-brand-purple text-white px-6 py-2.5 rounded-full font-semibold hover:bg-brand-pink transition-colors">
          Sign Up
        </button>
      </header>

      {/* Hero Section */}
      <section className="max-w-4xl mx-auto text-center mt-12 px-4 relative">
        <div className="absolute top-10 left-10 w-4 h-4 rounded-full bg-blue-500"></div>
        <div className="absolute top-40 right-20 w-3 h-3 rounded-full bg-yellow-400"></div>
        <div className="absolute top-80 right-10 w-6 h-6 rounded-full bg-brand-pink"></div>

        <h1 className="text-5xl md:text-6xl font-extrabold text-brand-purple leading-tight">
          Boost Maths And English<br />Skills From Year 3-6
        </h1>
        <p className="mt-6 text-gray-500 text-lg max-w-xl mx-auto">
          The all-in-one online platform to accelerate KS2 skills and develop confidence.
        </p>
        
        <div className="mt-8 flex justify-center gap-4">
          <button className="bg-yellow-400 text-brand-purple px-8 py-3 rounded-full font-bold shadow-lg hover:scale-105 transition-transform">
            School
          </button>
          <button className="text-gray-500 font-semibold px-8 py-3 hover:text-gray-800 transition-colors">
            Parents
          </button>
        </div>

        {/* Hero Images Grid */}
        <div className="mt-16 flex justify-center items-end gap-6 relative">
          {/* Image 1 */}
          <div className="w-48 h-64 rounded-full overflow-hidden border-8 border-white shadow-xl relative z-10">
            <Image src="/images/hero_boy_1778063827120.png" alt="Boy" fill className="object-cover" />
          </div>
          {/* Image 2 (Center, slightly larger/higher) */}
          <div className="w-56 h-72 rounded-full overflow-hidden border-8 border-white shadow-xl relative z-20 mb-8">
            <Image src="/images/hero_girl_write_1778063841834.png" alt="Girl writing" fill className="object-cover" />
          </div>
          {/* Image 3 */}
          <div className="w-48 h-64 rounded-full overflow-hidden border-8 border-white shadow-xl relative z-10">
            <Image src="/images/hero_girl_cheer_1778063858482.png" alt="Girl cheering" fill className="object-cover" />
          </div>
        </div>
      </section>

      {/* Trusted By Section */}
      <section className="max-w-6xl mx-auto mt-24 px-4 text-center">
        <p className="text-sm font-semibold text-gray-400 mb-8 tracking-widest uppercase">Trusted by several unicorn companies</p>
        <div className="flex flex-wrap justify-center gap-12 items-center opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
          <span className="text-2xl font-bold flex items-center gap-2"><div className="w-6 h-6 rounded-md bg-current"></div> Class</span>
          <span className="text-2xl font-bold italic">treva.</span>
          <span className="text-2xl font-bold font-serif">kanba</span>
          <span className="text-2xl font-bold text-green-700">Evergreen</span>
          <span className="text-2xl font-bold text-red-600">Castrol</span>
        </div>
      </section>

      {/* KS2 Reporting Section */}
      <section className="max-w-6xl mx-auto mt-32 px-4 text-center relative">
        <div className="absolute -top-10 left-10 w-3 h-3 rounded-full bg-yellow-400"></div>
        <div className="absolute top-20 right-20 w-4 h-4 rounded-full bg-brand-light-purple"></div>

        <h2 className="text-3xl font-extrabold text-brand-purple">KS2 All-Through Reporting</h2>
        <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
          Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-16 text-left">
          {/* Card 1 */}
          <div className="bg-white p-8 rounded-3xl shadow-[0_10px_40px_rgba(0,0,0,0.05)] hover:-translate-y-2 transition-transform border border-gray-100">
            <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center mb-6">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"/><path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd"/></svg>
            </div>
            <h3 className="font-bold text-lg mb-3 text-brand-purple">Year 3</h3>
            <p className="text-gray-500 text-sm leading-relaxed">Builds solid foundation in Maths and English and address misconceptions earlier. Mirodo will support you to improve and boost early key skills.</p>
          </div>
          {/* Card 2 */}
          <div className="bg-white p-8 rounded-3xl shadow-[0_10px_40px_rgba(0,0,0,0.05)] hover:-translate-y-2 transition-transform border border-gray-100">
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd"/></svg>
            </div>
            <h3 className="font-bold text-lg mb-3 text-brand-purple">Year 4</h3>
            <p className="text-gray-500 text-sm leading-relaxed">Boost Lower KS2 performance with early intervention. Mirodo will help pupils develop key skills to prepare for Year 5.</p>
          </div>
          {/* Card 3 */}
          <div className="bg-white p-8 rounded-3xl shadow-[0_10px_40px_rgba(0,0,0,0.05)] hover:-translate-y-2 transition-transform border border-gray-100">
            <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-xl flex items-center justify-center mb-6">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z"/></svg>
            </div>
            <h3 className="font-bold text-lg mb-3 text-brand-purple">Year 5</h3>
            <p className="text-gray-500 text-sm leading-relaxed">Prepare early for the KS2 SATs and consolidate skills for Maths and English. Mirodo's engaging learning platform will help pupils to strengthen key topics.</p>
          </div>
          {/* Card 4 */}
          <div className="bg-white p-8 rounded-3xl shadow-[0_10px_40px_rgba(0,0,0,0.05)] hover:-translate-y-2 transition-transform border border-gray-100">
            <div className="w-12 h-12 bg-pink-100 text-pink-600 rounded-xl flex items-center justify-center mb-6">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/></svg>
            </div>
            <h3 className="font-bold text-lg mb-3 text-brand-purple">Year 6</h3>
            <p className="text-gray-500 text-sm leading-relaxed">Raise KS2 SATs results with an adaptive and personalised approach. Support pupils to build familiarity with Mirodo's SATs questions and practice tests.</p>
          </div>
        </div>
      </section>

      {/* All In One Assessment */}
      <section className="max-w-6xl mx-auto mt-32 px-4 grid md:grid-cols-2 gap-16 items-center">
        <div className="relative">
          <div className="w-96 h-96 bg-brand-yellow rounded-t-full mx-auto overflow-hidden relative">
            <Image src="/images/assessment_girl_1778063876440.png" alt="Student with laptop" fill className="object-cover object-top pt-10 px-8 hover:scale-105 transition-transform duration-700" />
          </div>
          <div className="absolute top-1/2 -left-4 w-4 h-4 rounded-full bg-brand-green"></div>
        </div>
        
        <div>
          <h2 className="text-3xl font-extrabold text-brand-purple mb-6">All-In-One Assessment Platform<br/>For Catching Up And Beyond</h2>
          <p className="text-gray-500 mb-8">Mirodo can help you to:</p>
          <ul className="space-y-4 text-sm text-gray-600 mb-10 font-medium">
            <li className="flex items-start gap-3">
              <div className="min-w-6 min-h-6 rounded-full bg-purple-100 text-brand-purple flex items-center justify-center mt-0.5">✓</div>
              Identify and address any gaps in learning with regular short but effective assessments.
            </li>
            <li className="flex items-start gap-3">
              <div className="min-w-6 min-h-6 rounded-full bg-purple-100 text-brand-purple flex items-center justify-center mt-0.5">✓</div>
              Set targeted formative assessments for your in-class or for remote learning.
            </li>
            <li className="flex items-start gap-3">
              <div className="min-w-6 min-h-6 rounded-full bg-purple-100 text-brand-purple flex items-center justify-center mt-0.5">✓</div>
              Instant comprehensive feedback and reporting to support targeted intervention.
            </li>
          </ul>

          <div className="flex flex-col sm:flex-row gap-4">
            <div className="bg-brand-purple text-white p-6 rounded-3xl flex-1 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-16 h-16 bg-white/5 rounded-bl-full group-hover:scale-150 transition-transform"></div>
              <div className="flex gap-4 items-center mb-2">
                 <div className="text-3xl">🔒</div>
                 <h4 className="font-bold text-lg">Formative</h4>
              </div>
              <p className="text-xs text-purple-200">Save time preparing assessments for unit tests, interventions, homework and in-class. Our bank of over 30,000 online questions is aligned with the National Curriculum. Check-in with the understanding of any topic across any subject area.</p>
            </div>
            
            <div className="bg-brand-purple text-white p-6 rounded-3xl flex-1 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-16 h-16 bg-white/5 rounded-bl-full group-hover:scale-150 transition-transform"></div>
              <div className="flex gap-4 items-center mb-2">
                 <div className="text-3xl">📋</div>
                 <h4 className="font-bold text-lg">Summative</h4>
              </div>
              <p className="text-xs text-purple-200 mb-4">Our KS2 summative assessment range includes Maths, Grammar, Punctuation, Spelling and Reading. Track progress in and across KS2. From baseline assessments to termly tests.</p>
              <button className="bg-yellow-400 text-brand-purple px-4 py-1.5 rounded-full text-xs font-bold w-max">Book A Demo</button>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="max-w-6xl mx-auto mt-32 px-4 grid md:grid-cols-2 gap-16 items-center relative">
         <div className="absolute top-0 left-0 w-2 h-2 rounded-full bg-brand-pink"></div>
         <div className="absolute bottom-20 right-10 w-3 h-3 rounded-full bg-blue-400"></div>

         <div>
           <h2 className="text-3xl font-extrabold text-brand-purple mb-6">Why Choose Us?</h2>
           <div className="space-y-4 text-sm text-gray-500 leading-relaxed">
             <p>Mirodo has been an excellent addition to our school's offering of online learning tools. It is so easy to set tasks and monitor pupil's progress towards learning, in and any subject, and it is engaging and user friendly for pupils.</p>
             <p>Sometimes working in Years 3, 4 and 5, finding banks of questions that you are confident match the year group's required objectives can be hard to find. Mirodo gives teachers confidence that the questions being set are pitched completely at the correct level.</p>
             <p>It has been really useful as a tool for homework, allowing children to consolidate their understanding of concepts taught in school.</p>
             <p>The platform is easy to use for both teachers and pupils, and I cannot recommend it highly enough.</p>
           </div>
         </div>
         <div className="relative">
           <div className="w-80 h-80 bg-yellow-400 rounded-t-full mx-auto relative overflow-hidden">
             <Image src="/images/thomas_portrait_1778063893115.png" alt="Teacher" fill className="object-cover pt-8 px-6 hover:scale-105 transition-transform duration-500" />
           </div>
           {/* Testimonial Badge */}
           <div className="absolute bottom-10 -left-6 md:left-4 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 w-64 border border-gray-50">
             <div className="w-10 h-10 bg-gray-200 rounded-full flex-shrink-0"></div>
             <div>
               <h4 className="font-bold text-brand-purple text-sm">Thomas Kowalski. AHT</h4>
               <p className="text-xs text-gray-500">St Clare's Catholic School</p>
             </div>
           </div>
         </div>
      </section>

      {/* Registration Section */}
      <section className="max-w-5xl mx-auto mt-32 px-4">
        <div className="rounded-[40px] overflow-hidden flex flex-col md:flex-row shadow-2xl relative">
          <div className="absolute -left-6 top-1/2 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg text-blue-500">💬</div>
          
          <div className="bg-gradient-to-br from-orange-400 to-pink-500 p-12 md:w-1/2 text-white relative">
             <h2 className="text-3xl font-bold mb-8">Register For Your Free Demo</h2>
             <ul className="space-y-4 font-medium">
               <li className="flex items-center gap-3"><div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-xs">✓</div> Evaluate Mirodo as an all-in-one assessment platform</li>
               <li className="flex items-center gap-3"><div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-xs">✓</div> Take a look at our formative question bank</li>
               <li className="flex items-center gap-3"><div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-xs">✓</div> Review the platform's data</li>
               <li className="flex items-center gap-3"><div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-xs">✓</div> See our full range of planning and reporting tools</li>
               <li className="flex items-center gap-3"><div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-xs">✓</div> Q&A portion</li>
             </ul>
          </div>
          <div className="bg-brand-purple p-12 md:w-1/2">
            <form className="flex flex-col gap-5 h-full justify-center relative">
              <div className="absolute -right-6 top-1/2 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg text-pink-500">❤️</div>
              <input type="text" placeholder="First Name *" className="w-full bg-white rounded-xl px-4 py-3 outline-none" required />
              <input type="text" placeholder="Job Title *" className="w-full bg-white rounded-xl px-4 py-3 outline-none" required />
              <input type="email" placeholder="School Email Address *" className="w-full bg-white rounded-xl px-4 py-3 outline-none" required />
              <button type="submit" className="bg-yellow-400 text-brand-purple font-bold py-3 rounded-xl mt-2 hover:bg-yellow-300 transition-colors">Book A Free 20-Minutes Demo</button>
            </form>
          </div>
          <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg text-brand-purple text-xl">🎓</div>
        </div>
      </section>

      {/* How Mirodo Can Help You */}
      <section className="max-w-4xl mx-auto mt-32 px-4 text-center">
        <h2 className="text-3xl font-extrabold text-brand-purple mb-4">How Mirodo Can Help You</h2>
        <p className="text-gray-500 mb-16 text-sm">Save time and see results with an effective all-in-one platform. Build confidence with our random question generator across the Curriculum and give you data insights for attainment, progress and intervention.</p>

        <div className="relative border-l-2 border-gray-100 ml-4 md:ml-1/2 md:translate-x-[1px] space-y-16 pb-8">
          
          {/* Step 1 */}
          <div className="relative pl-8 md:pl-0 md:w-1/2 md:text-right pr-8">
            <div className="absolute left-[-9px] md:-right-4 md:left-auto top-0 w-4 h-4 bg-brand-light-purple rounded-full shadow-[0_0_0_8px_rgba(144,120,235,0.2)]"></div>
            <div className="flex items-center gap-3 md:justify-end mb-2">
              <h3 className="font-bold text-lg text-brand-purple">Planning</h3>
              <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center text-xl">📝</div>
            </div>
            <p className="text-sm text-gray-500">Save up to 5 hours per week planning assessments, homework and classwork. Search thousands of questions mapped to the NC for every topic.</p>
          </div>

          {/* Step 2 */}
          <div className="relative pl-8 md:pl-8 md:ml-auto md:w-1/2 md:text-left">
            <div className="absolute left-[-9px] top-0 w-4 h-4 bg-orange-400 rounded-full shadow-[0_0_0_8px_rgba(251,146,60,0.2)]"></div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-xl">✅</div>
              <h3 className="font-bold text-lg text-brand-purple">Marking</h3>
            </div>
            <p className="text-sm text-gray-500">Reduce your workload with Mirodo's instant marking and feedback tool. Instantly identify gaps in learning to target interventions.</p>
          </div>

          {/* Step 3 */}
          <div className="relative pl-8 md:pl-0 md:w-1/2 md:text-right pr-8">
            <div className="absolute left-[-9px] md:-right-4 md:left-auto top-0 w-4 h-4 bg-pink-500 rounded-full shadow-[0_0_0_8px_rgba(236,72,153,0.2)]"></div>
            <div className="flex items-center gap-3 md:justify-end mb-2">
              <h3 className="font-bold text-lg text-brand-purple">Data</h3>
              <div className="w-8 h-8 rounded-full bg-pink-100 flex items-center justify-center text-xl">📊</div>
            </div>
            <p className="text-sm text-gray-500">Track the impact of your interventions with detailed reporting tools. Analyze class, group and individual level performance in seconds.</p>
          </div>

        </div>
      </section>

      {/* Build Confidence Section */}
      <section className="max-w-6xl mx-auto mt-24 px-4">
        <div className="bg-brand-purple rounded-3xl overflow-hidden flex flex-col md:flex-row shadow-xl relative">
          {/* Decorative globe top left */}
          <div className="absolute -top-12 -left-6 w-24 h-24 bg-[url('https://upload.wikimedia.org/wikipedia/commons/e/ec/Earth_-_The_Blue_Marble_%282002%29.jpg')] rounded-full shadow-2xl bg-cover bg-center border-4 border-white hidden md:block"></div>
          
          <div className="p-12 md:w-1/2 text-white relative flex flex-col justify-center">
            <div className="absolute top-10 right-10 w-2 h-2 rounded-full bg-pink-500"></div>
            <h2 className="text-3xl font-bold mb-4">Build Confidence<br/>And Fluency</h2>
            <p className="text-sm text-purple-200 mb-6 leading-relaxed">Ensure a solid foundation in core subjects. Build confidence and fluency with an engaging learning platform.</p>
            <p className="text-sm text-purple-200 leading-relaxed">It is so important that pupils establish a solid foundation in core subjects to ensure they are best prepared for secondary school and beyond.</p>
            <p className="text-sm text-purple-200 mt-4 leading-relaxed">Our content allows your pupils to build confidence, identify gaps in knowledge and consolidate topics with engaging activities and practice material.</p>
          </div>
          <div className="md:w-1/2 relative min-h-[300px]">
            <Image src="/images/kids_reading_1778063908754.png" alt="Kids reading" fill className="object-cover" />
          </div>
        </div>
      </section>

      {/* Features Showcase smaller cards */}
      <section className="max-w-6xl mx-auto mt-16 px-4 grid md:grid-cols-2 gap-6">
         <div className="bg-white border border-gray-100 p-8 rounded-3xl shadow-[0_10px_30px_rgba(0,0,0,0.03)] flex gap-6 items-center hover:-translate-y-1 transition-transform">
           <div className="w-24 h-24 bg-gray-100 rounded-2xl flex-shrink-0 relative overflow-hidden">
              <Image src="/images/hero_boy_1778063827120.png" alt="Boy typing" fill className="object-cover" />
           </div>
           <div>
             <h4 className="text-brand-purple font-bold text-lg mb-2 flex items-center gap-2">
               <span className="text-pink-500 text-2xl">⚡</span> GO LIVE
             </h4>
             <p className="text-xs text-gray-500 leading-relaxed">Boost pupil engagement. Increase participation with a fun, interactive learning environment. Award certificates, coins and avatars to motivate learning.</p>
           </div>
         </div>
         <div className="bg-white border border-gray-100 p-8 rounded-3xl shadow-[0_10px_30px_rgba(0,0,0,0.03)] flex gap-6 items-center hover:-translate-y-1 transition-transform">
           <div className="w-24 h-24 bg-purple-50 rounded-2xl flex-shrink-0 relative overflow-hidden p-2 flex items-center justify-center">
             <div className="w-full h-full bg-brand-purple rounded relative overflow-hidden">
                {/* Mock UI screen inside */}
                <div className="absolute top-1 left-1 right-1 h-3 bg-white/20 rounded-sm"></div>
                <div className="absolute top-5 left-1 w-6 h-6 bg-yellow-400 rounded-sm"></div>
                <div className="absolute top-5 left-8 right-1 h-2 bg-white/20 rounded-sm"></div>
                <div className="absolute top-8 left-8 right-1 h-2 bg-white/20 rounded-sm"></div>
             </div>
           </div>
           <div>
             <h4 className="text-brand-purple font-bold text-lg mb-2">Engaging User Rewards</h4>
             <p className="text-xs text-gray-500 leading-relaxed">Motivate students globally, not just locally. Our platform provides regular opportunities to recognize achievement with built-in rewards, certificates, and virtual trophies to celebrate effort.</p>
           </div>
         </div>
      </section>

      {/* Why Us Checklist */}
      <section className="max-w-6xl mx-auto mt-32 px-4 grid md:grid-cols-2 gap-16 items-center relative">
        <div className="absolute -left-10 top-20 w-4 h-4 rounded-full bg-blue-400"></div>
        <div className="absolute bottom-10 left-1/2 w-3 h-3 rounded-full bg-brand-green"></div>

        <div className="bg-[#cceae0] rounded-t-full rounded-bl-3xl rounded-br-[100px] h-[500px] relative flex justify-center items-end px-12 pt-16 overflow-hidden">
          <Image src="/images/girl_tablet_1778063923976.png" alt="Girl using tablet" fill className="object-cover object-top hover:scale-105 transition-transform duration-700" />
        </div>
        
        <div>
          <h2 className="text-3xl font-extrabold text-brand-purple mb-8">Why Us?</h2>
          <ul className="space-y-6 text-sm text-gray-600 font-medium">
            <li className="flex items-center gap-4">
              <div className="w-6 h-6 rounded-full bg-purple-100 text-brand-purple flex items-center justify-center">✓</div>
              Up-to-date and accurate question banks
            </li>
            <li className="flex items-center gap-4">
              <div className="w-6 h-6 rounded-full bg-purple-100 text-brand-purple flex items-center justify-center">✓</div>
              Over 30,000 national curriculum aligned questions
            </li>
            <li className="flex items-center gap-4">
              <div className="w-6 h-6 rounded-full bg-purple-100 text-brand-purple flex items-center justify-center">✓</div>
              Instantly identify areas of weakness
            </li>
            <li className="flex items-center gap-4">
              <div className="w-6 h-6 rounded-full bg-purple-100 text-brand-purple flex items-center justify-center">✓</div>
              Set formative assessments based on accurate analysis
            </li>
            <li className="flex items-center gap-4">
              <div className="w-6 h-6 rounded-full bg-purple-100 text-brand-purple flex items-center justify-center">✓</div>
              Create interactive intervention tasks for the whole class
            </li>
            <li className="flex items-center gap-4">
              <div className="w-6 h-6 rounded-full bg-purple-100 text-brand-purple flex items-center justify-center">✓</div>
              Instant assessment analysis across core subjects
            </li>
            <li className="flex items-center gap-4">
              <div className="w-6 h-6 rounded-full bg-purple-100 text-brand-purple flex items-center justify-center">✓</div>
              Time-saving homework allocation and management
            </li>
            <li className="flex items-center gap-4">
              <div className="w-6 h-6 rounded-full bg-purple-100 text-brand-purple flex items-center justify-center">✓</div>
              Secure log in for pupils, parents and teachers
            </li>
          </ul>
        </div>
      </section>

      {/* Bottom CTA & Footer */}
      <footer className="max-w-6xl mx-auto mt-32 px-4 pb-12 relative">
         <div className="absolute top-10 -left-6 w-2 h-2 rounded-full bg-brand-pink"></div>
         <div className="absolute top-20 -right-4 w-3 h-3 rounded-full bg-yellow-400"></div>

         <div className="flex flex-col md:flex-row gap-8 mb-16">
            {/* Pink CTA */}
            <div className="bg-brand-pink text-white p-12 rounded-3xl flex-1 relative overflow-hidden group">
               <div className="absolute -right-10 -top-10 w-32 h-32 bg-white/10 rounded-full group-hover:scale-150 transition-transform duration-500"></div>
               <h3 className="text-3xl font-bold mb-4 relative z-10">Boost KS2 Results</h3>
               <p className="text-pink-100 text-sm mb-8 relative z-10 max-w-sm">Close the gap with our affordable all-in-one learning platform. Book a free demo today.</p>
               <button className="bg-yellow-400 text-brand-purple px-8 py-3 rounded-full font-bold relative z-10 hover:bg-yellow-300 transition-colors">Book a Demo</button>
            </div>
            {/* Purple CTA */}
            <div className="bg-brand-purple text-white p-12 rounded-3xl flex-1 relative overflow-hidden flex flex-col justify-center group">
               <div className="absolute -right-10 -top-10 w-32 h-32 bg-white/5 rounded-full group-hover:scale-150 transition-transform duration-500"></div>
               <div className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-2xl z-10">📱</div>
               <div className="pl-16 relative z-10">
                 <h3 className="text-2xl font-bold mb-4">Join the Community</h3>
                 <p className="text-purple-200 text-sm mb-6 max-w-sm">Find answers to your questions, helpful tips and more.</p>
                 <div className="flex gap-2">
                   <input type="email" placeholder="Your Email Address" className="bg-white/10 text-white placeholder-white/50 px-4 py-2.5 rounded-full text-sm outline-none w-full border border-white/10 focus:border-white/30 transition-colors" />
                   <button className="bg-yellow-400 text-brand-purple px-6 py-2.5 rounded-full font-bold text-sm hover:bg-yellow-300 transition-colors">Subscribe</button>
                 </div>
               </div>
            </div>
         </div>

         {/* Bottom Bar */}
         <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-gray-100 text-sm text-gray-500">
           <div className="flex items-center gap-2 mb-4 md:mb-0">
             <div className="relative w-8 h-7 flex-shrink-0 mr-1">
               <div className="absolute bottom-0.5 left-0 w-4 h-5 bg-[#3b82f6] text-white text-[8px] font-bold flex items-center justify-center rounded-[3px] transform -rotate-6 border border-white">A</div>
               <div className="absolute top-0 left-2 w-4 h-5 bg-[#fbbf24] text-white text-[8px] font-bold flex items-center justify-center rounded-[3px] transform rotate-6 z-10 border border-white">B</div>
               <div className="absolute bottom-0 right-0 w-4 h-5 bg-[#8b5cf6] text-white text-[8px] font-bold flex items-center justify-center rounded-[3px] z-20 border border-white">C</div>
             </div>
             <span className="font-bold text-xl tracking-tight"><span className="text-[#ed487e]">Learning</span><span className="text-[#0f172a]">Loom</span></span>
           </div>
           <div className="flex gap-6">
             <Link href="#" className="hover:text-brand-pink transition-colors">Privacy Policy</Link>
             <Link href="#" className="hover:text-brand-pink transition-colors">Terms of Service</Link>
             <Link href="#" className="hover:text-brand-pink transition-colors">Contact Us</Link>
           </div>
           <div className="mt-4 md:mt-0">
             © 2026 LearningLoom. All rights reserved.
           </div>
         </div>
      </footer>
    </main>
  );
}
