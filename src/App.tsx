import { useState } from 'react'

const portfolioName = "Sy'rai"
const portfolioTitle = `The ${portfolioName} Portfolio`

// Add content here. Keys are zero-based: '1-0' is the first slot on the education page.
const introduction = `Hi, I'm Sy'rai Pierre!

I'm a Computer Science student at John Jay College of Criminal Justice and hold an Associate Degree in Computer Network Technology from Borough of Manhattan Community College (BMCC).

I'm passionate about technology, community, and creating meaningful solutions that make a difference in people's lives. I enjoy exploring the intersection of technology and creativity, learning new skills, and finding opportunities to grow both personally and professionally. I'm also passionate about giving back, connecting with others, and using what I learn to make a positive impact.

Outside of academics and technology, I enjoy playing tennis, spending time with friends, discovering new places, and exploring New York City, the place I've called home my entire life.

I'm always looking for new experiences, opportunities to learn, and ways to turn my ideas into something meaningful.`
  
const sectionCopy: Record<string, string> = {
  '1-0': `My college journey began at Borough of Manhattan Community College (BMCC), where I pursued an Associate Degree in Computer Network Technology. I graduated in December 2024, building a strong foundation in technology, networking, and problem-solving.`,

  '1-1': `After BMCC, I continued working toward my educational goals at John Jay College of Criminal Justice, where I am pursuing Computer Science. I'm excited to keep expanding my knowledge, challenging myself, and exploring new opportunities in technology.`,

  '1-2': `As a first-generation college student, my educational journey has been about more than earning a degree. I've learned to navigate college, overcome challenges, advocate for myself, and keep moving forward. Along the way, I also served as Vice President of the Computer Programming Club and helped coordinate Women in CS workshops at BMCC`,

  '2-0': `From June 2025 - June 2026, I had the privilege of working as a Technology Intern with the NYC Department of Health and Mental Hygiene, supporting the Office of School Health. I provided technical support to more than 100 school nurses, helping troubleshoot computers, printers, network connectivity, and software issues.`,

  '2-1': `My role gave me hands-on experience with computer imaging, Windows installations, hardware replacements, driver updates, cable management, and technical documentation. I also helped staff navigate electronic health records and Microsoft Office applications.`,

  '2-2': `Beyond my technology experience, I've developed valuable teamwork, communication, and customer service skills through roles at Amazon, Stop & Shop, and the YMCA. Each experience has helped me become more adaptable, responsible, and confident in professional environments.`,

  '2-3': `I also had the opportunity to teach young students engineering and technology fundamentals through Kodely. This experience allowed me to combine my interest in technology with creativity, education, and working with the next generation.`,
  
  '3-0': `WordLink is a daily word association puzzle game I designed and developed using React, TypeScript, and Vite. I took the project from an initial Figma design to a deployed web application.

   I am also developing Neighborly, a community-focused platform designed to help New Yorkers discover resources and services across all five boroughs. It will include an organized resource directory and an AI-powered chat assistant.`,

  '3-1': `At Borough of Manhattan Community College, I served as Vice President of the Computer Programming Club and helped coordinate Women in CS workshops.

   I have also had the opportunity to speak with high school students during career day events, sharing my educational journey and what theirs can potentially look like, technology experience, and career interests. These experiences have allowed me to encourage others, share knowledge, and grow as a leader.`,

  '3-2': `Giving back to my community is important to me. Through New York Cares, I have participated in volunteer opportunities, including a community coat drive.

  I am also interested in supporting young people through STEM education and technology-related initiatives. I look forward to continuing to volunteer, contribute my time, and participate in service opportunities that make a positive difference.`,
 
 '3-3': `In 2024, I participated in the CUNY Hackathon as part of a team developing CityFixer, a project designed to help communities report local issues.

  I contributed to a project that brought together Java, Swift, APIs, GPS, mapping technologies, and machine learning concepts. The experience allowed me to collaborate with others, apply technical skills, and explore how technology can address real-world community challenges.`,
  
  '3-4': `I am proud to be affiliated with organizations that support the growth, advancement, and representation of underrepresented individuals in technology.

   I am a member of ColorStack, Rewriting the Code, and the National Society of Black Engineers (NSBE). Through these communities, I look forward to connecting with other students and professionals, accessing opportunities for growth, and continuing to develop as a future technology professional.`,

  '4-0': `One of my proudest milestones is becoming a college graduate and earning my Associate Degree in Computer Network Technology from BMCC. As a first-generation college student, reaching this milestone represents years of hard work, determination, and growth.`,

  '4-1': `My journey has taught me resilience, patience, and the importance of believing in myself. I've experienced unexpected challenges and changes in direction, but I've continued to explore new opportunities, learn from every experience, and work toward the future I envision.`,

  '4-2': `Outside of school and technology, I enjoy playing tennis, spending time with friends, exploring New York City, and discovering new experiences. I also value opportunities to give back, connect with others, and continue growing beyond the classroom.`,

  '4-3': `Looking ahead, I hope to build a meaningful career in technology, continue developing my skills in computer science and artificial intelligence, and create solutions that positively impact communities. I also look forward to growing professionally, pursuing new opportunities, and making the most of every chapter ahead.`,
}
const images: Record<string, { src: string; alt: string; position?: string }> = {
  '0-0': {
    src: '/images/cover_photo.jpg',
    alt: 'Portfolio cover photo',
  },
  '0-1': {
    src: '/images/cover_photo(2).jpg',
    alt: 'Portfolio cover photo',
  },
  '0-2': {
    src: '/images/cover_photo(3).jpg',
    alt: 'Portfolio cover photo',
  },
  '1-0': {
  src: '/images/Education.jpg',
  alt: 'Graduation photo',
  },
  '1-1': {
  src: '/images/IMG_0467.jpg',
  alt: 'Campus photo',
  },
  '2-0': {
  src: '/images/Career.jpg',
  alt: 'Workplace photo',
},
'2-1': {
  src: '/images/Career(3).jpg',
  alt: 'Professional experience photo',
  position: 'center 1%',
},
'3-0': {
  src: '/images/IMG_4368.jpg',
  alt: 'Technology projects photo',
},
'3-1': {
  src: '/images/P&C.jpg',
  alt: 'Leadership and community photo',
},
'3-2': {
  src: '/images/P&C(2).jpg',
  alt: 'Community service photo',
},

'4-0': {
  src: '/images/PM(2).jpg',
  alt: 'Personal milestone photo',
},
'4-1': {
  src: '/images/personal milestone.jpg',
  alt: 'Personal memory photo',
},
'4-2': {
  src: '/images/IMG_9958.jpg',
  alt: 'Personal inspiration photo',
  position: 'center 10%'
},
}


