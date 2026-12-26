import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation, Trans } from 'react-i18next';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProjectExperience from '../components/ProjectExperience';
import Organization from '../components/Organization';
import Sertifikat from '../components/sertifikat';
import ScrollReveal from '../components/ScrollReveal';

const skillData = [
    { name: 'HTML', image: '/images/html.png' },
    { name: 'CSS', image: '/images/css.png' },
    { name: 'JavaScript', image: '/images/js.png' },
    { name: 'PHP', image: '/images/php.png' },
    { name: 'Python', image: '/images/python.png' },
    { name: 'Tailwind', image: '/images/tailwindcss.png' },
    { name: 'Kotlin', image: '/images/kotlin.png' },
    { name: 'MySQL', image: '/images/mysql.png' },
    // { name: 'MongoDB', image: '/images/mongodb.png' },
    { name: 'VsCode', image: '/images/vscode.webp' },
    { name: 'Canva', image: '/images/canva.png' },
    { name: 'React Js', image: '/images/react.png' },
    { name: 'Bootstrap', image: '/images/bootstrap.png' },
    { name: 'Flutter', image: '/images/flutter.jpeg' },
    { name: 'Android Studio', image: '/images/androidstudio.png' },
    { name: 'Figma', image: '/images/figma.png' },
    { name: 'Draw.io', image: '/images/drawio.png' },
    { name: 'Looker Studio', image: '/images/looker-studio-logo.png' },
    { name: 'Laravel', image: '/images/laravel.png' },
    { name: 'Microsoft Office', image: '/images/office.png' },
    { name: 'Next Js', image: '/images/nextjs.png', darkBackdrop: true },
    { name: 'Dart', image: '/images/dart.png' },
    { name: 'Colab', image: '/images/google-colab-icon.webp' },
    { name: 'Power Bi', image: '/images/power-bi.png' },
    { name: 'Jetpack Compose', image: '/images/jetpack compose icon_RGB.png' },
    { name: 'Notion', image: '/images/notion.png', darkBackdrop: true },
    { name: 'PostgreSQL', image: '/images/postgresql.png' },
    { name: 'CapCut', image: '/images/capcut.png', darkBackdrop: true },
];

const educationData = [
    {
        key: 'unj',
        institution: 'Universitas Negeri Jakarta',
        degree: "Bachelor's degree, Computer Science",
        address: 'Jl. Rawamangun Muka, RT.11/RW.14, Rawamangun, Kec. Pulo Gadung, Kota Jakarta Timur',
        websiteUrl: 'https://unj.ac.id/',
        imageSrc: '/images/unj.jpeg'
    },
    {
        key: 'smk',
        institution: 'SMK Mitra Industri MM2100',
        degree: 'Vocational High School Student, Industrial Electrical Engineering',
        address: 'Kawasan Industri MM2100, Jl. Kalimantan Blok DD 1-1, Cikarang Barat, Jawa Barat',
        websiteUrl: 'https://smkind-mm2100.sch.id/',
        imageSrc: '/images/mitraindustri.jpeg'
    },
];

