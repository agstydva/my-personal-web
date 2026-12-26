import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const AcaraFakul = () => {
    const navigate = useNavigate();
    const { t } = useTranslation();

    useEffect(() => {
        window.scrollTo(0, 0);
        document.body.style.overflowX = 'hidden';
        return () => {
            document.body.style.overflowX = 'auto';
        };
    }, []);

    const orgData = {
        title: "PKKMB FMIPA UNJ 2025",
        logo: "/images/pkkmb-fmipa-logo.jpg",
        period: "Juni 2025 - September 2025",
        activityTitle: "Event Division Staff",
        description: "PKKMB FMIPA UNJ is an orientation program designed to introduce new students of the Faculty of Mathematics and Natural Sciences at Universitas Negeri Jakarta to the academic environment, faculty values, regulations, and campus culture. The program aims to help students adapt to university life by fostering discipline, responsibility, and collaboration, while also providing essential information about academic systems, student organizations, and opportunities for personal and professional development within FMIPA UNJ.",
        jobdesk: [
            "Collaborated with a 15 member event division team to design, plan, and execute faculty orientation programs.",
            "Supported program logistics, time management, and activity coordination to ensure successful delivery of multiple large scale sessions.",
            "Assisted in evaluating participant engagement and optimizing event strategies, contributing to a more impactful orientation experience."
        ],
        gallery: [
            { src: "/images/acarafakul.jpeg", size: "large", caption: "Divisi Acara PKKMB FMIPA 2025" },
            { src: "/images/acarafakul2.jpeg", size: "portrait", caption: "Acaraa" }, 
            { src: "/images/acarafakul1.jpeg", size: "standard", caption: "Panitia PKKMB FMIPA 2025" },
            { src: "/images/acarapkkmbfmipa.jpg", size: "standard", caption: "Acara Goes PKKMB FMIPA 2025" },
        ]
    };

    const jobdeskItems = t('volunteerDetails.acaraFakul.jobdesk', { returnObjects: true });
    const jobdeskList = Array.isArray(jobdeskItems) ? jobdeskItems : orgData.jobdesk;
    const galleryCaptions = t('volunteerDetails.acaraFakul.galleryCaptions', { returnObjects: true });

    return (
        <div className="min-h-screen w-full bg-[#fcfcfc] dark:bg-slate-950 flex flex-col overflow-x-hidden font-sans transition-colors duration-300">
            <Navbar />

            <main className="flex-grow w-full max-w-7xl mx-auto px-6 pt-32 pb-20">
                
                {/* BACK NAVIGATION - PURPLE STYLE
                <div className="mb-10">
                    <button 
                        onClick={() => navigate(-1)}
                        className="group bg-slate-900 text-white px-7 py-3.5 rounded-2xl font-bold 
                                   hover:bg-purple-600 hover:-translate-y-1.5
                                   hover:shadow-[0_20px_50px_rgba(147,51,234,0.4)] 
                                   transition-all duration-300 active:scale-95 flex items-center gap-2 shadow-lg"
                    >
                        <svg className="w-5 h-5 transition-transform duration-300 group-hover:-translate-x-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        Back to Portfolio
                    </button>
                </div> */}

                {/* HEADER SECTION */}
                <header className="mb-14">
                    <div className="flex flex-col md:flex-row items-center gap-8 mb-6">
                        <div className="w-24 h-24 md:w-36 md:h-36 rounded-3xl p-4 flex items-center justify-center border border-slate-100 dark:border-slate-800 dark:bg-slate-900 transition-transform hover:rotate-3">
                            <img src={orgData.logo} alt="Logo" className="w-full h-full object-contain" />
                        </div>
                        <div className="text-center md:text-left">
                            <h1 className="text-lg md:text-2xl font-extrabold text-slate-900 dark:text-slate-50 mb-2 tracking-tight hover:text-purple-600 dark:hover:text-indigo-400 transition-colors duration-500 uppercase leading-tight">
                                {orgData.title}
                            </h1>
                            <p className="text-purple-600 dark:text-indigo-400 font-bold text-xl uppercase tracking-widest">{t('volunteerDetails.acaraFakul.activityTitle')}</p>
                        </div>
                    </div>
                    
                    <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400 font-bold justify-center md:justify-start group/period cursor-default w-fit">
                        <div className="p-2 bg-purple-50 dark:bg-slate-800 rounded-lg group-hover/period:bg-purple-100 dark:group-hover/period:bg-slate-700 transition-colors duration-300">
                            <svg className="w-5 h-5 text-purple-600 dark:text-indigo-400 transition-transform duration-300 group-hover/period:scale-110 group-hover/period:rotate-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 002-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                        </div>
                        <span className="group-hover/period:text-purple-700 dark:group-hover/period:text-indigo-400 transition-colors duration-300">
                            {t('volunteerDetails.acaraFakul.period')}
                        </span>
                    </div>
                </header>

                <section className="mb-16">
                    <div className="max-w-4xl">
                        <h2 className="text-lg md:text-xl tracking-[0.2em] text-purple-600 dark:text-indigo-400 font-black mb-6 flex items-center gap-3">
                            <span className="w-2 h-8 bg-purple-600 rounded-full"></span>
                            {t('volunteerDetails.acaraFakul.aboutHeading')}
                        </h2>
                        <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-lg text-justify border-l-4 border-purple-500 pl-8 pr-8 py-8 bg-white dark:bg-slate-900 rounded-r-[2.5rem] shadow-sm dark:shadow-none">
                            "{t('volunteerDetails.acaraFakul.description')}"
                        </p>
                    </div>
                </section>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                    
                    {/* GALLERY */}
                    <div className="lg:col-span-7">
                        <div className="flex items-center gap-4 mb-8">
                            <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-50 tracking-[0.1em]">{t('detailCommon.eventDocumentation')}</h2>
                            <span className="flex-grow h-[1px] bg-slate-200 dark:bg-slate-800"></span>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4 auto-rows-[200px]">
                            {orgData.gallery.map((img, index) => {
                                const gridClasses = 
                                    img.size === "large" ? "col-span-2 row-span-2" :
                                    img.size === "portrait" ? "col-span-1 row-span-2" :
                                    "col-span-1 row-span-1";

                                return (
                                    <div key={index} className={`${gridClasses} group relative rounded-[2.5rem] overflow-hidden shadow-lg dark:shadow-none border-4 border-white dark:border-slate-800 transition-all duration-700 hover:shadow-purple-500/20 hover:-translate-y-2`}>
                                        <img 
                                            src={img.src} 
                                            alt="Gallery" 
                                            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                                            onError={(e) => {e.target.src="https://via.placeholder.com/800x600/F5F3FF/7C3AED?text=Event+Moment"}}
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-purple-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-8 flex items-end">
                                            <p className="text-white text-xs font-bold uppercase tracking-widest">{Array.isArray(galleryCaptions) ? galleryCaptions[index] || img.caption : img.caption}</p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* KEY RESPONSIBILITIES */}
                    <aside className="lg:col-span-5 lg:sticky lg:top-40 pt-12">
                        <section className="bg-slate-900 dark:border dark:border-slate-800 rounded-[2.5rem] p-8 md:p-12 text-white shadow-2xl dark:shadow-none relative overflow-hidden group transition-all duration-500 hover:-translate-y-2 hover:shadow-purple-500/20 hover:shadow-2xl border-t-4 border-purple-600">
                            
                            <h2 className="text-2xl font-bold mb-8 relative z-10 transition-colors group-hover:text-purple-400">
                                {t('detailCommon.keyResponsibilities')}
                            </h2>
                            
                            <ul className="space-y-6 relative z-10">
                                {jobdeskList.map((task, index) => (
                                    <li key={index} className="flex items-start gap-4 group/item">
                                        <div className="mt-1.5 w-6 h-6 bg-purple-600 rounded-full flex-shrink-0 flex items-center justify-center shadow-lg transition-all duration-300 group-hover/item:bg-white group-hover/item:scale-110 group-hover/item:shadow-purple-500/50">
                                            <svg className="w-3.5 h-3.5 text-white transition-colors duration-300 group-hover/item:text-purple-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                                            </svg>
                                        </div>
                                        <span className="text-slate-300 font-medium leading-relaxed group-hover/item:text-white transition-colors duration-300 text-justify">
                                            {task}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </section>

                        <div className="mt-8 p-6 bg-white dark:bg-slate-900 rounded-[2rem] border-2 border-dashed border-purple-100 dark:border-slate-800 text-center group hover:border-purple-600 hover:bg-purple-50/50 dark:hover:bg-slate-800 transition-all duration-500 shadow-sm dark:shadow-none cursor-default">
                            <p className="text-purple-400 group-hover:text-purple-600 font-black uppercase text-sm tracking-[0.3em] transition-all duration-500 group-hover:scale-105">
                                #Faculty_Event_2025
                            </p>
                        </div>
                    </aside>
                </div>

            </main>

            <Footer />

        </div>
    );
};

export default AcaraFakul;