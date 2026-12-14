// All the text on the site lives here. Edit this file only.
export const profile = {
  name: 'Muneeswari P',
  brand: 'MP',   // header and particle text
  role: 'Software Developer',
  rotating: ['React interfaces', 'Laravel back ends', 'dashboards and portals'],
  intro: 'I build web applications with React and Laravel, including a visitor management system and an SMS portal that are in live use.',
  availability: 'Based in Thoothukudi, India. Open to relocating to Dubai and the Gulf.',
  email: 'muneeswari27042005@gmail.com',
  linkedin: 'https://www.linkedin.com/in/muneeswari-p-14896532b/',
  github: '',   // paste your GitHub profile link
  phone: '',    // e.g. '+91 XXXXX XXXXX' (also adds a WhatsApp link)
  photo: '',    // put photo.jpg in /public, then write 'photo.jpg'
  cv: '',       // put cv.pdf in /public, then write 'cv.pdf'
}

export const projects = [
  {
    title: 'Visitor Management System',
    status: 'In live use',
    text: 'Registers visitors and allots rooms for a guest campus. Includes role-based access, GST billing, thermal printer receipts, a live dashboard and combined reports.',
    stack: ['Laravel', 'Blade', 'MySQL', 'JavaScript'],
    link: '',
  },
  {
    title: 'SMS Portal',
    status: 'In live use',
    text: 'A web portal for SMS messaging, running in production.', // add 2 lines: who uses it, what you built
    stack: [],
    link: '',
  },
  {
    title: 'Ministry organisation website',
    status: 'In development',
    text: 'A content website built section by section, with a homepage and a Vision and Mission page on the App Router.',
    stack: ['Next.js', 'TypeScript', 'MUI'],
    link: '',
  },
  {
    title: 'Master RK Flying Squad',
    status: '',
    text: 'Website for a karate, gymnastics and yoga academy in Salem, converted from HTML to React, with an admin panel.',
    stack: ['React', 'React Router', 'Context API'],
    link: '',
  },
  {
    title: 'Scripture Sparkle',
    status: '',
    text: 'A Bible quiz web app with separate admin and user dashboards.',
    stack: ['React', 'Tailwind CSS', 'Supabase'],
    link: '',
  },
]

export const skills = {
  Frontend: ['HTML', 'CSS', 'JavaScript'],
  Backend: ['Python', 'FastAPI'],
  Database: ['MySQL'],
  'Version control': ['Git', 'GitHub'],
  DevOps: ['Linux', 'Bash', 'Docker'],
  'CI/CD': ['GitHub Actions', 'Jenkins'],
  Cloud: ['AWS'],
  Infrastructure: ['Terraform'],
  Monitoring: ['Prometheus', 'Grafana'],
}

export const journey = [
  { title: 'Full Stack Developer', place: 'JR IT Wings, Thoothukudi', note: 'Current role. Retained full-time after my internship.' },
  { title: 'Developer Intern', place: 'JR IT Wings, Thoothukudi', note: 'Three-month internship.' },
  { title: 'B.E. Computer Science and Engineering', place: 'Dr. G.U. Pope College of Engineering, Sawyerpuram', note: '2022 to 2026' },
]

export const about = {
  text: [
    'I am a software developer from Thoothukudi with a B.E. in Computer Science and Engineering. I joined JR IT Wings as an intern and stayed on as a Software developer.',
    'I work across the front end and back end, mainly with React and Laravel. Two systems I worked on, a visitor management system and an SMS portal, are in live use.',
  ],
  highlights: [
    { big: 'Full stack', small: 'React on the front, Laravel behind' },
    { big: '2 live', small: 'Systems in real use' },
    { big: 'Gulf ready', small: 'Open to relocating to Dubai and the Gulf' },
  ],
}