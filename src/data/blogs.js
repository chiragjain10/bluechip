// Centralized blogs data with hashed IDs and full content
// ID is generated deterministically from the title using a small hash function

function hashIdFromTitle(title) {
  // djb2 hash
  let hash = 5381;
  for (let i = 0; i < title.length; i++) {
    hash = (hash * 33) ^ title.charCodeAt(i);
  }
  // Convert to unsigned and base36 for compactness
  return Math.abs(hash >>> 0).toString(36);
}

const rawBlogs = [
  {
    title: 'Top 10 Programming Languages to Learn in 2025 (With Career Scope)',
    date: 'Oct 01, 2025',
    image:
      'https://images.unsplash.com/photo-1607799279861-4dd421887fb3?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    paragraphs: [
      'In 2025, the demand for programming languages is higher than ever before. Students and IT professionals are continuously searching for the best skills that can secure high-paying jobs. From startups to MNCs, companies are looking for developers who are flexible and future-ready.',
      'Python remains the most demanded programming language in 2025. It is widely used for AI, Machine Learning, and Data Science projects. If you’re starting your career, mastering Python is non-negotiable.',
      'JavaScript continues to dominate the world of web development, especially with frameworks like React, Angular, and Node.js. A career as a Full Stack Developer is impossible without JavaScript.',
      'Java, C++, and C# are still strong players in the IT industry. They power enterprise-level applications, Android development, and competitive programming. Students preparing for product-based companies still rely heavily on these.',
      'Emerging languages like Go (Golang), Rust, and Kotlin are creating a buzz in the market. These languages are expected to shape the future of system programming, cloud computing, and mobile development.',
      'If you’re planning your career, these top 10 programming languages in 2025 will open doors to freelancing, remote jobs, and international opportunities.',
    ],
  },
  {
    title: 'AI vs Humans: Which Jobs Are Safe in the Next 5 Years?',
    date: 'Sep 25, 2025',
    image:
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    paragraphs: [
      'The rapid growth of Artificial Intelligence (AI) has created both excitement and fear among professionals. Many wonder: Will AI replace human jobs? The truth is, AI will not take away all jobs but will reshape the job market drastically.',
      'Jobs in repetitive and manual tasks like data entry, basic customer support, and telemarketing are at high risk. AI-powered chatbots and automation tools are already replacing them.',
      'On the other hand, careers in AI development, Machine Learning, Data Analytics, Cyber Security, and Cloud Computing are booming. These are the jobs of the future where humans and AI will work together.',
      'Creative fields like digital marketing, content creation, and design will still need human imagination, though AI tools will speed up the process.',
      'If you’re worried about AI taking your job, focus on building AI-proof skills such as programming, critical thinking, problem-solving, and creativity. The future belongs to those who can use AI as a tool, not those who fear it.',
    ],
  },
  {
    title: 'The Ultimate Guide to Freelancing with Python, AI & Data Science',
    date: 'Sep 20, 2025',
    image:
      'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1200&auto=format&fit=crop',
    paragraphs: [
      'Freelancing has become a popular career choice for students and professionals who want financial independence. In 2025, skills like Python programming, Data Science, and Artificial Intelligence are opening new doors in the freelancing world.',
      'On platforms like Upwork, Fiverr, and Freelancer, clients are constantly looking for Python developers who can build automation scripts, AI chatbots, and data-driven solutions.',
      'If you know Data Analysis and Machine Learning, you can earn by helping businesses with customer predictions, sales forecasting, and visualization dashboards. These freelancing projects not only give you income but also build a strong portfolio.',
      'Students in India and abroad are already making $500 to $2000 per month by working on Python and AI projects online. The best part? You don’t need a degree, just practical skills and a strong portfolio.',
      'Freelancing with Python, AI, and Data Science is not just a side hustle—it’s a career opportunity that can give you remote work, international exposure, and financial freedom.',
    ],
  },
  {
    title: 'Top 7 IT Certifications That Can Boost Your Salary in 2025',
    date: 'Sep 15, 2025',
    image:
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop',
    paragraphs: [
      'In the competitive IT industry, certifications play a huge role in proving your skills. By 2025, employers value certifications more than ever because they show your practical knowledge and expertise.',
      'Some of the top certifications in demand include:',
      'AWS Certified Solutions Architect – Essential for Cloud Computing careers.',
      'Certified Ethical Hacker (CEH) – Perfect for Cyber Security enthusiasts.',
      'Google Data Analytics Professional Certificate – A must for data-driven roles.',
      'Microsoft Azure Certification – Growing rapidly for cloud developers.',
      'Cisco CCNA – Still relevant for networking and IT infrastructure.',
      'PMP Certification – For project managers aiming at leadership roles.',
      'TensorFlow Developer Certificate – For AI & ML career growth.',
      'With the right certifications, you can increase your salary potential by 30-50% and stand out in interviews. Employers prefer candidates with real-world certified expertise.',
    ],
  },
  {
    title: 'Why Data Analytics is the Hottest Career of the Decade',
    date: 'Sep 10, 2025',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop',
    paragraphs: [
      'We live in the age of data. Every business, from startups to global companies, depends on data analytics to make better decisions. That’s why Data Analytics has become the hottest career of the decade.',
      'In 2025, companies are hiring Data Analysts to study customer behavior, market trends, and performance metrics. From e-commerce to healthcare, banking to education, every industry needs data-driven insights.',
      'The most used tools in this career include Python, R, Excel, SQL, and Power BI. With the right skills, you can work as a Data Analyst, Business Analyst, or even move into Data Science roles.',
      'Students are excited about Data Analytics because it offers remote work opportunities, high salaries, and international job options. Companies are ready to pay more for professionals who can turn raw data into business solutions.',
      'If you want to future-proof your career, Data Analytics is the path you should take in 2025.',
    ],
  },
  {
    title: 'How to Become a Full Stack Developer in 6 Months (Step-by-Step)',
    date: 'Sep 05, 2025',
    image:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop',
    paragraphs: [
      'Becoming a Full Stack Developer is one of the smartest career moves in 2025. Companies want developers who can handle both frontend and backend development. The best part? You can achieve this in just 6 months with the right roadmap.',
      'Step 1: Start with HTML, CSS, and JavaScript to master frontend basics.',
      'Step 2: Learn a frontend framework like React.js for building modern UIs.',
      'Step 3: Master backend development with Node.js and Express.js.',
      'Step 4: Understand databases like MongoDB and SQL.',
      'Step 5: Work on real-world projects and internships to build a portfolio.',
      'With consistent practice, you can land jobs as a Web Developer, Software Engineer, or MERN Stack Developer. Companies value practical skills more than degrees, so focus on building real projects.',
    ],
  },
  {
    title: 'Future of Digital Marketing: AI Tools That Will Replace Humans',
    date: 'Aug 30, 2025',
    image:
      'https://images.unsplash.com/photo-1497493292307-31c376b6e479?q=80&w=1200&auto=format&fit=crop',
    paragraphs: [
      'The world of digital marketing is changing rapidly, thanks to Artificial Intelligence. In 2025, AI tools are replacing repetitive tasks and making marketing smarter than ever.',
      'AI-powered tools like ChatGPT, Jasper, and Copy.ai are being used for content creation. Similarly, Canva and MidJourney are transforming graphics and design.',
      'However, human creativity will always remain important. AI can generate content, but humans bring originality and emotional connection.',
      'For careers in Digital Marketing, learning AI tools is no longer optional. Skills in SEO, Google Ads, Meta Ads, and Content Marketing combined with AI knowledge can make you stand out.',
      'The future of Digital Marketing belongs to those who can balance AI automation with human creativity.',
    ],
  },
  {
    title: 'Top 5 Mistakes Beginners Make While Learning Python',
    date: 'Aug 25, 2025',
    image:
      'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=1200&auto=format&fit=crop',
    paragraphs: [
      'Python is the most popular programming language in 2025, but many beginners make mistakes that slow their learning.',
      'Mistake 1: Focusing only on syntax instead of problem-solving.',
      'Mistake 2: Ignoring projects and practical coding.',
      'Mistake 3: Not learning libraries like Pandas, NumPy, and Matplotlib.',
      'Mistake 4: Depending too much on tutorials without self-practice.',
      'Mistake 5: Skipping DSA (Data Structures & Algorithms) which is crucial for interviews.',
      'Avoiding these mistakes can make you a confident Python programmer. If you want to master Python, work on real projects, build problem-solving skills, and stay consistent.',
    ],
  },
  {
    title: 'Cyber Security in 2025: Skills You Must Have to Stay Ahead',
    date: 'Aug 18, 2025',
    image:
      'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1200&auto=format&fit=crop',
    paragraphs: [
      'With increasing cyber crimes, Cyber Security has become one of the most in-demand careers in 2025. Every company is investing heavily in ethical hackers and cyber security experts to protect their data.',
      'Some essential skills include:',
      'Networking fundamentals (TCP/IP, Firewalls, VPNs)',
      'Linux & Command Line tools',
      'Ethical Hacking & Penetration Testing',
      'Cloud Security (AWS, Azure, GCP)',
      'Cryptography and Blockchain Security',
      'The salary for cyber security professionals has increased by 40% in the last 2 years. Companies are hiring aggressively for roles like Security Analyst, Ethical Hacker, and Cyber Security Consultant.',
      'If you want a secure career, Cyber Security is the future-proof path to choose.',
    ],
  },
  {
    title: 'Remote Jobs in Tech: How Students Can Earn $1000+ Monthly in 2025',
    date: 'Aug 10, 2025',
    image:
      'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1200&auto=format&fit=crop',
    paragraphs: [
      'Remote work is no longer just a trend—it’s the future of jobs. In 2025, thousands of students are earning money through remote IT jobs while still studying.',
      'Some of the most common roles include Web Development, Digital Marketing, Data Analysis, Graphic Design, and AI-based freelancing projects.',
      'With platforms like Upwork, Toptal, Fiverr, and LinkedIn Jobs, opportunities are endless. Students with skills in Python, Full Stack Development, Data Analytics, and Digital Marketing are earning $1000 to $3000 monthly from home.',
      'Remote jobs also give freedom, international exposure, and flexible working hours. If you want to build financial independence in 2025, mastering the right skills and starting with freelancing or remote jobs is the way forward.',
    ],
  },
];

export const blogs = rawBlogs.map((b) => ({
  ...b,
  id: hashIdFromTitle(b.title),
  // Generate a short excerpt from the first paragraph
  excerpt: b.paragraphs[0].slice(0, 140) + (b.paragraphs[0].length > 140 ? '…' : ''),
}));

export function getBlogById(id) {
  return blogs.find((b) => b.id === id) || null;
}