const EducationCard = ({ institution, degree, address, websiteUrl, imageSrc, visitLabel }) => (

    <div className="group flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-10 mb-10 md:mb-16 w-full max-w-5xl p-5 md:p-8 rounded-3xl transition-all duration-500 hover:bg-white/[0.03] border border-transparent hover:border-indigo-500/20">

        <div className="flex-shrink-0 w-full md:w-72 h-36 md:h-44 rounded-2xl overflow-hidden shadow-2xl relative">
            <img
                className="w-full h-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-110 group-hover:opacity-100"
                src={imageSrc}
                alt={institution}
                onError={(e) => { e.target.src = "https://via.placeholder.com/400x200/1F2937/FFFFFF?text=Education" }}
            />
        </div>

        <div className="flex-grow text-white text-center md:text-left">

            <h3 className="text-xl md:text-3xl font-bold mb-1 md:mb-2 group-hover:text-indigo-400 transition-colors">
                {institution}
            </h3>

            <p className="text-indigo-400 font-semibold mb-3 md:mb-4 text-sm md:text-lg">
                {degree}
            </p>

            <div className="flex items-start justify-center md:justify-start gap-2 md:gap-3 mb-5 md:mb-6 text-gray-400">
                <svg className="w-4 h-4 md:w-5 md:h-5 text-indigo-500 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                </svg>
                <p className="text-xs md:text-sm leading-relaxed max-w-md">{address}</p>
            </div>

            <a
                href={websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2 md:px-6 md:py-2.5 bg-white text-black hover:bg-indigo-500 hover:text-white dark:bg-slate-800 dark:text-slate-100! dark:hover:bg-indigo-600 dark:hover:text-white! rounded-full text-xs md:text-sm font-bold whitespace-nowrap transition-all duration-300"
            >
                {visitLabel}
                <svg className="w-3 h-3 md:w-4 md:h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
            </a>
        </div>
    </div>
);

const workingExperienceData = [
    {
        id: 3,
        company: 'PT TACI (TD Automotive Compressor Indonesia)',
        role: 'Software Developer',
        period: 'September 2026 - Present',
        description: 'Interned at PT TACI (TD Automotive Compressor Indonesia) as a Fullstack Software Developer in the IT Division, developing and enhancing internal business applications and systems to support company operations and client requirements.',
        imageSrc: '/images/taci_building.jpeg',
        logoSrc: '/images/taci_logo.png',
        path: '/work/taci',
        disabled: true,
        imagePosition: 'right center',
        logoSize: 'w-12 h-12 md:w-16 md:h-16'
    },
    {
        id: 2,
        company: 'PT Biro Klasifikasi Indonesia (Persero)',
        role: 'IT Data Management',
        period: 'April 2026 - August 2026',
        description: 'Interned at PT Biro Klasifikasi Indonesia (Persero), an Indonesian state-owned company providing classification, inspection, testing, and certification services for maritime, offshore, and industrial sectors. Gained experience in Information Technology, with exposure to data management and data governance to support efficient and reliable operations.',
        imageSrc: '/images/bki2.png',
        logoSrc: '/images/bki_logo.jpg',
        path: '/work/bki',
        disabled: true
    },
    {
        id: 1,
        company: 'PT Yuju Indonesia',
        role: 'Assembly Engineer & Quality Control',
        period: 'July 2020 - January 2021',
        description: 'Interned at PT Yuju Indonesia, a plastic injection molding company in Cikarang, within the Assembly and Quality Control Department during 10th-11th grade of Vocational High School. Gained hands on experience in production processes, quality assurance, and operational efficiency.',
        imageSrc: '/images/ptyuju.jpg',
        logoSrc: '/images/logo_ptyuju.png',
        path: '/work/ptyuju'
    }
];

const WorkingExperienceCard = ({ exp, role, period, description, viewLabel }) => (
    <div className="group bg-white dark:bg-slate-900 rounded-xl shadow-xl dark:shadow-none overflow-hidden border border-gray-200 dark:border-slate-800 w-full max-w-5xl mx-auto transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:border-indigo-300 dark:hover:border-indigo-500/50">
        <div className="flex flex-col lg:flex-row">
            <div className="w-full lg:w-1/2 h-48 lg:h-auto flex-shrink-0 overflow-hidden relative">
                <img
                    src={exp.imageSrc}
                    alt={exp.company}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    style={{ objectPosition: exp.imagePosition || 'center' }}
                    onError={(e) => { e.target.onerror = null; e.target.src = "https://via.placeholder.com/600x400/F3F4F6/6B7280?text=Workplace+Image" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>

            <div className="w-full lg:w-1/2 p-5 md:p-6 flex flex-col justify-between relative">
                <div>
                    <div className="flex items-center space-x-3 mb-2">
                        <img
                            src={exp.logoSrc}
                            alt={`${exp.company} Logo`}
                            className={`${exp.logoSize || 'w-6 h-6 md:w-8 md:h-8'} object-contain transition-transform duration-300 group-hover:scale-110`}
                            onError={(e) => { e.target.style.display = 'none'; }}
                        />
                        <h3 className="text-lg md:text-xl font-bold text-gray-900 dark:text-slate-50 group-hover:text-indigo-700 dark:group-hover:text-indigo-400 transition-colors">
                            {exp.company}
                        </h3>
                    </div>

                    <p className="text-md md:text-lg font-semibold text-gray-700 dark:text-indigo-400 mb-1">{role}</p>
                    <p className="text-xs md:text-sm text-gray-500 dark:text-slate-400 mb-3 md:mb-4">{period}</p>

                    <p className="text-gray-600 dark:text-slate-300 text-xs md:text-sm leading-relaxed">
                        {description}
                    </p>
                </div>

                <Link
                    to={exp.disabled ? '/under-construction' : exp.path}
                    className="mt-6 self-start inline-flex items-center justify-center w-full md:w-auto py-2.5 px-8 bg-slate-900 dark:bg-slate-700 hover:bg-indigo-600 dark:hover:bg-indigo-600 text-white! rounded-lg font-medium shadow-sm hover:shadow-md whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                >
                    {viewLabel}
                </Link>
            </div>
        </div>
    </div>
);

const Dashboard = () => {
    const { t } = useTranslation();
    const greetings = [
        "Hi There!",
        "Halo!",
        "こんにちは!",
        "Bonjour!",
        "Привет",
        "Hola!",
        "Annyeong 안녕!",
        "你好!",
        "Guten Morgen!"
    ];
    const [currentGreetingIndex, setCurrentGreetingIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentGreetingIndex((prevIndex) => (prevIndex + 1) % greetings.length);
        }, 3000);

        return () => clearInterval(interval);
    }, []);

    const socialLinks = [
        {
            name: 'LinkedIn',
            url: 'https://www.linkedin.com/in/agastya-dava-nurrahman?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BKtJa0Sj3R4ajMT9cXdkFBA%3D%3D',
            image: '/images/linkedin3.png',
            bgColor: 'bg-white',
            altText: 'LinkedIn Logo'
        },
        {
            name: 'email',
            url: 'mailto:agastyadava01@gmail.com',
            image: '/images/gmail.webp',
            bgColor: 'bg-white',
            altText: 'Email Logo'
        },
        {
            name: 'Instagram',
            url: 'https://www.instagram.com/agstydva/',
            image: '/images/instagram.webp',
            bgColor: 'bg-white',
            altText: 'Instagram Logo'
        },
        {
            name: 'GitHub',
            url: 'https://github.com/agstydva',
            image: '/images/github.webp',
            bgColor: 'bg-white',
            altText: 'GitHub Logo',
            darkBackdrop: true
        },
        {
            name: 'Kaggle',
            url: 'https://www.kaggle.com/agastyadavanurrahman',
            image: '/images/kaggle-logo.png',
            bgColor: 'bg-white',
            altText: 'Kaggle Logo'
        },
    ];

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-slate-950 font-sans text-gray-800 dark:text-slate-300 overflow-x-hidden transition-colors duration-300">
            <style>{`
                @keyframes popBlur {
                    0% { opacity: 0; transform: translateY(20px) scale(0.9); filter: blur(10px); }
                    50% { opacity: 1; filter: blur(0px); }
                    100% { opacity: 1; transform: translateY(0) scale(1); filter: blur(0px); }
                }
                .animate-pop-text { animation: popBlur 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) forwards; }

                @keyframes breathe {
                    0%, 100% { transform: scale(1); opacity: 0.7; }
                    50% { transform: scale(1.1); opacity: 0.9; }
                }
                .animate-breathe { animation: breathe 6s ease-in-out infinite; }
                .animate-breathe-delayed { animation: breathe 6s ease-in-out 3s infinite; }

                @keyframes spin-slow {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
                @keyframes spin-slower-reverse {
                    from { transform: rotate(360deg); }
                    to { transform: rotate(0deg); }
                }
                .animate-orbit-cw { animation: spin-slow 15s linear infinite; }
                .animate-orbit-ccw { animation: spin-slower-reverse 20s linear infinite; }

                @keyframes typing {
                    0% { width: 0 }
                    70% { width: 100% } 
                    100% { width: 100% } 
                }

                @keyframes blink-caret {
                    from, to { border-color: transparent }
                    50% { border-color: #4f46e5; }
                }

                .animate-typing {
                    display: inline-block;
                    overflow: hidden;
                    white-space: nowrap;
                    border-right: 3px solid #4f46e5;
                    animation: 
                        typing 4s steps(25, end) infinite alternate,
                        blink-caret .75s step-end infinite;
                }
            `}</style>

            <Navbar />

            <main className="mx-auto px-4 py-15 sm:px-6 lg:px-8">

                {/* HERO SECTION */}
                <section id="home" className="flex flex-col md:flex-row items-center justify-between px-6 sm:px-12 lg:px-8 py-16 gap-14 max-w-7xl mx-auto">
                    <div className="w-full md:w-3/5 text-center md:text-left order-2 md:order-1">
                        <h1 className="mb-4 font-extrabold text-gray-900 dark:text-slate-50 leading-tight">
                            <div className="h-15 flex items-center mb-2 overflow-visible justify-center md:justify-start">
                                <span
                                    key={currentGreetingIndex}
                                    className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 animate-pop-text block text-4xl md:text-6xl pb-4"
                                >
                                    {greetings[currentGreetingIndex]}
                                </span>
                            </div>
                            <span className="block text-gray-900 dark:text-slate-50 mt-4 text-3xl md:text-5xl">{t('hero.introName')}</span>

                            <div className="inline-block max-w-full">
                                <span className="block text-indigo-600 dark:text-indigo-400 mt-4 animate-typing text-2xl md:text-4xl">
                                    {t('hero.role')}
                                </span>
                            </div>
                        </h1>

                        <p className="mb-6 text-lg leading-relaxed text-gray-600 dark:text-slate-300 mt-6">
                            <Trans
                                i18nKey="hero.bio"
                                components={{
                                    uni: <span className="font-semibold text-gray-800 dark:text-slate-100" />,
                                    interests: <span className="font-semibold text-gray-800 dark:text-slate-100" />
                                }}
                            />
                        </p>

                        <div className="mt-10 flex flex-wrap justify-center md:justify-start gap-4">
                            <a
                                href="/CV_For_Web_Agastya_Dava_Nurrahman.pdf"
                                download
                                className="flex items-center gap-2 bg-white dark:bg-slate-900 text-gray-900 dark:text-slate-100! border border-gray-200 dark:border-slate-800 px-6 py-3 rounded-xl font-bold text-sm whitespace-nowrap shadow-md dark:shadow-none hover:border-indigo-500 hover:text-indigo-600 dark:hover:border-indigo-500 dark:hover:text-indigo-400! hover:-translate-y-1 transition-all duration-300"
                            >
                                <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                                {t('buttons.downloadResume')}
                            </a>

                            <a
                                href="/Portfolio_Agastya_Dava_Nurrahman.pdf"
                                download
                                className="flex items-center gap-2 bg-white dark:bg-slate-900 text-gray-900 dark:text-slate-100! border border-gray-200 dark:border-slate-800 px-6 py-3 rounded-xl font-bold text-sm whitespace-nowrap shadow-md dark:shadow-none hover:border-indigo-500 hover:text-indigo-600 dark:hover:border-indigo-500 dark:hover:text-indigo-400! hover:-translate-y-1 transition-all duration-300"
                            >
                                <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
                                {t('buttons.downloadPortfolio')}
                            </a>
                        </div>

                        <div className="mt-8 flex justify-center md:justify-start space-x-5">
                            {socialLinks.map((link, index) => (
                                <a key={index} href={link.url} target="_blank" rel="noopener noreferrer" className="group flex h-14 w-14 items-center justify-center rounded-full bg-white dark:bg-slate-900 shadow-lg dark:shadow-none border border-gray-100 dark:border-slate-800 transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-110 hover:shadow-indigo-500/30 hover:border-indigo-100 dark:hover:border-indigo-500/50">
                                    <img src={link.image} alt={link.altText} className={`h-8 w-8 object-contain transition-transform duration-300 group-hover:scale-110 ${link.darkBackdrop ? 'dark:bg-white dark:rounded-full dark:p-1' : ''}`} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* FOTO PROFIL SECTION */}
                    <div className="w-full md:w-2/5 flex justify-center order-1 md:order-2 mb-10 md:mb-0 relative">
                        <div className="relative group cursor-pointer z-10">
                            {/* Breathe shapes */}
                            <div className="absolute right-0 top-5 h-32 w-32 -translate-y-1/2 translate-x-1/2 rounded-full bg-indigo-200/80 dark:bg-indigo-500/20 animate-breathe transition-transform duration-500 group-hover:translate-x-3 group-hover:-translate-y-3"></div>
                            <div className="absolute bottom-5 left-0 h-24 w-24 -translate-x-1/2 translate-y-1/2 rounded-full bg-purple-200/80 dark:bg-purple-500/20 animate-breathe-delayed transition-transform duration-500 group-hover:-translate-x-3 group-hover:translate-y-3"></div>

                            <img
                                src="/images/me.jpeg"
                                alt="Profile"
                                className="relative z-20 h-64 w-64 md:h-85 md:w-85 rounded-full border-4 border-white dark:border-slate-800 object-cover shadow-2xl transition-all duration-500 ease-out 
                                        group-hover:scale-105 group-hover:rotate-2 group-hover:shadow-[0_20px_50px_rgba(79,70,229,0.4)] group-hover:border-indigo-50 dark:group-hover:border-indigo-500/50"
                            />

                            {/* Orbit dots */}
                            <div className="absolute inset-0 z-0 animate-orbit-cw flex items-center justify-center pointer-events-none">
                                <div className="h-4 w-4 bg-indigo-500 rounded-full blur-[1px] shadow-lg shadow-indigo-500/50 absolute -top-15"></div>
                            </div>
                            <div className="absolute inset-0 z-0 animate-orbit-ccw flex items-center justify-center pointer-events-none">
                                <div className="h-3 w-3 bg-purple-500 rounded-full blur-[1px] shadow-lg shadow-purple-500/50 absolute -bottom-15 right-12"></div>
                            </div>
                        </div>
                    </div>
                </section>

                <hr className="my-10 border-gray-200 dark:border-slate-800" />

                {/* SKILLS SECTION */}
                <section id="skills" className="py-10 px-4 md:px-10 lg:px-20 xl:px-40">
                    {/* <h2 className="mb-12 text-center text-4xl font-bold text-gray-900">Skills</h2> */}

                    <ScrollReveal animation="fade-up" duration={800}>
                        <div className="flex flex-col items-center justify-center gap-3">
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-slate-50 text-center">
                                {t('sections.skills.title')}
                            </h2>
                            <p className="text-slate-500 dark:text-slate-400 font-medium max-w-6xl mx-auto mb-12 leading-relaxed text-sm sm:text-base text-center">
                                {t('sections.skills.subtitle')}
                            </p>
                        </div>
                    </ScrollReveal>

                    <div className="flex justify-center">
                        <div className="flex flex-wrap justify-center gap-x-8 gap-y-10 w-full xl:max-w-[1100px]">
                            {skillData.map((skill, index) => {
                                return (
                                    <ScrollReveal
                                        key={index}
                                        animation="zoom-in"
                                        delay={(index % 10) * 50}
                                        duration={650}
                                        className="group"
                                    >
                                        <div className="flex flex-col items-center cursor-pointer transition-all duration-300 w-16 sm:w-20">
                                            <div className="mb-3 flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-2xl bg-white dark:bg-slate-900 border border-transparent dark:border-slate-800 shadow-md dark:shadow-none transition-all duration-300 ease-out 
                                                            group-hover:-translate-y-2 group-hover:shadow-[0_8px_30px_rgb(79,70,229,0.2)] group-hover:border-indigo-200 dark:group-hover:border-indigo-500/50 group-hover:bg-indigo-50/30 dark:group-hover:bg-slate-800">
                                                <img
                                                    src={skill.image}
                                                    alt={skill.name}
                                                    className={`h-8 w-8 sm:h-10 sm:w-10 object-contain transition-transform duration-300 group-hover:scale-110 ${skill.darkBackdrop ? 'dark:bg-white dark:rounded-lg dark:p-1' : ''}`}
                                                    onError={(e) => { e.target.style.display = 'none' }}
                                                />
                                            </div>
                                            <span className="text-xs sm:text-sm font-medium text-gray-600 dark:text-slate-300 transition-colors duration-300 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 group-hover:font-semibold text-center px-1">
                                                {skill.name}
                                            </span>
                                        </div>
                                    </ScrollReveal>
                                );
                            })}
                        </div>
                    </div>
                </section>

                <hr className="my-10 border-gray-200 dark:border-slate-800" />

                <section id="working-experience" className="py-10">

                    <ScrollReveal animation="fade-up" duration={800}>
                        <div className="flex flex-col items-center justify-center gap-3">
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-slate-50 text-center">
                                {t('sections.work.title')}
                            </h2>
                            <p className="text-slate-500 dark:text-slate-400 font-medium max-w-3xl mx-auto mb-12 leading-relaxed text-sm sm:text-base text-center">
                                {t('sections.work.subtitle')}
                            </p>
                        </div>
                    </ScrollReveal>

                    {workingExperienceData.map((exp, index) => (
                        <ScrollReveal key={exp.id} animation="fade-up" delay={index * 200} duration={1000} className="w-full mb-8 last:mb-0">
                            <WorkingExperienceCard
                                exp={exp}
                                role={t(`work.${exp.id}.role`, { defaultValue: exp.role })}
                                period={t(`work.${exp.id}.period`, { defaultValue: exp.period })}
                                description={t(`work.${exp.id}.description`, { defaultValue: exp.description })}
                                viewLabel={t('buttons.viewWorkingExperience')}
                            />
                        </ScrollReveal>
                    ))}
                </section>

                <hr className="my-10 border-gray-200 dark:border-slate-800" />
                <ProjectExperience />
            </main>

            {/* <hr className="my-10 border-gray-200" /> */}
            <Sertifikat />

            <section id="education" className="w-full py-24 bg-[#0a0a0a] dark:bg-slate-900/50 dark:border-y dark:border-slate-800 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                    <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] bg-indigo-600/10 rounded-full blur-[120px]"></div>
                    <div className="absolute bottom-[-10%] right-[-5%] w-[40%] h-[40%] bg-purple-600/10 rounded-full blur-[120px]"></div>
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-12 lg:px-24 flex flex-col items-center">
                    <ScrollReveal animation="fade-up" duration={800}>
                        <h2 className="text-4xl font-bold text-white mb-16 text-center">{t('sections.education.title')}</h2>
                    </ScrollReveal>
                    {educationData.map((edu, index) => (
                        <ScrollReveal key={index} animation="fade-up" delay={index * 200} duration={1000} className="w-full flex justify-center">
                            <EducationCard
                                institution={edu.institution}
                                degree={t(`education.${edu.key}.degree`, { defaultValue: edu.degree })}
                                address={edu.address}
                                websiteUrl={edu.websiteUrl}
                                imageSrc={edu.imageSrc}
                                visitLabel={t('buttons.visitInstitution')}
                            />
                        </ScrollReveal>
                    ))}
                </div>
            </section>

            <hr className="my-10 border-gray-200 dark:border-slate-800" />
            <Organization />

            <hr className="my-10 border-gray-200 dark:border-slate-800" />
            <Footer />

        </div>
    );
};

export default Dashboard;