// Fill in the email address and full profile URLs to activate the footer links.
const contact = {
  email: 'syraip4@gmail.com',
  linkedin: 'https://www.linkedin.com/in/syrai-pierre/',
  github: 'https://github.com/syrai4',
};

const pages = [
  { nav: 'Cover & Introduction', tag: 'THE OPENING NOTE', title: portfolioTitle, color: '#ffacd0', fields: [], photos: ['Me playing the best sport ever', 'I like to take pictures sometimes.', 'Bloomberg event.'] },
  { nav: 'Educational Journey', tag: 'THE LEARNING YEARS', title: 'My Educational Journey', color: '#d9c5ff', fields: ['Schools & degrees', 'Academic achievements', 'Education milestones'], photos: ['BMCC SGA group photo.', 'Me and friends at a hackathon.'] },
  { nav: 'Career & Experience', tag: 'THE WORK EDIT', title: 'Career & Professional Experience', color: '#ffbdcf', fields: ['Internships · dates & details', 'Jobs · dates & details', 'Professional experiences · dates & details', 'Skills'], photos: ['Me at soundcloud headquaters in Tribeca,NY.', 'My professional headshot, which is displayed on my linkedin.'] },
  { nav: 'Projects & Community', tag: 'THE IMPACT EDIT', title: 'Projects, Leadership & Community', color: '#d9c5ff', fields: ['Technology projects', 'Leadership roles', 'Volunteering', 'Community service'], photos: [] },
  { nav: 'Milestones & Goals', tag: 'THE NEXT CHAPTER', title: 'Personal Milestones & Future Goals', color: '#ffd1ae', fields: ['Personal accomplishments', 'Growth & lessons learned', 'Important memories', 'Future aspirations'], photos: ['Received my color stack swag!', 'Email I recived about getting in to the amazing color stack program.', 'Me at a security intergry event at micrsoft headquarters in time square.'] },
] 
const num = (n: number) => String(n + 1).padStart(2, '0')

