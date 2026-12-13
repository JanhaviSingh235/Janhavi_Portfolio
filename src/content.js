// Everything on the site comes from this file. Edit here; the layout follows.
// In titles, the second item is set in the italic serif.

export const me = {
  name: 'Janhavi Singh',
  status: 'Open to data analyst internships and full-time roles',
  headline: ['I turn messy records into', 'clear answers.'],
  intro: 'I’m a data analyst and MCA candidate in Bengaluru. I clean, query and visualise data with SQL, Python, Power BI and Excel.',
  location: 'Bengaluru, India',
  email: 'janhaviisinghh1100@gmail.com',
  phone: '+91 83494 10210',
  linkedin: 'https://linkedin.com/in/janhavi-in03',
  github: 'https://github.com/JanhaviSingh235',
  portrait: 'PROFILE PHOTO.jpeg', // file in /public
  resume: 'Janhavi_Resume.pdf', // file in /public
}

export const nav = ['About', 'Work', 'Projects', 'Skills', 'Journey', 'Contact']

export const highlights = {
  statement: ['Good analysis starts long before the chart,', 'with data you can trust.'],
  stats: [
    ['3+', 'years of data reporting'],
    ['5,000+', 'business records structured'],
    ['50+', 'community events tracked'],
  ],
}

export const about = {
  title: ['From inventory sheets to', 'a master’s in computing.'],
  text: [
    'I started in 2022 in Satna, Madhya Pradesh, keeping a trading company’s inventory and operations data in order while I studied for my BCA. My work there fed reports used by three internal teams.',
    'Later I led a remote team at an NGO, analysing attendance and engagement so that one campaign could inform the next. Now I’m in Bengaluru for my MCA, working with Python, SQL and Power BI.',
    'I speak English and Hindi, and I’m open to relocating anywhere in India.',
  ],
  route: [
    ['2022', 'Satna', 'First data role, during my BCA'],
    ['2024', 'Remote', 'Leading a team at an NGO'],
    ['2025', 'Bengaluru', 'MCA at Kristu Jayanti'],
    ['2027', 'Next', 'Graduating into a data role'],
  ],
  facts: [
    ['Studying', 'MCA, class of 2027'],
    ['Based in', 'Bengaluru'],
    ['Focus', 'Reporting, dashboards, EDA'],
    ['Available for', 'Internship or full-time'],
  ],
}

export const work = [
  {
    role: 'Data Analyst Intern and Team Lead',
    org: 'Udaghosh Social Welfare Society',
    when: 'May 2024 – Oct 2025',
    where: 'Remote, part-time',
    lead: 'Helped an NGO learn from its events.',
    points: [
      'Led event coordination and kept participation, task and outreach records for 50+ remote activities.',
      'Analysed attendance and engagement after each event to guide what the team planned next.',
      'Built Excel dashboards to follow beneficiary data and programme outcomes.',
    ],
    tags: ['Excel', 'Dashboards', 'Team leadership'],
  },
  {
    role: 'Data Analyst',
    org: 'Shankar Trading Company',
    when: 'May 2022 – Jun 2025',
    where: 'Satna, part-time, then full-time from Feb 2024',
    lead: 'Kept daily operations supplied with clean numbers.',
    points: [
      'Structured 5,000+ operational and inventory records in Excel and Google Sheets.',
      'Delivered regular summaries and status reports across three internal teams.',
      'Automated reporting workflows with Excel formulas and pivot tables.',
    ],
    tags: ['Excel', 'Pivot tables', 'Google Sheets'],
  },
]

