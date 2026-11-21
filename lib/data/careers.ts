import type { Career, CareerId } from '@/lib/types'

export const careers: Career[] = [
  {
    id: 'ai-ml',
    title: 'Artificial Intelligence & Machine Learning',
    shortTitle: 'AI & ML',
    tagline: 'Build systems that learn from data',
    description:
      'Design intelligent models that recognize patterns, make predictions and power products like recommendation engines and assistants.',
    introduction:
      'AI/ML engineers combine programming, mathematics and data to train models that solve real problems. This roadmap takes you from Python fundamentals through classical machine learning to deep learning and portfolio-grade projects.',
    skills: ['Python', 'Linear Algebra', 'Statistics', 'scikit-learn', 'PyTorch', 'Model Deployment'],
    opportunities: ['ML Engineer', 'AI Research Assistant', 'Computer Vision Engineer', 'NLP Engineer'],
    salaryRange: '₹8 – 25 LPA',
    demand: 'Very High',
    modules: [
      {
        id: 'ai-python',
        title: 'Python Programming',
        level: 'Beginner',
        description: 'Syntax, data structures, functions, OOP and NumPy basics for scientific computing.',
        duration: '3 weeks',
        topics: ['Variables & types', 'Lists, dicts, sets', 'Functions & modules', 'NumPy arrays'],
        resources: [
          { title: 'Python for Everybody', provider: 'freeCodeCamp', type: 'video', url: 'https://www.youtube.com/watch?v=8DvywoWv6fI' },
          { title: 'Official Python Tutorial', provider: 'python.org', type: 'docs', url: 'https://docs.python.org/3/tutorial/' },
        ],
      },
      {
        id: 'ai-math',
        title: 'Mathematics for ML',
        level: 'Beginner',
        description: 'Linear algebra, calculus and probability concepts that underpin every ML algorithm.',
        duration: '4 weeks',
        topics: ['Vectors & matrices', 'Derivatives & gradients', 'Probability', 'Distributions'],
        resources: [
          { title: 'Essence of Linear Algebra', provider: '3Blue1Brown', type: 'video', url: 'https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab' },
          { title: 'Mathematics for Machine Learning', provider: 'Coursera', type: 'course', url: 'https://www.coursera.org/specializations/mathematics-machine-learning' },
        ],
      },
      {
        id: 'ai-data',
        title: 'Data Analysis',
        level: 'Intermediate',
        description: 'Clean, explore and visualize datasets with pandas and Matplotlib.',
        duration: '3 weeks',
        topics: ['pandas DataFrames', 'Data cleaning', 'EDA', 'Visualization'],
        resources: [
          { title: 'pandas Getting Started', provider: 'pandas.pydata.org', type: 'docs', url: 'https://pandas.pydata.org/docs/getting_started/index.html' },
          { title: 'Data Analysis with Python', provider: 'freeCodeCamp', type: 'video', url: 'https://www.youtube.com/watch?v=r-uOLxNrNk8' },
        ],
      },
      {
        id: 'ai-ml-core',
        title: 'Machine Learning',
        level: 'Intermediate',
        description: 'Supervised and unsupervised learning, model evaluation and feature engineering.',
        duration: '5 weeks',
        topics: ['Regression', 'Classification', 'Clustering', 'Cross-validation'],
        resources: [
          { title: 'Machine Learning Specialization', provider: 'Coursera · Andrew Ng', type: 'course', url: 'https://www.coursera.org/specializations/machine-learning-introduction' },
          { title: 'scikit-learn User Guide', provider: 'scikit-learn.org', type: 'docs', url: 'https://scikit-learn.org/stable/user_guide.html' },
        ],
      },
      {
        id: 'ai-dl',
        title: 'Deep Learning',
        level: 'Advanced',
        description: 'Neural networks, CNNs, RNNs and transformers with PyTorch.',
        duration: '6 weeks',
        topics: ['Backpropagation', 'CNNs', 'Transformers', 'Transfer learning'],
        resources: [
          { title: 'Neural Networks: Zero to Hero', provider: 'Andrej Karpathy', type: 'video', url: 'https://www.youtube.com/playlist?list=PLAqhIrjkxbuWI23v9cThsA9GvCAUhRvKZ' },
          { title: 'PyTorch Tutorials', provider: 'pytorch.org', type: 'docs', url: 'https://pytorch.org/tutorials/' },
        ],
      },
      {
        id: 'ai-projects',
        title: 'Capstone Projects',
        level: 'Advanced',
        description: 'Build and deploy end-to-end ML projects for your portfolio.',
        duration: '4 weeks',
        topics: ['Problem framing', 'Model serving', 'MLOps basics', 'Portfolio writeups'],
        resources: [
          { title: 'Kaggle Competitions', provider: 'Kaggle', type: 'course', url: 'https://www.kaggle.com/competitions' },
          { title: 'Full Stack Deep Learning', provider: 'FSDL', type: 'video', url: 'https://fullstackdeeplearning.com/course/' },
        ],
      },
    ],
  },
  {
    id: 'data-science',
    title: 'Data Science & Analytics',
    shortTitle: 'Data Science',
    tagline: 'Turn raw data into decisions',
    description:
      'Analyze data, build dashboards and communicate insights that drive business strategy across every industry.',
    introduction:
      'Data scientists and analysts collect, clean and interpret data. You will learn SQL, statistics, visualization and predictive modelling, finishing with storytelling skills that make insights actionable.',
    skills: ['SQL', 'Excel', 'Statistics', 'Python', 'Power BI / Tableau', 'Storytelling'],
    opportunities: ['Data Analyst', 'Business Analyst', 'Data Scientist', 'BI Developer'],
    salaryRange: '₹6 – 20 LPA',
    demand: 'Very High',
    modules: [
      {
        id: 'ds-excel',
        title: 'Spreadsheets & Excel',
        level: 'Beginner',
        description: 'Formulas, pivot tables and charts for quick analysis.',
        duration: '2 weeks',
        topics: ['Formulas', 'Pivot tables', 'Lookups', 'Charts'],
        resources: [
          { title: 'Excel for Beginners', provider: 'Microsoft Learn', type: 'course', url: 'https://support.microsoft.com/en-us/excel' },
          { title: 'Excel Full Course', provider: 'freeCodeCamp', type: 'video', url: 'https://www.youtube.com/watch?v=Vl0H-qTclOg' },
        ],
      },
      {
        id: 'ds-sql',
        title: 'SQL & Databases',
        level: 'Beginner',
        description: 'Query relational databases with joins, aggregations and window functions.',
        duration: '3 weeks',
        topics: ['SELECT & WHERE', 'Joins', 'GROUP BY', 'Window functions'],
        resources: [
          { title: 'SQLBolt Interactive Lessons', provider: 'SQLBolt', type: 'course', url: 'https://sqlbolt.com/' },
          { title: 'PostgreSQL Tutorial', provider: 'postgresql.org', type: 'docs', url: 'https://www.postgresql.org/docs/current/tutorial.html' },
        ],
      },
      {
        id: 'ds-stats',
        title: 'Statistics & Probability',
        level: 'Intermediate',
        description: 'Descriptive stats, hypothesis testing and A/B experiments.',
        duration: '4 weeks',
        topics: ['Central tendency', 'Hypothesis tests', 'Confidence intervals', 'A/B testing'],
        resources: [
          { title: 'Statistics Fundamentals', provider: 'StatQuest', type: 'video', url: 'https://www.youtube.com/c/joshstarmer' },
          { title: 'Khan Academy Statistics', provider: 'Khan Academy', type: 'course', url: 'https://www.khanacademy.org/math/statistics-probability' },
        ],
      },
      {
        id: 'ds-python',
        title: 'Python for Analytics',
        level: 'Intermediate',
        description: 'pandas, NumPy and Seaborn workflows for analysis at scale.',
        duration: '4 weeks',
        topics: ['pandas', 'Seaborn', 'Jupyter', 'Data wrangling'],
        resources: [
          { title: 'Kaggle Learn: pandas', provider: 'Kaggle', type: 'course', url: 'https://www.kaggle.com/learn/pandas' },
          { title: 'Python Data Science Handbook', provider: 'Jake VanderPlas', type: 'article', url: 'https://jakevdp.github.io/PythonDataScienceHandbook/' },
        ],
      },
      {
        id: 'ds-viz',
        title: 'Dashboards & BI',
        level: 'Advanced',
        description: 'Build interactive dashboards in Power BI or Tableau.',
        duration: '3 weeks',
        topics: ['Data modelling', 'DAX basics', 'Dashboard design', 'KPIs'],
        resources: [
          { title: 'Power BI Learning Path', provider: 'Microsoft Learn', type: 'course', url: 'https://learn.microsoft.com/en-us/training/powerplatform/power-bi' },
          { title: 'Tableau Free Training', provider: 'Tableau', type: 'video', url: 'https://www.tableau.com/learn/training' },
        ],
      },
      {
        id: 'ds-capstone',
        title: 'Predictive Modelling Project',
        level: 'Advanced',
        description: 'Deliver an end-to-end analytics case study with a predictive model.',
        duration: '4 weeks',
        topics: ['Problem definition', 'Feature engineering', 'Modelling', 'Presentation'],
        resources: [
          { title: 'Kaggle Datasets', provider: 'Kaggle', type: 'docs', url: 'https://www.kaggle.com/datasets' },
          { title: 'Storytelling with Data', provider: 'storytellingwithdata.com', type: 'article', url: 'https://www.storytellingwithdata.com/blog' },
        ],
      },
    ],
  },
  {
    id: 'web-dev',
    title: 'Web Development',
    shortTitle: 'Web Dev',
    tagline: 'Craft fast, accessible web experiences',
    description:
      'Build modern websites and full-stack applications using HTML, CSS, JavaScript, React and backend APIs.',
    introduction:
      'Web developers design and build the applications people use every day. You will start with the foundations of the web, move into React and TypeScript, then learn backend APIs, databases and deployment.',
    skills: ['HTML & CSS', 'JavaScript', 'TypeScript', 'React / Next.js', 'Node.js', 'SQL'],
    opportunities: ['Frontend Developer', 'Full-Stack Developer', 'Backend Developer', 'Web Performance Engineer'],
    salaryRange: '₹5 – 22 LPA',
    demand: 'High',
    modules: [
      {
        id: 'web-html',
        title: 'HTML & CSS Foundations',
        level: 'Beginner',
        description: 'Semantic markup, layouts with Flexbox and Grid, and responsive design.',
        duration: '3 weeks',
        topics: ['Semantic HTML', 'Flexbox', 'CSS Grid', 'Responsive design'],
        resources: [
          { title: 'MDN Learn Web Development', provider: 'MDN', type: 'docs', url: 'https://developer.mozilla.org/en-US/docs/Learn' },
          { title: 'Responsive Web Design', provider: 'freeCodeCamp', type: 'course', url: 'https://www.freecodecamp.org/learn/2022/responsive-web-design/' },
        ],
      },
      {
        id: 'web-js',
        title: 'JavaScript Essentials',
        level: 'Beginner',
        description: 'Language fundamentals, DOM manipulation, async programming and fetch.',
        duration: '4 weeks',
        topics: ['ES6+ syntax', 'DOM', 'Promises & async', 'Fetch API'],
        resources: [
          { title: 'JavaScript.info', provider: 'javascript.info', type: 'docs', url: 'https://javascript.info/' },
          { title: 'JavaScript Full Course', provider: 'freeCodeCamp', type: 'video', url: 'https://www.youtube.com/watch?v=PkZNo7MFNFg' },
        ],
      },
      {
        id: 'web-react',
        title: 'React & TypeScript',
        level: 'Intermediate',
        description: 'Component architecture, hooks, state management and type safety.',
        duration: '4 weeks',
        topics: ['Components & props', 'Hooks', 'State management', 'TypeScript types'],
        resources: [
          { title: 'React Docs – Learn', provider: 'react.dev', type: 'docs', url: 'https://react.dev/learn' },
          { title: 'TypeScript Handbook', provider: 'typescriptlang.org', type: 'docs', url: 'https://www.typescriptlang.org/docs/handbook/intro.html' },
        ],
      },
      {
        id: 'web-next',
        title: 'Next.js & Full-Stack',
        level: 'Intermediate',
        description: 'Routing, server components, API routes and data fetching.',
        duration: '3 weeks',
        topics: ['App Router', 'Server Components', 'Route Handlers', 'Data fetching'],
        resources: [
          { title: 'Next.js Learn Course', provider: 'nextjs.org', type: 'course', url: 'https://nextjs.org/learn' },
          { title: 'Next.js Docs', provider: 'nextjs.org', type: 'docs', url: 'https://nextjs.org/docs' },
        ],
      },
      {
        id: 'web-backend',
        title: 'APIs & Databases',
        level: 'Advanced',
        description: 'REST APIs, authentication, PostgreSQL and ORMs.',
        duration: '4 weeks',
        topics: ['REST design', 'Auth & sessions', 'PostgreSQL', 'Security basics'],
        resources: [
          { title: 'Node.js Learn', provider: 'nodejs.org', type: 'docs', url: 'https://nodejs.org/en/learn' },
          { title: 'Back End Development and APIs', provider: 'freeCodeCamp', type: 'course', url: 'https://www.freecodecamp.org/learn/back-end-development-and-apis/' },
        ],
      },
      {
        id: 'web-deploy',
        title: 'Deployment & Performance',
        level: 'Advanced',
        description: 'Ship to production, monitor Web Vitals and optimize performance.',
        duration: '2 weeks',
        topics: ['CI/CD', 'Vercel deployment', 'Core Web Vitals', 'Caching'],
        resources: [
          { title: 'Vercel Documentation', provider: 'vercel.com', type: 'docs', url: 'https://vercel.com/docs' },
          { title: 'web.dev Performance', provider: 'web.dev', type: 'article', url: 'https://web.dev/learn/performance' },
        ],
      },
    ],
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity',
    shortTitle: 'Cybersecurity',
    tagline: 'Protect systems, networks and data',
    description:
      'Defend organizations from cyber threats through secure design, monitoring, ethical hacking and incident response.',
    introduction:
      'Cybersecurity professionals identify vulnerabilities and protect digital assets. This path covers networking and Linux fundamentals, security principles, ethical hacking and incident response.',
    skills: ['Networking', 'Linux', 'Cryptography', 'Ethical Hacking', 'SIEM', 'Incident Response'],
    opportunities: ['Security Analyst', 'Penetration Tester', 'SOC Engineer', 'Security Consultant'],
    salaryRange: '₹6 – 24 LPA',
    demand: 'Very High',
    modules: [
      {
        id: 'cy-network',
        title: 'Networking Fundamentals',
        level: 'Beginner',
        description: 'OSI model, TCP/IP, DNS, subnetting and common protocols.',
        duration: '3 weeks',
        topics: ['OSI & TCP/IP', 'IP addressing', 'DNS & HTTP', 'Ports & protocols'],
        resources: [
          { title: 'Computer Networking Course', provider: 'freeCodeCamp', type: 'video', url: 'https://www.youtube.com/watch?v=qiQR5rTSshw' },
          { title: 'Cisco Networking Basics', provider: 'Cisco NetAcad', type: 'course', url: 'https://www.netacad.com/' },
        ],
      },
      {
        id: 'cy-linux',
        title: 'Linux & Scripting',
        level: 'Beginner',
        description: 'Command line, permissions, processes and Bash scripting.',
        duration: '2 weeks',
        topics: ['Shell commands', 'Permissions', 'Processes', 'Bash scripts'],
        resources: [
          { title: 'Linux Journey', provider: 'linuxjourney.com', type: 'course', url: 'https://linuxjourney.com/' },
          { title: 'OverTheWire: Bandit', provider: 'OverTheWire', type: 'course', url: 'https://overthewire.org/wargames/bandit/' },
        ],
      },
      {
        id: 'cy-principles',
        title: 'Security Principles & Crypto',
        level: 'Intermediate',
        description: 'CIA triad, access control, encryption and hashing.',
        duration: '3 weeks',
        topics: ['CIA triad', 'Symmetric vs asymmetric', 'Hashing', 'PKI'],
        resources: [
          { title: 'OWASP Top Ten', provider: 'OWASP', type: 'docs', url: 'https://owasp.org/www-project-top-ten/' },
          { title: 'Cryptography I', provider: 'Coursera · Stanford', type: 'course', url: 'https://www.coursera.org/learn/crypto' },
        ],
      },
      {
        id: 'cy-websec',
        title: 'Web Application Security',
        level: 'Intermediate',
        description: 'XSS, SQL injection, CSRF and secure coding practices.',
        duration: '3 weeks',
        topics: ['XSS', 'SQL injection', 'CSRF', 'Secure headers'],
        resources: [
          { title: 'PortSwigger Web Security Academy', provider: 'PortSwigger', type: 'course', url: 'https://portswigger.net/web-security' },
          { title: 'OWASP Cheat Sheets', provider: 'OWASP', type: 'docs', url: 'https://cheatsheetseries.owasp.org/' },
        ],
      },
      {
        id: 'cy-pentest',
        title: 'Ethical Hacking',
        level: 'Advanced',
        description: 'Reconnaissance, exploitation and reporting in lab environments.',
        duration: '5 weeks',
        topics: ['Recon & scanning', 'Exploitation', 'Privilege escalation', 'Reporting'],
        resources: [
          { title: 'TryHackMe Learning Paths', provider: 'TryHackMe', type: 'course', url: 'https://tryhackme.com/' },
          { title: 'Hack The Box Academy', provider: 'Hack The Box', type: 'course', url: 'https://academy.hackthebox.com/' },
        ],
      },
      {
        id: 'cy-ir',
        title: 'SOC & Incident Response',
        level: 'Advanced',
        description: 'Log analysis, SIEM tools, threat hunting and response playbooks.',
        duration: '3 weeks',
        topics: ['SIEM', 'Log analysis', 'Threat hunting', 'IR playbooks'],
        resources: [
          { title: 'Blue Team Labs', provider: 'BTLO', type: 'course', url: 'https://blueteamlabs.online/' },
          { title: 'NIST Incident Handling Guide', provider: 'NIST', type: 'article', url: 'https://csrc.nist.gov/pubs/sp/800/61/r2/final' },
        ],
      },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud Computing',
    shortTitle: 'Cloud',
    tagline: 'Run scalable infrastructure anywhere',
    description:
      'Design, deploy and operate scalable infrastructure on AWS, Azure or GCP using containers and automation.',
    introduction:
      'Cloud engineers build the infrastructure that modern applications run on. You will learn core cloud services, containers, infrastructure as code and how to design resilient, cost-efficient architectures.',
    skills: ['Linux', 'AWS / Azure', 'Docker', 'Kubernetes', 'Terraform', 'CI/CD'],
    opportunities: ['Cloud Engineer', 'DevOps Engineer', 'Site Reliability Engineer', 'Solutions Architect'],
    salaryRange: '₹7 – 26 LPA',
    demand: 'High',
    modules: [
      {
        id: 'cl-basics',
        title: 'Cloud Concepts',
        level: 'Beginner',
        description: 'IaaS, PaaS, SaaS, regions, availability and pricing models.',
        duration: '2 weeks',
        topics: ['Service models', 'Regions & AZs', 'Shared responsibility', 'Pricing'],
        resources: [
          { title: 'AWS Cloud Practitioner Essentials', provider: 'AWS Skill Builder', type: 'course', url: 'https://aws.amazon.com/training/digital/aws-cloud-practitioner-essentials/' },
          { title: 'Azure Fundamentals', provider: 'Microsoft Learn', type: 'course', url: 'https://learn.microsoft.com/en-us/training/paths/azure-fundamentals/' },
        ],
      },
      {
        id: 'cl-core',
        title: 'Core Cloud Services',
        level: 'Beginner',
        description: 'Compute, storage, networking and identity management.',
        duration: '3 weeks',
        topics: ['EC2 / VMs', 'S3 / Blob storage', 'VPC networking', 'IAM'],
        resources: [
          { title: 'AWS Documentation', provider: 'AWS', type: 'docs', url: 'https://docs.aws.amazon.com/' },
          { title: 'AWS Certified Cloud Practitioner', provider: 'freeCodeCamp', type: 'video', url: 'https://www.youtube.com/watch?v=SOTamWNgDKc' },
        ],
      },
      {
        id: 'cl-containers',
        title: 'Containers & Docker',
        level: 'Intermediate',
        description: 'Images, containers, Dockerfiles and Compose.',
        duration: '3 weeks',
        topics: ['Images & layers', 'Dockerfile', 'Volumes', 'Docker Compose'],
        resources: [
          { title: 'Docker Get Started', provider: 'docker.com', type: 'docs', url: 'https://docs.docker.com/get-started/' },
          { title: 'Docker Tutorial for Beginners', provider: 'TechWorld with Nana', type: 'video', url: 'https://www.youtube.com/watch?v=3c-iBn73dDE' },
        ],
      },
      {
        id: 'cl-k8s',
        title: 'Kubernetes',
        level: 'Intermediate',
        description: 'Pods, deployments, services and cluster operations.',
        duration: '4 weeks',
        topics: ['Pods', 'Deployments', 'Services & Ingress', 'Helm'],
        resources: [
          { title: 'Kubernetes Basics', provider: 'kubernetes.io', type: 'docs', url: 'https://kubernetes.io/docs/tutorials/kubernetes-basics/' },
          { title: 'Kubernetes Course', provider: 'freeCodeCamp', type: 'video', url: 'https://www.youtube.com/watch?v=d6WC5n9G_sM' },
        ],
      },
      {
        id: 'cl-iac',
        title: 'Infrastructure as Code',
        level: 'Advanced',
        description: 'Provision infrastructure with Terraform and automate pipelines.',
        duration: '3 weeks',
        topics: ['Terraform', 'State management', 'Modules', 'CI/CD pipelines'],
        resources: [
          { title: 'Terraform Tutorials', provider: 'HashiCorp', type: 'course', url: 'https://developer.hashicorp.com/terraform/tutorials' },
          { title: 'GitHub Actions Docs', provider: 'GitHub', type: 'docs', url: 'https://docs.github.com/en/actions' },
        ],
      },
      {
        id: 'cl-arch',
        title: 'Cloud Architecture',
        level: 'Advanced',
        description: 'Design highly available, secure and cost-efficient systems.',
        duration: '4 weeks',
        topics: ['Well-Architected', 'High availability', 'Observability', 'Cost optimization'],
        resources: [
          { title: 'AWS Well-Architected Framework', provider: 'AWS', type: 'article', url: 'https://aws.amazon.com/architecture/well-architected/' },
          { title: 'System Design Primer', provider: 'GitHub', type: 'article', url: 'https://github.com/donnemartin/system-design-primer' },
        ],
      },
    ],
  },
  {
    id: 'ui-ux',
    title: 'UI/UX Design',
    shortTitle: 'UI/UX',
    tagline: 'Design products people love to use',
    description:
      'Research user needs, design intuitive interfaces and prototype experiences that are usable and accessible.',
    introduction:
      'UI/UX designers shape how products look, feel and work. You will learn design principles, user research, wireframing and prototyping in Figma, design systems and accessibility.',
    skills: ['Design Principles', 'User Research', 'Figma', 'Prototyping', 'Design Systems', 'Accessibility'],
    opportunities: ['UI Designer', 'UX Designer', 'Product Designer', 'UX Researcher'],
    salaryRange: '₹5 – 18 LPA',
    demand: 'Growing',
    modules: [
      {
        id: 'ux-principles',
        title: 'Design Principles',
        level: 'Beginner',
        description: 'Typography, color, hierarchy, spacing and Gestalt principles.',
        duration: '2 weeks',
        topics: ['Typography', 'Color theory', 'Visual hierarchy', 'Gestalt'],
        resources: [
          { title: 'Laws of UX', provider: 'lawsofux.com', type: 'article', url: 'https://lawsofux.com/' },
          { title: 'Google UX Design Certificate', provider: 'Coursera', type: 'course', url: 'https://www.coursera.org/professional-certificates/google-ux-design' },
        ],
      },
      {
        id: 'ux-research',
        title: 'User Research',
        level: 'Beginner',
        description: 'Interviews, personas, journey maps and usability testing.',
        duration: '3 weeks',
        topics: ['User interviews', 'Personas', 'Journey maps', 'Usability tests'],
        resources: [
          { title: 'Nielsen Norman Group Articles', provider: 'NN/g', type: 'article', url: 'https://www.nngroup.com/articles/' },
          { title: 'UX Research Basics', provider: 'Interaction Design Foundation', type: 'course', url: 'https://www.interaction-design.org/' },
        ],
      },
      {
        id: 'ux-figma',
        title: 'Wireframing in Figma',
        level: 'Intermediate',
        description: 'Auto layout, components, variants and low-to-high fidelity design.',
        duration: '3 weeks',
        topics: ['Frames & auto layout', 'Components', 'Variants', 'Wireframes'],
        resources: [
          { title: 'Figma Learn', provider: 'Figma', type: 'docs', url: 'https://help.figma.com/hc/en-us/categories/360002051613' },
          { title: 'Figma UI Design Tutorial', provider: 'freeCodeCamp', type: 'video', url: 'https://www.youtube.com/watch?v=jwCmIBJ8Jtc' },
        ],
      },
      {
        id: 'ux-proto',
        title: 'Prototyping & Interaction',
        level: 'Intermediate',
        description: 'Interactive prototypes, micro-interactions and user flows.',
        duration: '2 weeks',
        topics: ['User flows', 'Prototyping', 'Micro-interactions', 'Handoff'],
        resources: [
          { title: 'Prototyping in Figma', provider: 'Figma', type: 'docs', url: 'https://help.figma.com/hc/en-us/sections/360006537573-Prototyping' },
          { title: 'Material Design Motion', provider: 'Google', type: 'article', url: 'https://m3.material.io/styles/motion/overview' },
        ],
      },
      {
        id: 'ux-systems',
        title: 'Design Systems',
        level: 'Advanced',
        description: 'Tokens, component libraries and documentation at scale.',
        duration: '3 weeks',
        topics: ['Design tokens', 'Component libraries', 'Documentation', 'Governance'],
        resources: [
          { title: 'Design Systems Handbook', provider: 'InVision', type: 'article', url: 'https://www.designbetter.co/design-systems-handbook' },
          { title: 'Material Design 3', provider: 'Google', type: 'docs', url: 'https://m3.material.io/' },
        ],
      },
      {
        id: 'ux-a11y',
        title: 'Accessibility & Portfolio',
        level: 'Advanced',
        description: 'WCAG guidelines, inclusive design and building a case-study portfolio.',
        duration: '3 weeks',
        topics: ['WCAG 2.2', 'Inclusive design', 'Case studies', 'Portfolio'],
        resources: [
          { title: 'WCAG Overview', provider: 'W3C WAI', type: 'docs', url: 'https://www.w3.org/WAI/standards-guidelines/wcag/' },
          { title: 'A11y Project Checklist', provider: 'a11yproject.com', type: 'article', url: 'https://www.a11yproject.com/checklist/' },
        ],
      },
    ],
  },
]

export const careerMap = Object.fromEntries(careers.map((c) => [c.id, c])) as Record<CareerId, Career>

export function getCareer(id: CareerId | null | undefined) {
  return id ? careerMap[id] : undefined
}

export function getCareerProgress(careerId: CareerId, completedModules: string[]) {
  const career = careerMap[careerId]
  const done = career.modules.filter((m) => completedModules.includes(m.id)).length
  return { done, total: career.modules.length, percent: Math.round((done / career.modules.length) * 100) }
}