function ImageMark() {
  return <svg aria-hidden="true" width="42" height="42" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="5" y="7" width="38" height="34" rx="5"/><circle cx="17" cy="18" r="3"/><path d="m6 34 10-9 7 6 9-12 10 10"/></svg>
}

export default function App() {
  const [page, setPage] = useState(0)
  const spread = pages[page]
  const photo = (label: string, i: number) => {
    const image = images[`${page}-${i}`]
    return <figure key={label} className={`relative block min-w-0 border border-[#d4c7ce] bg-white p-1 pb-2 sm:p-3 ${page === 2 && i === 1 ? 'mr-16' : ''}`}>
      <span className={`relative flex flex-col items-center justify-center gap-3 overflow-hidden bg-[#eee8ef] text-[#514357] ${page === 0 ? 'min-h-32 aspect-[4/3]' : page === 2 ? 'aspect-[4/3] max-h-48' : 'aspect-[1.75]'}`}>
        <ImageMark/>
        <img
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: image?.position || 'center' }}
          src={image?.src}
          alt={image?.alt}
          onError={e => { e.currentTarget.hidden = true }}
/>
      </span>
      <figcaption className="flex min-h-10 items-center px-1 text-sm font-medium first-letter:uppercase">{label.replace(/^Add (a |an )?/, '')}</figcaption>
    </figure>
  }
  return <div className="min-h-screen bg-[#191520] text-[#f9f1e7]">
    <header className="border-b border-[#39313f] px-5 md:px-9">
      <div className="mx-auto flex min-h-18 max-w-[1480px] items-center justify-between gap-4">
        <div className="flex items-center gap-3"><span aria-hidden="true" className="display grid size-10 place-items-center border border-[#bd9cad] text-xl text-[#efd4df]">{portfolioName[0]}</span><div><p className="text-lg font-bold leading-tight">{portfolioTitle}</p><p className="text-sm text-[#c9bdcf]">Personal portfolio</p></div></div>
      </div>
    </header>
    <div className="mx-auto grid max-w-[1480px] gap-6 px-5 py-7 lg:grid-cols-[226px_minmax(0,1fr)] lg:px-9 lg:py-9">
      <aside>
        <p className="mb-3 font-mono text-sm uppercase tracking-[.2em] text-[#d4c5df]">In this issue</p>
        <nav aria-label="Portfolio pages" className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-1">
          {pages.map((item, i) => <button type="button" key={item.nav} aria-current={page === i ? 'page' : undefined} onClick={() => setPage(i)} className={`flex min-h-14 cursor-pointer items-center gap-3 rounded-sm border px-3 py-2 text-left text-sm font-semibold ${page === i ? 'border-[#ddc0ce] bg-[#e8d3dd] text-[#26192c]' : 'border-[#45394e] bg-[#241e2c] hover:bg-[#382c43]'}`}><span className="font-mono text-xs">{num(i)}</span>{item.nav}</button>)}
        </nav>
      </aside>
      <main className="min-w-0">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-sm uppercase tracking-wider text-[#dbcedf]"><span>Spread {num(page)} / 05</span><span>{spread.nav}</span></div>
        <article key={page} className="relative isolate overflow-hidden rounded-sm border border-[#e7d9d7] bg-[#faf5ed] text-[#24182c]">
          <div className="flex items-center justify-between gap-3 border-b border-[#24182c]/25 px-5 py-4 font-mono text-xs font-bold uppercase tracking-[.16em] sm:px-8"><span>{portfolioName} / Personal archives</span><span>Vol. 01 &nbsp; • &nbsp; No. {num(page)}</span></div>
          {page === 0 ? <div className="grid gap-8 px-5 py-9 sm:px-8 xl:px-10 xl:py-11">
            <div className="min-w-0 max-w-2xl">
              <span className="inline-block border-l-2 border-[#976a82] pl-3 font-mono text-sm uppercase tracking-widest">Introduction</span>
              <h1 className="display mt-5 text-[clamp(3.5rem,7.2vw,7.5rem)] leading-[.9] tracking-[-.065em]">The {portfolioName}<br/><span className="text-[#58435f]">Portfolio</span></h1>
              <p className="mt-5 max-w-md text-lg font-medium leading-snug">A Collection of Accomplishments, Experiences &amp; Growth</p>
              <section className="mt-6 text-sm"><h2 className="mb-2 font-bold">A little about me</h2><p className="writing min-h-24 whitespace-pre-wrap rounded-md border border-[#9d829e] px-3 py-2">{introduction}</p></section>
            </div>
            <div className="grid grid-cols-3 gap-2 sm:gap-4">{spread.photos.map(photo)}</div>
          </div> : <div className="px-5 py-8 sm:px-8 xl:px-10">
            <span style={{ borderColor: spread.color }} className="inline-block border-l-4 pl-3 font-mono text-sm tracking-widest">{spread.tag}</span>
            <h1 className="display mt-4 max-w-4xl text-[clamp(2.6rem,6vw,6rem)] leading-[.94] tracking-[-.065em]">{spread.title}</h1>
            <div className={`mt-7 grid gap-7 ${page === 4 ? '' : 'xl:grid-cols-[1.2fr_.8fr]'}`}>
              <div className={`grid gap-3 ${page === 2 ? 'border-l-2 border-[#a775be] pl-4' : 'sm:grid-cols-2 xl:grid-cols-1'} ${page === 4 ? 'xl:grid-cols-2' : ''}`}>
                {spread.fields.map((field, i) => <section key={field} className="relative rounded-lg border border-[#b89cb2] bg-[#fffaf4] p-3 text-sm">{page === 2 && <span aria-hidden="true" className="absolute -left-[23px] top-4 size-3 rounded-full border border-[#613695] bg-[#e6d7fc]"/>}<h2 className="font-bold"><span className="mr-2 font-mono text-xs text-[#744989]">{num(i)}</span>{field}</h2><p className="writing mt-2 min-h-20 whitespace-pre-wrap rounded border border-[#b89cb2] px-2 py-1">{sectionCopy[`${page}-${i}`]}</p></section>)}
              </div>
              <div aria-label={page === 4 ? 'Closing photo collage' : 'Photo collection'} className={`grid content-start gap-5 px-2 pt-2 ${page === 4 ? 'sm:grid-cols-3' : 'sm:grid-cols-2 xl:grid-cols-1'} ${page === 3 ? 'xl:grid-cols-2' : ''}`}>{spread.photos.map(photo)}</div>
            </div>
          </div>}
          <footer className="border-t border-[#24182c]/25 px-5 py-1 sm:px-8">
            <ul aria-label="Contact" className="flex flex-wrap items-center gap-x-5 text-sm font-semibold text-[#58435f]">
              {Object.entries(contact).map(([label, value]) => {
                const href = label === 'email'
                ? `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(value)}`
                : value
                return <li key={label}>
                  <a className="inline-flex min-h-11 items-center underline underline-offset-4" href={href}>
                    {label === 'email' ? value : label === 'linkedin' ? 'LinkedIn' : 'GitHub'}
                  </a>
                </li>
              })}
            </ul>
          </footer>
        </article>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <button disabled={page === 0} onClick={() => setPage(page - 1)} className="min-h-11 rounded-lg border border-[#62546b] px-3 text-sm font-semibold enabled:cursor-pointer enabled:hover:bg-[#382c43] disabled:text-[#b1a4b9]">← Previous</button>
          <span className="font-mono text-xs text-[#d4c5df]">{page + 1} / {pages.length}</span>
          {page !== 4 && (
          <button onClick={() => setPage(page + 1)} className="min-h-11 rounded-lg bg-[#dec8ff] px-3 text-sm font-semibold text-[#24182c] enabled:cursor-pointer enabled:hover:bg-[#ffacd0]">Next page →</button>
      )}
        </div>
      </main>
    </div>
  </div>
}