export const projects = [
  {
    id: 'viz',
    name: 'Sales Data Visualization',
    kind: 'CodeAlpha internship',
    problem: 'A sales table rarely answers a question on its own. Using a generated business dataset of 12 months and four product categories, I grouped the numbers in Pandas and charted them in Seaborn.',
    takeaway: 'A line shows when sales move, and bars show which category is driving them.',
    tags: ['Python', 'Pandas', 'Matplotlib', 'Seaborn'],
    link: 'https://github.com/JanhaviSingh235/CodeAlpha_Data_Visualization',
  },
  {
    id: 'scrape',
    name: 'Book Price Scraper',
    kind: 'CodeAlpha internship',
    problem: 'Useful data is often stuck on web pages. This Python script reads an online book catalogue, picks out each title, price and stock status, and saves them as a CSV ready for analysis.',
    takeaway: 'One short script turns a web page into a dataset you can sort and compare.',
    tags: ['Python', 'BeautifulSoup', 'Pandas', 'CSV'],
    link: 'https://github.com/JanhaviSingh235/CodeAlpha_Web_Scraping',
  },
  {
    id: 'booking',
    name: 'Campus Classroom Booking System',
    kind: 'Personal project',
    problem: 'Booking a room across a campus of 6 blocks and a central library is easy to get wrong by hand. In this full-stack app, teachers request a room for a subject, course and batch, admins approve or reject each request, and students see the published timetable.',
    takeaway: 'Giving each role only the actions it needs keeps the timetable correct.',
    tags: ['React', 'Node.js', 'Express', 'Prisma', 'SQLite', 'JWT'],
    link: 'https://github.com/JanhaviSingh235/Campus-Classroom-Booking-System',
  },
]

// [label, group, where it was learned or used]
export const skills = [
  ['Python', 'Code', 'My main language for cleaning, scraping and plotting data. Used in both CodeAlpha projects.'],
  ['SQL', 'Code', 'Joins, aggregations and filtering to get from a table to an answer.'],
  ['Pandas', 'Code', 'Grouping sales data for charts, and saving scraped records to CSV.'],
  ['Matplotlib', 'Code', 'Building and exporting the charts in my sales visualization project.'],
  ['Seaborn', 'Code', 'The sales trend and category charts in my visualization project.'],
  ['Beautiful Soup', 'Code', 'Pulls book titles and prices out of web pages in my scraper.'],
  ['Power BI', 'BI', 'Interactive dashboards, backed by the Power Platform Fundamentals certification.'],
  ['Excel', 'BI', 'Pivot tables, XLOOKUP and charts. Used in both of my roles.'],
  ['Google Sheets', 'BI', 'Operational and inventory records at Shankar Trading Company.'],
  ['Power Query', 'BI', 'Shaping and combining sources before they reach a Power BI report.'],
  ['DAX', 'BI', 'Calculated measures for Power BI dashboards.'],
  ['EDA', 'Analysis', 'Exploratory data analysis: understanding a dataset before drawing conclusions.'],
  ['Data cleaning', 'Analysis', 'Standardising records and removing duplicates and nulls.'],
  ['Web scraping', 'Analysis', 'Collecting data from the web when there is no download button.'],
  ['KPI reporting', 'Analysis', 'Event reports for NGO campaigns and status reports for business teams.'],
]

export const education = [
  ['2025 – 2027', 'Master of Computer Applications', 'Kristu Jayanti (Deemed to be University), Bengaluru', '68%'],
  ['2021 – 2024', 'Bachelor of Computer Applications', 'AKS University, Satna', '65%'],
  ['2020 – 2021', 'Class XII, Commerce with IP', 'Christ Jyoti Hr. Sec. School, Satna', '71%'],
  ['2018 – 2019', 'Class X', 'Christ Jyoti Hr. Sec. School, Satna', '51.8%'],
]

export const certifications = [
  ['Google Data Analytics Professional Certificate', 'Nine courses', '2026'],
  ['Microsoft Certified: Power Platform Fundamentals', 'Microsoft', '2026'],
  ['IT Specialist: Data Analytics', 'Pearson VUE', '2026'],
  ['Introduction to Data Analytics', 'IBM, Coursera', '2026'],
  ['Cyber Security & Ethical Hacking', 'IEEE national workshop', '2025'],
  ['Full Stack Data Science & AI', '', '2024'],
  ['Statistical Analysis', 'Great Learning Academy', '2024'],
  ['Python with Machine Learning', 'EISystems & Robokwik', '2024'],
  ['Python Fundamentals for Beginners', 'Great Learning Academy', '2024'],
]

export const activities = [
  ['Student Coordinator, Product Launch', 'Shells Fest 2026'],
  ['Student Volunteer', 'ICCTAC 2026'],
  ['Participant', 'Intercollegiate Fest, RVITM, 2026'],
  ['Participant', 'Red Hat Academy Hackathon 2.0, 2022'],
  ['Volunteer, cultural events', 'AKS University, 2022'],
  ['Class Representative', 'BCA'],
]
