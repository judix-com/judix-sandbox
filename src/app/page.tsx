
export default function Home() {
  return (
    <main className="min-h-screen bg-white text-black">
    
      <nav className="w-full border-b bg-white sticky top-0 z-10">
        <div className="max-w-7xl mx-auto flex items-center justify-between py-4 px-6">
          <img src="/assets/judix-logo.svg" alt="Judix Logo" className="h-10 w-auto" />
          <div className="hidden md:flex gap-8 text-sm font-medium items-center">
            <a href="#" className="hover:text-primary">Product</a>
            <a href="#" className="hover:text-primary">Pricing</a>
            <a href="#" className="hover:text-primary">Customers</a>
            <a href="#" className="hover:text-primary">About</a>
            <img src="/assets/request-callback-btn.png" alt="Request a Callback" className="h-10 w-auto ml-2 cursor-pointer" />
          </div>
        </div>
      </nav>
     
      <section className="text-center py-12">
        <p> Pricing</p>
  <h1 className="text-3xl font-bold mb-4" style={{ color: 'MediumSeaGreen' }}>Smarter Legal Research</h1>
        <h2 className="text-4xl font-semibold mb-2">at the price of your daily coffee</h2>
        <p className="mb-6 text-neutral-600">Start with 14 days free trial, upgrade when you need more.</p>
     
        <div className="inline-flex gap-2 mb-8">
          <button className="px-4 py-2 rounded bg-primary text-white">Monthly</button>
          <button className="px-4 py-2 rounded bg-neutral-200 text-neutral-700">Yearly 20% off</button>
        </div>
      </section>

    
      <section className="flex flex-col items-center mb-10">
        <div className="flex gap-2 mb-8">
          <img src="/assets/type of price.png" alt="Monthly" className="h-8 w-auto" />
        </div>
       
        <div className="flex flex-col md:flex-row justify-center gap-8 w-full">
         
          <div className="bg-white border border-neutral-200 rounded-2xl shadow-sm p-8 w-full max-w-sm flex flex-col items-center">
            <h3 className="text-base font-semibold mb-2 tracking-wide text-neutral-700">LITE</h3>
            <div className="text-3xl font-bold mb-1">₹149 <span className="text-base font-normal text-neutral-500">/mo</span></div>
            <p className="mb-6 text-neutral-600">Great for getting started</p>
            <button className="w-full bg-white border border-neutral-200 text-neutral-700 py-2 rounded-lg font-medium shadow mb-6">Get started with Lite</button>
            <div className="w-full border-t border-neutral-200 pt-6">
              <ul className="text-sm text-left space-y-3">
                <li className="flex items-center gap-2 text-neutral-700"><span className="text-green-600">✓</span> 500 case summaries</li>
                <li className="flex items-center gap-2 text-neutral-700"><span className="text-green-600">✓</span> 30 Advanced searches per month</li>
                <li className="flex items-center gap-2 text-neutral-700"><span className="text-green-600">✓</span> 100 MB storage for saved research</li>
                <li className="flex items-center gap-2 text-neutral-700"><span className="text-green-600">✓</span> 1 project ( Research Folder )</li>
                <li className="flex items-center gap-2 text-neutral-700"><span className="text-green-600">✓</span> 7-day research history</li>
                <li className="flex items-center gap-2 text-neutral-400"><span className="text-red-400">✗</span> <span className="line-through">Import shared research</span></li>
                <li className="flex items-center gap-2 text-neutral-400"><span className="text-red-400">✗</span> <span className="line-through">Team collaboration</span></li>
              </ul>
            </div>
          </div>
         
          <div className="bg-white border-2 border-primary rounded-2xl shadow-md p-8 w-full max-w-sm flex flex-col items-center">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="text-base font-semibold tracking-wide text-neutral-700">BASIC</h3>
               <img src="/assets/Frame 158.png " alt="Request a Callback" className="h-10 w-auto ml-2 cursor-pointer" />
              <span className="flex items-center gap-1 px-2 py-1 bg-primary text-white text-xs rounded-full font-semibold"><svg width="16" height="16" fill="currentColor" className="inline-block mr-1" viewBox="0 0 16 16"><circle cx="8" cy="8" r="8"/></svg>Popular</span>
            </div>
            <div className="text-3xl font-bold mb-1">₹1249 <span className="text-base font-normal text-neutral-500">/mo</span></div>
            <p className="mb-6 text-neutral-600">Great for solo-practitioners</p>
            <button className="w-full bg-primary py-2 rounded-lg font-medium shadow mb-6" style={{ backgroundColor: '#4a4acb' }}>Level Up with Starter</button>
            <div className="w-full border-t border-neutral-200 pt-6">
              <ul className="text-sm text-left space-y-3">
                <li className="flex items-center gap-2 text-neutral-700"><span className="text-green-600">✓</span> Unlimited case summaries</li>
                <li className="flex items-center gap-2 text-neutral-700"><span className="text-green-600">✓</span> 300 Advanced searches per month</li>
                <li className="flex items-center gap-2 text-neutral-700"><span className="text-green-600">✓</span> 5 GB storage for saved research</li>
                <li className="flex items-center gap-2 text-neutral-700"><span className="text-green-600">✓</span> 10 projects ( Research Folders )</li>
                <li className="flex items-center gap-2 text-neutral-700"><span className="text-green-600">✓</span> 30-day research history</li>
                <li className="flex items-center gap-2 text-neutral-700"><span className="text-green-600">✓</span> Import shared research</li>
                <li className="flex items-center gap-2 text-neutral-400"><span className="text-red-400">✗</span> <span className="line-through">Team collaboration</span></li>
              </ul>
            </div>
          </div>
          
          <div className="bg-white border border-neutral-200 rounded-2xl shadow-sm p-8 w-full max-w-sm flex flex-col items-center">
            <h3 className="text-base font-semibold mb-2 tracking-wide text-neutral-700">PRO</h3>
            <div className="text-3xl font-bold mb-1">₹3499 <span className="text-base font-normal text-neutral-500">/mo</span></div>
            <p className="mb-6 text-neutral-600">Most suited for teams and law firms</p>
            <button className="w-full bg-white border border-neutral-200 text-neutral-700 py-2 rounded-lg font-medium shadow mb-6">Go Unlimited with Pro</button>
            <div className="w-full border-t border-neutral-200 pt-6">
              <ul className="text-sm text-left space-y-3">
                <li className="flex items-center gap-2 text-neutral-700"><span className="text-green-600">✓</span> Unlimited case summaries</li>
                <li className="flex items-center gap-2 text-neutral-700"><span className="text-green-600">✓</span> Unlimited Advanced searches per month</li>
                <li className="flex items-center gap-2 text-neutral-700"><span className="text-green-600">✓</span> 30 GB storage for saved research</li>
                <li className="flex items-center gap-2 text-neutral-700"><span className="text-green-600">✓</span> 50 projects ( Research Folders )</li>
                <li className="flex items-center gap-2 text-neutral-700"><span className="text-green-600">✓</span> 180-day research history</li>
                <li className="flex items-center gap-2 text-neutral-700"><span className="text-green-600">✓</span> Import shared research</li>
                <li className="flex items-center gap-2 text-neutral-700"><span className="text-green-600">✓</span> Team collaboration</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="flex flex-col md:flex-row justify-center gap-8 mb-12">
   
        <div className="border rounded-2xl p-6 w-full max-w-md bg-white flex flex-col gap-2 shadow-sm" style={{ minWidth: 350 }}>
          <span className="text-xs font-semibold text-neutral-500 mb-1">ADD ON</span>
          <div className="flex items-center gap-2 mb-2">
            <h4 className="font-semibold text-lg">Ask your research queries directly on</h4>
            <img src="/assets/Digital_Inline_Green 1.png" alt="WhatsApp" className="h-10 w-auto" style={{ minWidth: 172, minHeight: 40 }} />
          </div>
          <p className="mb-2 text-neutral-600 text-sm">Instant legal research on the go. Perfect for when you’re away from your desk, in transit, or need quick clarity. Uses your existing usage quota.</p>
          <ul className="text-sm mb-2 ml-2 list-disc">
            <li>Verified answers with citations</li>
            <li>Works with all plans</li>
            <li>Secure & seamless</li>
          </ul>
          <div className="flex items-center gap-2 mb-2 mt-2">
            <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-semibold">Save 50%</span>
            <span className="text-2xl font-bold">₹49</span>
            <span className="line-through text-neutral-400 text-lg">₹99</span>
            <button className="bg-primary px-4 py-2 rounded font-semibold ml-2" style={{ backgroundColor: 'MediumSeaGreen' }}>Add to Plan</button>
          </div>
        </div>
     
        <div className="bg-blue-50 border rounded-lg p-6 w-75 max-w-md">
          <p className="mb-4 text-neutral-600">Enterprise Teams</p>
          <h4 className="font-semibold mb-2">Want custom pricing?</h4>
          <p className="mb-4 text-neutral-600">Structure your plan according to your workload</p>
          <button className="bg-blue-600 text-white px-4 py-2 rounded">Schedule a meeting</button>
        </div>
      </section>

   
      <section className="flex flex-col items-center mb-16">
        <span className="text-center text-sm text-neutral-600 mb-4">TRUSTED BY OVER 1000 LAWYERS</span>
        <div className="bg-white rounded-2xl shadow-lg border border-neutral-100 p-10 w-full max-w-2xl flex flex-col gap-4" style={{ minWidth: 400 }}>
          <h4 className="text-3xl font-semibold mb-2 text-[#2AB09B]">Your Potential Savings</h4>
          <p className="mb-6 text-neutral-600 text-base">Enter your hourly rate and research time to calculate your potential savings.</p>
          <div className="flex gap-12 mb-4">
            <div className="flex flex-col items-start w-1/2">
              <span className="text-sm text-neutral-600 mb-1">Your hourly value</span>
              <span className="text-[#2AB09B] text-lg font-medium">₹ 3000</span>
              <div className="w-full border-b border-[#2AB09B] mt-2"></div>
            </div>
            <div className="flex flex-col items-start w-1/2">
              <span className="text-sm text-neutral-600 mb-1">Number of hours saved per week</span>
              <span className="text-neutral-700 text-lg font-medium">5</span>
              <div className="w-full border-b border-[#2AB09B] mt-2"></div>
            </div>
          </div>
          <div className="bg-[#4CB6A8] rounded-xl p-6 flex flex-col gap-2">
            <div className="flex justify-between text-white text-base font-semibold mb-2">
              <span>Billable hours value per month</span>
              <span>₹ 60,000</span>
            </div>
            <div className="flex justify-between text-white text-base font-semibold mb-2">
              <span>Money spent on Judix per month</span>
              <span>₹ 3,499</span>
            </div>
            <div className="bg-white rounded-lg px-4 py-3 flex justify-between items-center mt-2">
              <span className="text-[#4CB6A8] font-semibold text-base">Net Potential Savings / month</span>
              <span className="text-[#2AB09B] font-bold text-lg">₹ 56,500</span>
            </div>
          </div>
          <p className="text-sm text-neutral-600 mt-4">On an average, every lawyer saves approx 5 hours of billable hours on legal research while using Judix</p>
        </div>
      </section>
      
      <div className="flex flex-col items-center mb-10">
        <span className="text-sm text-neutral-700 mb-2">Have any questions? Want to discuss?</span>
        <button className="bg-[#23608A] text-white px-4 py-2 rounded shadow flex items-center gap-2 text-sm font-medium">
          Request a Callback
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 20 20"><path fill="white" d="M15.833 13.333c-.625 0-1.233-.1-1.8-.292a.833.833 0 0 0-.833.192l-1.05 1.05a12.684 12.684 0 0 1-5.025-5.025l1.05-1.05a.833.833 0 0 0 .192-.833A6.65 6.65 0 0 1 6.667 4.167a.833.833 0 0 0-.833-.834H4.167A.833.833 0 0 0 3.333 4.167c0 7.363 5.97 13.333 13.334 13.333a.833.833 0 0 0 .833-.833v-1.667a.833.833 0 0 0-.834-.834Z"/></svg>
        </button>
      </div>
      <section className="max-w-3xl mx-auto mb-20">
        <span className="text-xs text-neutral-400 mb-2 block">FAQs</span>
        <h2 className="text-[2rem] font-medium mb-8 tracking-tight text-neutral-900">Frequently Asked Questions</h2>
        <div className="border-t border-neutral-200">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="border-b border-neutral-200">
              <details className={`group ${i === 0 ? 'open' : ''}`} open={i === 0}>
                <summary className="flex items-center justify-between px-6 py-4 cursor-pointer text-[1rem] font-medium text-neutral-800 group-open:font-semibold group-open:bg-neutral-50 transition-all">
                  <span>What is Judix, and how does it benefit law firms?</span>
                  <span className="ml-2 text-xl text-neutral-400 group-open:rotate-45 transition-transform">{i === 0 ? '−' : '+'}</span>
                </summary>
                {i === 0 && (
                  <div className="px-6 pb-4 pt-0 text-[0.95rem] text-neutral-600 leading-relaxed">
                    Judix simplifies Case Research and Management with the use of advanced AI tools, empowering Legal Professionals to work smarter, not harder.
                  </div>
                )}
              </details>
            </div>
          ))}
        </div>
      </section>

      <footer className="bg-[#143047] text-white py-10 px-4 mt-16">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {/* Logo and tagline */}
          <div className="flex flex-col gap-2">
            <img src="/assets/judix-logo.svg" alt="Judix Logo" className="h-8 w-auto mb-2" />
            <span className="text-lg font-medium">Judix</span>
            <span className="text-xs text-[#7CA1C2]">Simplifying Legal Complexity with AI</span>
          </div>
          {/* Product links */}
          <div className="flex flex-col gap-2">
            <span className="text-sm font-semibold mb-2">Product</span>
            <a href="#" className="text-xs text-white hover:underline">Legal Research</a>
            <a href="#" className="text-xs text-white hover:underline">AI Workspace</a>
            <a href="#" className="text-xs text-white hover:underline">Document Intelligence</a>
            <a href="#" className="text-xs text-white hover:underline">Case Management</a>
          </div>
          {/* Contact and social */}
          <div className="flex flex-col gap-4">
            <button className="bg-[#23608A] text-white px-4 py-2 rounded shadow flex items-center gap-2 text-xs font-medium self-start">
              Request a callback
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 20 20"><path fill="white" d="M15.833 13.333c-.625 0-1.233-.1-1.8-.292a.833.833 0 0 0-.833.192l-1.05 1.05a12.684 12.684 0 0 1-5.025-5.025l1.05-1.05a.833.833 0 0 0 .192-.833A6.65 6.65 0 0 1 6.667 4.167a.833.833 0 0 0-.833-.834H4.167A.833.833 0 0 0 3.333 4.167c0 7.363 5.97 13.333 13.334 13.333a.833.833 0 0 0 .833-.833v-1.667a.833.833 0 0 0-.834-.834Z"/></svg>
            </button>
            <span className="text-xs font-semibold mb-1">Follow Us</span>
            <div className="flex gap-3 mb-2">
              <a href="#" className="text-white" aria-label="Twitter"><svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557a9.93 9.93 0 0 1-2.828.775 4.932 4.932 0 0 0 2.165-2.724c-.951.564-2.005.974-3.127 1.195A4.916 4.916 0 0 0 16.616 3c-2.717 0-4.92 2.206-4.92 4.917 0 .386.044.762.127 1.124C7.728 8.816 4.1 6.884 1.671 3.149c-.423.722-.666 1.561-.666 2.475 0 1.708.87 3.216 2.188 4.099a4.904 4.904 0 0 1-2.229-.616c-.054 2.281 1.581 4.415 3.949 4.89a4.936 4.936 0 0 1-2.224.084c.627 1.956 2.444 3.377 4.6 3.417A9.867 9.867 0 0 1 0 19.54a13.94 13.94 0 0 0 7.548 2.212c9.058 0 14.009-7.513 14.009-14.009 0-.213-.005-.425-.014-.636A10.025 10.025 0 0 0 24 4.557z"/></svg></a>
              <a href="#" className="text-white" aria-label="Instagram"><svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.334 3.608 1.308.974.974 1.246 2.242 1.308 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.334 2.633-1.308 3.608-.974.974-2.242 1.246-3.608 1.308-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.334-3.608-1.308-.974-.974-1.246-2.242-1.308-3.608C2.175 15.647 2.163 15.267 2.163 12s.012-3.584.07-4.85c.062-1.366.334-2.633 1.308-3.608.974-.974 2.242-1.246 3.608-1.308C8.416 2.175 8.796 2.163 12 2.163zm0-2.163C8.741 0 8.332.013 7.052.072 5.771.131 4.659.425 3.678 1.406c-.981.981-1.275 2.093-1.334 3.374C2.013 8.332 2 8.741 2 12c0 3.259.013 3.668.072 4.948.059 1.281.353 2.393 1.334 3.374.981.981 2.093 1.275 3.374 1.334C8.332 23.987 8.741 24 12 24s3.668-.013 4.948-.072c1.281-.059 2.393-.353 3.374-1.334.981-.981 1.275-2.093 1.334-3.374.059-1.28.072-1.689.072-4.948 0-3.259-.013-3.668-.072-4.948-.059-1.281-.353-2.393-1.334-3.374-.981-.981-2.093-1.275-3.374-1.334C15.668.013 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zm0 10.162a3.999 3.999 0 1 1 0-7.998 3.999 3.999 0 0 1 0 7.998zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg></a>
              <a href="#" className="text-white" aria-label="LinkedIn"><svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-11 19h-3v-10h3v10zm-1.5-11.268c-.966 0-1.75-.784-1.75-1.75s.784-1.75 1.75-1.75 1.75.784 1.75 1.75-.784 1.75-1.75 1.75zm13.5 11.268h-3v-5.604c0-1.337-.026-3.063-1.868-3.063-1.868 0-2.154 1.459-2.154 2.967v5.7h-3v-10h2.881v1.367h.041c.401-.761 1.381-1.563 2.845-1.563 3.045 0 3.607 2.006 3.607 4.617v5.579z"/></svg></a>
            </div>
            <div className="flex gap-2 items-center">
              <input type="email" placeholder="Email Address" className="px-2 py-1 rounded text-black text-xs" />
              <button className="bg-[#2AB09B] text-white px-3 py-1 rounded text-xs font-semibold">Join us today !!</button>
            </div>
          </div>
        </div>
        <div className="text-xs text-[#7CA1C2] text-left mt-8">Judix Labs © 2025. All rights reserved.</div>
      </footer>
    </main>
  );
}
