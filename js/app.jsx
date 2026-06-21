const { useState, useEffect, useRef } = React;

function useInView(options = {}) {
    const ref = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setIsVisible(true);
                if (!options.repeat) observer.unobserve(entry.target);
            } else if (options.repeat) {
                setIsVisible(false);
            }
        }, { threshold: options.threshold || 0.1, rootMargin: options.rootMargin || '0px' });

        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    return [ref, isVisible];
}

function FadeInUp({ children, delay = 0, className = '' }) {
    const [ref, isVisible] = useInView();
    return (
        <div ref={ref} className={className} style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(40px)',
            transition: `all 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s`
        }}>
            {children}
        </div>
    );
}

function SlideInLeft({ children, delay = 0, className = '' }) {
    const [ref, isVisible] = useInView();
    return (
        <div ref={ref} className={className} style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateX(0)' : 'translateX(-60px)',
            transition: `all 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s`
        }}>
            {children}
        </div>
    );
}

function SlideInRight({ children, delay = 0, className = '' }) {
    const [ref, isVisible] = useInView();
    return (
        <div ref={ref} className={className} style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateX(0)' : 'translateX(60px)',
            transition: `all 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s`
        }}>
            {children}
        </div>
    );
}

function ScaleIn({ children, delay = 0, className = '' }) {
    const [ref, isVisible] = useInView();
    return (
        <div ref={ref} className={className} style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'scale(1)' : 'scale(0.85)',
            transition: `all 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s`
        }}>
            {children}
        </div>
    );
}

function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '#home' },
        { name: 'About', href: '#about' },
        { name: 'Treatments', href: '#services' },
        { name: 'Reviews', href: '#reviews' },
        { name: 'Gallery', href: '#gallery' },
        { name: 'Contact', href: '#contact' },
    ];

    const scrollTo = (href) => {
        setIsOpen(false);
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
            scrolled
                ? 'bg-white/95 backdrop-blur-lg shadow-lg shadow-primary/5 py-2'
                : 'bg-transparent py-4'
        }`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between">
                    <a href="#home" className="flex items-center space-x-3 group" onClick={(e) => { e.preventDefault(); scrollTo('#home'); }}>
                        <div className="w-10 h-10 rounded-[20%] flex items-center justify-center overflow-hidden shadow-lg group-hover:scale-110 transition-transform duration-300 bg-transparent">
                            <img src="/logo.png" alt="Kalyaan Dental logo" className="w-full h-full object-contain p-1" />
                        </div>
                        <div>
                            <span className={`font-poppins font-bold text-xl ${scrolled ? 'text-primary-dark' : 'text-white'} transition-colors`}>
                                Kalyaan
                            </span>
                            <span className={`font-poppins font-bold text-xl ml-1 ${scrolled ? 'text-teal-600' : 'text-accent'} transition-colors`}>
                                Dental
                            </span>
                        </div>
                    </a>

                    <div className="hidden lg:flex items-center space-x-1">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
                                className={`nav-link px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 ${
                                    scrolled
                                        ? 'text-gray-600 hover:text-primary hover:bg-primary/5'
                                        : 'text-white/90 hover:text-white hover:bg-white/10'
                                }`}
                            >
                                {link.name}
                            </a>
                        ))}
                        <a
                            href="#contact"
                            onClick={(e) => { e.preventDefault(); scrollTo('#contact'); }}
                            className="ml-4 btn-primary text-white px-6 py-2.5 rounded-xl text-sm font-semibold shadow-lg"
                        >
                            <i className="fas fa-calendar-check mr-2"></i>Book Appointment
                        </a>
                    </div>

                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className={`lg:hidden p-2 rounded-xl transition-colors ${
                            scrolled ? 'text-gray-700 hover:bg-gray-100' : 'text-white hover:bg-white/10'
                        }`}
                    >
                        <i className={`fas ${isOpen ? 'fa-times' : 'fa-bars'} text-xl`}></i>
                    </button>
                </div>
            </div>

            <div className={`lg:hidden fixed top-0 right-0 w-80 h-full bg-white shadow-2xl z-50 transform transition-transform duration-500 ${
                isOpen ? 'translate-x-0' : 'translate-x-full'
            }`}>
                <div className="p-6">
                    <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center space-x-2">
                            <div className="w-10 h-10 rounded-[20%] flex items-center justify-center overflow-hidden bg-transparent">
                                <img src="/logo.png" alt="Kalyaan Dental logo" className="w-full h-full object-contain p-1" />
                            </div>
                            <span className="font-poppins font-bold text-lg text-primary-dark">Kalyaan Dental</span>
                        </div>
                        <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-gray-100 rounded-xl">
                            <i className="fas fa-times text-gray-600 text-lg"></i>
                        </button>
                    </div>
                    <div className="space-y-1">
                        {navLinks.map((link, i) => (
                            <a
                                key={link.name}
                                href={link.href}
                                onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
                                className="block px-4 py-3 text-gray-700 hover:text-primary hover:bg-primary/5 rounded-xl font-medium transition-all"
                                style={{ transitionDelay: `${i * 50}ms` }}
                            >
                                {link.name}
                            </a>
                        ))}
                    </div>
                    <a
                        href="#contact"
                        onClick={(e) => { e.preventDefault(); scrollTo('#contact'); }}
                        className="mt-6 block w-full btn-primary text-white text-center px-6 py-3 rounded-xl font-semibold"
                    >
                        <i className="fas fa-calendar-check mr-2"></i>Book Appointment
                    </a>
                </div>
            </div>

            {isOpen && (
                <div
                    className="lg:hidden fixed inset-0 bg-black/50 z-40"
                    onClick={() => setIsOpen(false)}
                />
            )}
        </nav>
    );
}

function HeroSection() {
    const [currentWord, setCurrentWord] = useState(0);
    const words = ['Smile', 'Comfort', 'Confidence', 'Health'];

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentWord(prev => (prev + 1) % words.length);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
            <div className="absolute inset-0 hero-bg-pattern bg-gradient-to-br from-[#004d6d] via-[#0077B6] to-[#0d7377]"></div>

            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-40 -right-40 w-96 h-96 bg-white/5 rounded-full"></div>
                <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-white/5 rounded-full"></div>
                <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-accent/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-1/4 left-1/3 w-48 h-48 bg-secondary/10 rounded-full blur-3xl"></div>

                <div className="absolute top-20 left-10 floating opacity-10" style={{animationDelay: '0s'}}>
                    <i className="fas fa-tooth text-white text-6xl"></i>
                </div>
                <div className="absolute top-40 right-20 floating opacity-10" style={{animationDelay: '1s'}}>
                    <i className="fas fa-tooth text-white text-4xl"></i>
                </div>
                <div className="absolute bottom-32 left-20 floating opacity-10" style={{animationDelay: '2s'}}>
                    <i className="fas fa-tooth text-white text-5xl"></i>
                </div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div className="text-center lg:text-left">
                        <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-5 py-2 mb-6 border border-white/20">
                            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                            <span className="text-white/90 text-sm font-medium">Trusted Dental Care in Guntur</span>
                        </div>

                        <h1 className="font-poppins text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight mb-6">
                            Your{' '}
                            <span className="relative inline-block">
                                <span className="text-accent" style={{ transition: 'all 0.5s ease' }}>
                                    {words[currentWord]}
                                </span>
                                {/* underline removed per request */}
                            </span>
                            <br />
                            Our Priority
                        </h1>

                        <p className="text-lg sm:text-xl text-white/80 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                            Advanced Dental Care with Modern Technology in Guntur. Experience painless treatments with Dr. Kalyan.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                            <a
                                href="#contact"
                                className="w-full sm:w-auto group bg-white text-primary font-bold px-8 py-4 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 flex items-center justify-center space-x-3"
                            >
                                <i className="fas fa-calendar-check text-lg"></i>
                                <span>Book Appointment</span>
                            </a>
                            <a
                                href="tel:+917672017107"
                                className="w-full sm:w-auto group bg-white/10 backdrop-blur-sm border border-white/30 text-white font-bold px-8 py-4 rounded-2xl hover:bg-white/20 transition-all duration-300 hover:-translate-y-1 flex items-center justify-center space-x-3"
                            >
                                <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                                    <i className="fas fa-phone text-sm"></i>
                                </div>
                                <div className="text-left">
                                    <div className="text-xs text-white/70">Call Now</div>
                                    <div className="text-sm">+91 76720 17107</div>
                                </div>
                            </a>
                        </div>

                        <div className="mt-10 flex items-center justify-center lg:justify-start space-x-8">
                            <div className="text-center">
                                <div className="text-2xl font-bold text-white">10+</div>
                                <div className="text-xs text-white/60">Years Experience</div>
                            </div>
                            <div className="w-px h-10 bg-white/20"></div>
                            <div className="text-center">
                                <div className="text-2xl font-bold text-white">5000+</div>
                                <div className="text-xs text-white/60">Happy Patients</div>
                            </div>
                            <div className="w-px h-10 bg-white/20"></div>
                            <div className="text-center">
                                <div className="text-2xl font-bold text-white">5.0</div>
                                <div className="text-xs text-white/60">
                                    <i className="fas fa-star text-yellow-400 text-xs"></i> Rating
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="relative hidden lg:flex items-center justify-center">
                        <div className="relative">
                            <div className="w-[450px] h-[450px] rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center">
                                <div className="w-[380px] h-[380px] rounded-full bg-white/10 flex items-center justify-center">
                                    <div className="relative">
                                        <svg viewBox="0 0 400 400" className="w-80 h-80" xmlns="http://www.w3.org/2000/svg">
                                            <circle cx="200" cy="200" r="180" fill="rgba(255,255,255,0.08)"/>
                                            <circle cx="200" cy="200" r="150" fill="rgba(255,255,255,0.08)"/>
                                            <g transform="translate(140, 120)">
                                                <path d="M60 0 C90 0 100 20 100 50 L100 80 C100 90 90 95 85 110 L80 140 C78 150 72 150 70 140 L65 110 C62 100 58 100 55 110 L50 140 C48 150 42 150 40 140 L35 110 C30 95 20 90 20 80 L20 50 C20 20 30 0 60 0Z"
                                                  fill="rgba(255,255,255,0.95)"
                                                  stroke="rgba(0,119,182,0.3)"
                                                  strokeWidth="2"/>
                                                <path d="M60 10 C85 10 90 25 90 50 L90 75 C90 82 85 85 80 100 L60 100 L40 100 C35 85 30 82 30 75 L30 50 C30 25 35 10 60 10Z"
                                                  fill="rgba(202,240,248,0.5)"/>
                                            </g>
                                            <circle cx="200" cy="200" r="30" fill="rgba(255,255,255,0.15)"/>
                                            <circle cx="190" cy="195" r="3" fill="rgba(255,255,255,0.6)"/>
                                            <circle cx="210" cy="195" r="3" fill="rgba(255,255,255,0.6)"/>
                                            <path d="M188 208 Q200 218 212 208" stroke="rgba(255,255,255,0.6)" strokeWidth="2" fill="none" strokeLinecap="round"/>
                                            <circle cx="120" cy="150" r="4" fill="rgba(255,255,255,0.4)"/>
                                            <circle cx="280" cy="170" r="3" fill="rgba(255,255,255,0.3)"/>
                                            <circle cx="260" cy="280" r="4" fill="rgba(255,255,255,0.3)"/>
                                            <circle cx="130" cy="270" r="3" fill="rgba(255,255,255,0.4)"/>
                                            <circle cx="150" cy="320" r="2" fill="rgba(255,255,255,0.3)"/>
                                            <circle cx="250" cy="120" r="2" fill="rgba(255,255,255,0.3)"/>
                                        </svg>
                                    </div>
                                </div>
                            </div>

                            <div className="absolute -top-4 -left-8 bg-white/95 backdrop-blur-sm rounded-2xl p-3 shadow-xl floating" style={{animationDelay: '0s'}}>
                                <div className="flex items-center space-x-2">
                                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                                        <i className="fas fa-check text-green-600"></i>
                                    </div>
                                    <div>
                                        <div className="text-xs font-semibold text-gray-800">Painless</div>
                                        <div className="text-xs text-gray-500">Treatment</div>
                                    </div>
                                </div>
                            </div>

                            <div className="absolute -bottom-4 -right-8 bg-white/95 backdrop-blur-sm rounded-2xl p-3 shadow-xl floating" style={{animationDelay: '1.5s'}}>
                                <div className="flex items-center space-x-2">
                                    <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                                        <i className="fas fa-star text-yellow-500 text-sm"></i>
                                    </div>
                                    <div>
                                        <div className="text-xs font-semibold text-gray-800">5.0 Rating</div>
                                        <div className="text-xs text-gray-500">51+ Reviews</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="absolute bottom-0 left-0 right-0">
                <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0 60C240 120 480 0 720 60C960 120 1200 0 1440 60V120H0V60Z" fill="white"/>
                </svg>
            </div>
        </section>
    );
}

function AboutSection() {
    return (
        <section id="about" className="py-20 lg:py-28 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <SlideInLeft>
                        <div className="relative">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-4">
                                    <div className="bg-gradient-to-br from-accent-light to-accent/30 rounded-3xl p-6 shadow-lg">
                                        <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center mb-4">
                                            <i className="fas fa-user-md text-white text-2xl"></i>
                                        </div>
                                        <h4 className="font-poppins font-bold text-gray-800 mb-2">Expert Dentist</h4>
                                        <p className="text-sm text-gray-600">Dr. Kalyan brings years of experience and expertise</p>
                                    </div>
                                    <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100">
                                        <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mb-4">
                                            <i className="fas fa-award text-green-600 text-2xl"></i>
                                        </div>
                                        <h4 className="font-poppins font-bold text-gray-800 mb-2">5.0 Star Rating</h4>
                                        <div className="flex space-x-1 mb-2">
                                            {[...Array(5)].map((_, i) => (
                                                <i key={i} className="fas fa-star text-yellow-400 text-sm"></i>
                                            ))}
                                        </div>
                                        <p className="text-sm text-gray-600">51+ Positive Reviews</p>
                                    </div>
                                </div>
                                <div className="space-y-4 mt-8">
                                    <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100">
                                        <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mb-4">
                                            <i className="fas fa-hospital text-purple-600 text-2xl"></i>
                                        </div>
                                        <h4 className="font-poppins font-bold text-gray-800 mb-2">Modern Clinic</h4>
                                        <p className="text-sm text-gray-600">State-of-the-art equipment and facilities</p>
                                    </div>
                                    <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-3xl p-6 shadow-lg border border-primary/10">
                                        <div className="flex items-center space-x-3 mb-3">
                                            <div className="w-12 h-12 gradient-primary rounded-full flex items-center justify-center">
                                                <i className="fas fa-tooth text-white text-lg"></i>
                                            </div>
                                            <div>
                                                <div className="font-bold text-gray-800">5000+</div>
                                                <div className="text-xs text-gray-500">Happy Smiles</div>
                                            </div>
                                        </div>
                                        <p className="text-sm text-gray-600">Trusted by thousands of families</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </SlideInLeft>

                    <SlideInRight>
                        <div>
                            <div className="inline-flex items-center space-x-2 bg-primary/5 rounded-full px-4 py-2 mb-4">
                                <div className="w-6 h-1 bg-primary rounded-full"></div>
                                <span className="text-primary text-sm font-semibold">About Us</span>
                            </div>
                            <h2 className="font-poppins text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                                Trusted Dental Care{' '}
                                <span className="gradient-text">in Guntur</span>
                            </h2>
                            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                                <strong className="text-gray-800">Kalyaan Dental</strong> is a trusted dental clinic in Guntur offering advanced dental treatments with modern technology and patient-friendly care.
                            </p>
                            <p className="text-gray-600 mb-8 leading-relaxed">
                                Dr. Kalyan focuses on quality treatment, detailed explanations, and comfortable patient experiences. We believe every patient deserves a healthy, beautiful smile and we work hard to make that happen with our expert team and cutting-edge technology.
                            </p>

                            <div className="grid grid-cols-2 gap-4 mb-8">
                                {[
                                    { icon: 'fa-check-circle', text: 'Advanced Technology' },
                                    { icon: 'fa-check-circle', text: 'Experienced Team' },
                                    { icon: 'fa-check-circle', text: 'Hygienic Environment' },
                                    { icon: 'fa-check-circle', text: 'Affordable Prices' },
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center space-x-2">
                                        <i className={`fas ${item.icon} text-teal-500`}></i>
                                        <span className="text-gray-700 text-sm font-medium">{item.text}</span>
                                    </div>
                                ))}
                            </div>

                            <a href="#contact" className="inline-flex items-center space-x-2 btn-primary text-white px-8 py-3.5 rounded-xl font-semibold shadow-lg">
                                <span>Meet Dr. Kalyan</span>
                                <i className="fas fa-arrow-right"></i>
                            </a>
                        </div>
                    </SlideInRight>
                </div>
            </div>
        </section>
    );
}

function ServicesSection() {
    const services = [
        { title: 'Root Canal Treatment', desc: 'Painless root canal therapy to save damaged teeth and relieve pain effectively.' },
        { title: 'Teeth Cleaning', desc: 'Professional dental cleaning to remove plaque, tartar, and prevent gum disease.' },
        { title: 'Teeth Whitening', desc: 'Advanced whitening treatments for a brighter, more confident smile.' },
        { title: 'Dental Implants', desc: 'Permanent tooth replacement solutions that look, feel, and function like natural teeth.' },
        { title: 'Smile Designing', desc: 'Custom smile makeover using veneers, bonding, and modern cosmetic techniques.' },
        { title: 'Tooth Extraction', desc: 'Safe and comfortable tooth removal including wisdom tooth extraction.' },
        { title: 'Braces & Aligners', desc: 'Traditional braces and clear aligners for perfectly aligned teeth.' },
        { title: 'Full Mouth Rehabilitation', desc: 'Complete oral restoration combining multiple treatments for optimal results.' },
    ];

    return (
        <section id="services" className="py-20 lg:py-28 bg-gradient-to-b from-gray-50 to-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <FadeInUp className="text-center mb-16">
                    <div className="inline-flex items-center space-x-2 bg-primary/5 rounded-full px-4 py-2 mb-4">
                        <div className="w-6 h-1 bg-primary rounded-full"></div>
                        <span className="text-primary text-sm font-semibold">Our Services</span>
                    </div>
                    <h2 className="font-poppins text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                        Treatments &{' '}
                        <span className="gradient-text">Services</span>
                    </h2>
                    <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                        Comprehensive dental care with advanced technology and gentle, professional treatment.
                    </p>
                </FadeInUp>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {services.map((service, i) => (
                        <ScaleIn key={i} delay={i * 0.08}>
                            <div className="card-hover bg-white rounded-2xl p-6 shadow-sm border border-gray-100 h-full group cursor-pointer">
                                <h3 className="font-poppins font-bold text-lg text-gray-800 mb-3">{service.title}</h3>
                                <p className="text-gray-500 text-sm leading-relaxed mb-4">{service.desc}</p>
                                <div className="flex items-center text-primary text-sm font-semibold group-hover:translate-x-1 transition-transform">
                                    <span>Learn More</span>
                                    <i className="fas fa-arrow-right ml-2 text-xs"></i>
                                </div>
                            </div>
                        </ScaleIn>
                    ))}
                </div>
            </div>
        </section>
    );
}

function WhyChooseSection() {
    const reasons = [
        { icon: 'fa-user-doctor', title: 'Experienced Dental Surgeon', desc: 'Dr. Kalyan brings expertise and dedication to every patient visit.' },
        { icon: 'fa-microscope', title: 'Modern Equipment', desc: 'State-of-the-art dental technology for accurate diagnoses and treatments.' },
        { icon: 'fa-shield-halved', title: 'Hygienic Clinic', desc: 'Strict sterilization protocols ensuring the highest standards of cleanliness.' },
        { icon: 'fa-indian-rupee-sign', title: 'Affordable Pricing', desc: 'Quality dental care at transparent and competitive prices.' },
        { icon: 'fa-hand-holding-heart', title: 'Patient-Friendly Staff', desc: 'Compassionate team dedicated to making your visit comfortable and stress-free.' },
        { icon: 'fa-microchip', title: 'Advanced Treatments', desc: 'Latest techniques and procedures for best possible outcomes.' },
    ];

    return (
        <section className="py-20 lg:py-28 bg-gradient-to-br from-[#004d6d] via-[#0077B6] to-[#0d7377] relative overflow-hidden">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2"></div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <FadeInUp className="text-center mb-16">
                    <div className="inline-flex items-center space-x-2 bg-white/10 rounded-full px-4 py-2 mb-4">
                        <div className="w-6 h-1 bg-accent rounded-full"></div>
                        <span className="text-accent text-sm font-semibold">Why Us</span>
                    </div>
                    <h2 className="font-poppins text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
                        Why Choose{' '}
                        <span className="text-accent">Kalyaan Dental</span>
                    </h2>
                    <p className="text-white/70 text-lg max-w-2xl mx-auto">
                        We are committed to providing exceptional dental care with a focus on patient comfort and satisfaction.
                    </p>
                </FadeInUp>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {reasons.map((reason, i) => (
                        <FadeInUp key={i} delay={i * 0.1}>
                            <div className="why-card bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/15 transition-all duration-300 group">
                                <div className="why-icon w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mb-5">
                                    <i className={`fas ${reason.icon} text-accent text-2xl`}></i>
                                </div>
                                <h3 className="font-poppins font-bold text-lg text-white mb-3">{reason.title}</h3>
                                <p className="text-white/60 text-sm leading-relaxed">{reason.desc}</p>
                            </div>
                        </FadeInUp>
                    ))}
                </div>
            </div>
        </section>
    );
}

function TestimonialsSection() {
    const testimonials = [
        { name: 'Ravi Kumar', text: 'Good service, good doctor, good staff. The clinic is very clean and well-maintained. Highly recommend for anyone looking for quality dental care in Guntur.', rating: 5, avatar: 'RK', color: 'from-blue-400 to-blue-600' },
        { name: 'Lakshmi Devi', text: 'The way he listens, treats, and respects customers is truly commendable. Dr. Kalyan takes time to explain everything and makes sure you are comfortable throughout.', rating: 5, avatar: 'LD', color: 'from-purple-400 to-purple-600' },
        { name: 'Prasad Reddy', text: 'Great explanation before surgery and excellent treatment. The entire process was smooth and painless. Very professional team.', rating: 5, avatar: 'PR', color: 'from-teal-400 to-teal-600' },
        { name: 'Sneha Rao', text: 'Outstanding root canal and front tooth correction. I was nervous but Dr. Kalyan made me feel at ease. My smile looks amazing now!', rating: 5, avatar: 'SR', color: 'from-pink-400 to-pink-600' },
    ];

    return (
        <section id="reviews" className="py-20 lg:py-28 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <FadeInUp className="text-center mb-16">
                    <div className="inline-flex items-center space-x-2 bg-primary/5 rounded-full px-4 py-2 mb-4">
                        <div className="w-6 h-1 bg-primary rounded-full"></div>
                        <span className="text-primary text-sm font-semibold">Testimonials</span>
                    </div>
                    <h2 className="font-poppins text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                        Patient{' '}
                        <span className="gradient-text">Reviews</span>
                    </h2>
                    <div className="flex items-center justify-center space-x-2 mb-4">
                        <div className="flex space-x-1">
                            {[...Array(5)].map((_, i) => (
                                <i key={i} className="fas fa-star text-yellow-400 text-lg"></i>
                            ))}
                        </div>
                        <span className="font-bold text-gray-800">5.0</span>
                        <span className="text-gray-500">• 51+ Reviews</span>
                    </div>
                </FadeInUp>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {testimonials.map((t, i) => (
                        <FadeInUp key={i} delay={i * 0.1}>
                            <div className="testimonial-card rounded-2xl p-6 border border-gray-100 shadow-sm h-full flex flex-col">
                                <div className="flex space-x-1 mb-4">
                                    {[...Array(t.rating)].map((_, j) => (
                                        <i key={j} className="fas fa-star text-yellow-400 text-sm"></i>
                                    ))}
                                </div>
                                <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-1">
                                    "{t.text}"
                                </p>
                                <div className="flex items-center space-x-3 pt-4 border-t border-gray-100">
                                    <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white text-sm font-bold`}>
                                        {t.avatar}
                                    </div>
                                    <div>
                                        <div className="font-semibold text-gray-800 text-sm">{t.name}</div>
                                        <div className="text-xs text-gray-500">Verified Patient</div>
                                    </div>
                                </div>
                            </div>
                        </FadeInUp>
                    ))}
                </div>
            </div>
        </section>
    );
}

function GallerySection() {
    const galleryItems = [
        { title: 'Clinic Interior', icon: 'fa-building', gradient: 'from-primary to-secondary' },
        { title: 'Dental Equipment', icon: 'fa-microscope', gradient: 'from-teal-500 to-cyan-500' },
        { title: 'Patient Treatment', icon: 'fa-user-doctor', gradient: 'from-purple-500 to-indigo-500' },
        { title: 'Reception Area', icon: 'fa-couch', gradient: 'from-orange-400 to-pink-500' },
        { title: 'Sterilization Room', icon: 'fa-shield-halved', gradient: 'from-green-500 to-teal-500' },
        { title: 'Consultation Room', icon: 'fa-stethoscope', gradient: 'from-blue-400 to-blue-600' },
    ];

    return (
        <section id="gallery" className="py-20 lg:py-28 bg-gradient-to-b from-gray-50 to-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <FadeInUp className="text-center mb-16">
                    <div className="inline-flex items-center space-x-2 bg-primary/5 rounded-full px-4 py-2 mb-4">
                        <div className="w-6 h-1 bg-primary rounded-full"></div>
                        <span className="text-primary text-sm font-semibold">Gallery</span>
                    </div>
                    <h2 className="font-poppins text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                        Our{' '}
                        <span className="gradient-text">Clinic</span>
                    </h2>
                    <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                        Take a virtual tour of our modern, hygienic, and comfortable dental clinic.
                    </p>
                </FadeInUp>

                <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
                    {galleryItems.map((item, i) => (
                        <ScaleIn key={i} delay={i * 0.08}>
                            <div className={`gallery-item relative group cursor-pointer bg-gradient-to-br ${item.gradient} rounded-2xl overflow-hidden ${
                                i === 0 ? 'aspect-square min-h-[300px]' : i === 5 ? 'aspect-[2/1]' : 'aspect-square'
                            }`}>
                                <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                                    <i className={`fas ${item.icon} text-4xl lg:text-5xl mb-4 opacity-30 group-hover:opacity-50 transition-opacity group-hover:scale-110 duration-500`}></i>
                                    <h4 className="font-poppins font-bold text-lg text-center px-4 group-hover:scale-105 transition-transform">{item.title}</h4>
                                </div>
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors"></div>
                                <div className="absolute bottom-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
                                    <i className="fas fa-expand text-white text-sm"></i>
                                </div>
                            </div>
                        </ScaleIn>
                    ))}
                </div>
            </div>
        </section>
    );
}

function ContactSection() {
    const [formData, setFormData] = useState({
        name: '', phone: '', treatment: '', message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [bookingStatus, setBookingStatus] = useState('');

    const handleChange = (e) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setBookingStatus('');

        const whatsappMessage = encodeURIComponent([
            'New appointment request from Kalyaan Dental website:',
            `Name: ${formData.name}`,
            `Phone: ${formData.phone}`,
            `Treatment Required: ${formData.treatment || 'Not selected'}`,
            `Message: ${formData.message || 'No message added'}`,
        ].join('\n'));

        const whatsappUrl = `https://wa.me/917672017107?text=${whatsappMessage}`;
        window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
        setFormData({ name: '', phone: '', treatment: '', message: '' });
        setBookingStatus('Your appointment is booked');
        setIsSubmitting(false);
    };

    const contactInfo = [
        { icon: 'fa-location-dot', title: 'Visit Us', lines: ['1st Floor, Siva Reddy Palem,', 'Mahatma Gandhi Inner Ring Road,', 'Next to Vijay Digital, 1 Phase,', 'Reddypalem, Guntur, AP – 522034'] },
        { icon: 'fa-phone', title: 'Call Us', lines: ['+91 76720 17107', 'Open Daily, 9 AM – 9 PM'] },
        { icon: 'fa-clock', title: 'Working Hours', lines: ['Open Daily', '9:00 AM – 9:00 PM'] },
    ];

    return (
        <section id="contact" className="py-20 lg:py-28 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <FadeInUp className="text-center mb-16">
                    <div className="inline-flex items-center space-x-2 bg-primary/5 rounded-full px-4 py-2 mb-4">
                        <div className="w-6 h-1 bg-primary rounded-full"></div>
                        <span className="text-primary text-sm font-semibold">Contact Us</span>
                    </div>
                    <h2 className="font-poppins text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                        Get In{' '}
                        <span className="gradient-text">Touch</span>
                    </h2>
                    <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                        Book your appointment today and take the first step towards a healthier, brighter smile.
                    </p>
                </FadeInUp>

                <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
                    <div className="lg:col-span-2 space-y-6">
                        {contactInfo.map((info, i) => (
                            <FadeInUp key={i} delay={i * 0.1}>
                                <div className="flex items-start space-x-4 bg-gray-50 rounded-2xl p-5 border border-gray-100">
                                    <div className="w-12 h-12 gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
                                        <i className={`fas ${info.icon} text-white`}></i>
                                    </div>
                                    <div>
                                        <h4 className="font-poppins font-bold text-gray-800 mb-1">{info.title}</h4>
                                        {info.lines.map((line, j) => (
                                            <p key={j} className="text-gray-500 text-sm">{line}</p>
                                        ))}
                                    </div>
                                </div>
                            </FadeInUp>
                        ))}

                        <FadeInUp delay={0.3}>
                            <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl p-5 border border-primary/10">
                                <div className="flex items-center space-x-3 mb-3">
                                    <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                                        <i className="fab fa-whatsapp text-white text-lg"></i>
                                    </div>
                                    <div>
                                        <div className="font-semibold text-gray-800 text-sm">WhatsApp Us</div>
                                        <div className="text-xs text-gray-500">Quick responses guaranteed</div>
                                    </div>
                                </div>
                                <a
                                    href="https://wa.me/917672017107?text=Hi%20Kalyaan%20Dental%2C%20I%20would%20like%20to%20book%20an%20appointment."
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="block w-full text-center bg-green-500 text-white py-3 rounded-xl font-semibold hover:bg-green-600 transition-colors"
                                >
                                    <i className="fab fa-whatsapp mr-2"></i>Chat on WhatsApp
                                </a>
                            </div>
                        </FadeInUp>
                    </div>

                    <div className="lg:col-span-3">
                        <FadeInUp delay={0.2}>
                            <div className="bg-gray-50 rounded-3xl p-8 border border-gray-100">
                                <h3 className="font-poppins font-bold text-xl text-gray-800 mb-6">Book an Appointment</h3>
                                <form onSubmit={handleSubmit} className="space-y-5">
                                    <div className="grid sm:grid-cols-2 gap-5">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                                            <input
                                                type="text"
                                                name="name"
                                                required
                                                value={formData.name}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3 bg-white rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
                                                placeholder="Your name"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                                            <input
                                                type="tel"
                                                name="phone"
                                                required
                                                value={formData.phone}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3 bg-white rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
                                                placeholder="+91 XXXXX XXXXX"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Treatment Required</label>
                                        <select name="treatment" value={formData.treatment} onChange={handleChange} className="w-full px-4 py-3 bg-white rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm text-gray-600">
                                            <option value="">Select treatment</option>
                                            <option value="Root Canal Treatment">Root Canal Treatment</option>
                                            <option value="Teeth Cleaning">Teeth Cleaning</option>
                                            <option value="Teeth Whitening">Teeth Whitening</option>
                                            <option value="Dental Implants">Dental Implants</option>
                                            <option value="Smile Designing">Smile Designing</option>
                                            <option value="Tooth Extraction">Tooth Extraction</option>
                                            <option value="Braces & Aligners">Braces & Aligners</option>
                                            <option value="Full Mouth Rehabilitation">Full Mouth Rehabilitation</option>
                                            <option value="General Check-up">General Check-up</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                                        <textarea
                                            name="message"
                                            rows={3}
                                            value={formData.message}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 bg-white rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm resize-none"
                                            placeholder="Describe your dental concern..."
                                        ></textarea>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={handleSubmit}
                                        disabled={isSubmitting}
                                        className="w-full btn-primary text-white py-4 rounded-xl font-bold text-lg shadow-lg disabled:opacity-70 flex items-center justify-center space-x-2"
                                    >
                                        {isSubmitting ? (
                                            <>
                                                <i className="fas fa-spinner fa-spin"></i>
                                                <span>Sending...</span>
                                            </>
                                        ) : (
                                            <>
                                                <i className="fas fa-paper-plane"></i>
                                                <span>Book Appointment</span>
                                            </>
                                        )}
                                    </button>
                                    {bookingStatus ? (
                                        <p className="text-sm font-semibold text-green-600 text-center mt-3">
                                            {bookingStatus}
                                        </p>
                                    ) : null}
                                </form>
                            </div>
                        </FadeInUp>
                    </div>
                </div>

                <FadeInUp className="mt-12">
                    <div className="rounded-3xl overflow-hidden shadow-xl border border-gray-100">
                        <div className="bg-white px-5 py-4 border-b border-gray-100 flex items-start justify-between gap-4">
                            <div>
                                <h3 className="font-poppins font-bold text-gray-900 text-lg">Kalyaan Dental</h3>
                                <p className="text-sm text-gray-500">1st Floor, Siva Reddy Palem, Mahatma Gandhi Inner Ring Road, Next to Vijay Digital, Reddypalem, Guntur</p>
                            </div>
                            <a
                                href="https://www.google.com/maps/dir/?api=1&destination=16.3290885,80.4474075"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-xl text-sm font-semibold shadow-lg hover:bg-primary-dark transition-colors"
                                title="Get directions"
                            >
                                <i className="fas fa-directions"></i>
                                Directions
                            </a>
                        </div>
                        <iframe
                            src="https://maps.google.com/maps?q=16.3290885,80.4474075&z=15&output=embed"
                            width="100%"
                            height="400"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Kalyaan Dental Location"
                        ></iframe>
                    </div>
                </FadeInUp>
            </div>
        </section>
    );
}

function CTASection() {
    return (
        <section className="py-16 bg-gradient-to-r from-primary via-secondary to-teal-500 relative overflow-hidden">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/5 rounded-full"></div>
                <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-white/5 rounded-full"></div>
            </div>
            <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
                <FadeInUp>
                    <h2 className="font-poppins text-3xl sm:text-4xl font-bold text-white mb-4">
                        Ready for Your Perfect Smile?
                    </h2>
                    <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
                        Schedule your appointment today and let Dr. Kalyan help you achieve the smile you deserve.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <a href="#contact" className="w-full sm:w-auto bg-white text-primary font-bold px-8 py-4 rounded-2xl shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1">
                            <i className="fas fa-calendar-check mr-2"></i>Book Appointment
                        </a>
                        <a href="https://wa.me/917672017107" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto bg-green-500 text-white font-bold px-8 py-4 rounded-2xl shadow-xl hover:bg-green-600 transition-all hover:-translate-y-1">
                            <i className="fab fa-whatsapp mr-2"></i>WhatsApp Us
                        </a>
                    </div>
                </FadeInUp>
            </div>
        </section>
    );
}

function Footer() {
    const quickLinks = [
        { name: 'Home', href: '#home' },
        { name: 'About Us', href: '#about' },
        { name: 'Treatments', href: '#services' },
        { name: 'Reviews', href: '#reviews' },
        { name: 'Gallery', href: '#gallery' },
        { name: 'Contact', href: '#contact' },
    ];

    const treatments = [
        'Root Canal Treatment',
        'Teeth Cleaning',
        'Teeth Whitening',
        'Dental Implants',
        'Smile Designing',
        'Braces & Aligners',
    ];

    const scrollTo = (href) => {
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <footer className="bg-gray-900 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
                    <div>
                        <div className="flex items-center space-x-3 mb-5">
                            <div className="w-10 h-10 rounded-[20%] flex items-center justify-center overflow-hidden bg-transparent">
                                <img src="/logo.png" alt="Kalyaan Dental logo" className="w-full h-full object-contain p-1" />
                            </div>
                            <div>
                                <span className="font-poppins font-bold text-xl text-white">Kalyaan</span>
                                <span className="font-poppins font-bold text-xl text-accent ml-1">Dental</span>
                            </div>
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed mb-5">
                            Advanced dental care with modern technology and patient-friendly treatment in Guntur, Andhra Pradesh.
                        </p>
                        <div className="flex items-center space-x-3">
                            <a href="https://wa.me/917672017107" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-green-600/20 rounded-xl flex items-center justify-center text-green-400 hover:bg-green-600 hover:text-white transition-all">
                                <i className="fab fa-whatsapp"></i>
                            </a>
                            <a href="#" className="w-10 h-10 bg-blue-600/20 rounded-xl flex items-center justify-center text-blue-400 hover:bg-blue-600 hover:text-white transition-all">
                                <i className="fab fa-facebook-f"></i>
                            </a>
                            <a href="#" className="w-10 h-10 bg-pink-600/20 rounded-xl flex items-center justify-center text-pink-400 hover:bg-pink-600 hover:text-white transition-all">
                                <i className="fab fa-instagram"></i>
                            </a>
                            <a href="#" className="w-10 h-10 bg-red-600/20 rounded-xl flex items-center justify-center text-red-400 hover:bg-red-600 hover:text-white transition-all">
                                <i className="fab fa-youtube"></i>
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-poppins font-bold text-white mb-5">Quick Links</h4>
                        <ul className="space-y-3">
                            {quickLinks.map((link) => (
                                <li key={link.name}>
                                    <a
                                        href={link.href}
                                        onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
                                        className="text-gray-400 hover:text-accent text-sm transition-colors flex items-center space-x-2 group"
                                    >
                                        <i className="fas fa-chevron-right text-xs text-primary group-hover:translate-x-1 transition-transform"></i>
                                        <span>{link.name}</span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-poppins font-bold text-white mb-5">Treatments</h4>
                        <ul className="space-y-3">
                            {treatments.map((t) => (
                                <li key={t}>
                                    <a href="#services" onClick={(e) => { e.preventDefault(); scrollTo('#services'); }} className="text-gray-400 hover:text-accent text-sm transition-colors flex items-center space-x-2 group">
                                        <i className="fas fa-chevron-right text-xs text-primary group-hover:translate-x-1 transition-transform"></i>
                                        <span>{t}</span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-poppins font-bold text-white mb-5">Contact Info</h4>
                        <div className="space-y-4">
                            <div className="flex items-start space-x-3">
                                <i className="fas fa-location-dot text-primary mt-1"></i>
                                <p className="text-gray-400 text-sm">1st Floor, Siva Reddy Palem, MG Inner Ring Road, Reddypalem, Guntur, AP – 522034</p>
                            </div>
                            <div className="flex items-center space-x-3">
                                <i className="fas fa-phone text-primary"></i>
                                <a href="tel:+917672017107" className="text-gray-400 text-sm hover:text-accent transition-colors">+91 76720 17107</a>
                            </div>
                            <div className="flex items-center space-x-3">
                                <i className="fas fa-clock text-primary"></i>
                                <p className="text-gray-400 text-sm">Open Daily: 9 AM – 9 PM</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8">
                    <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
                        <p className="text-gray-500 text-sm">
                            &copy; {new Date().getFullYear()} Kalyaan Dental. All rights reserved.
                        </p>
                        <p className="text-gray-600 text-xs">
                            Designed with <i className="fas fa-heart text-red-500"></i> for healthy smiles
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}

function FloatingButtons() {
    return (
        <>
            <a
                href="https://wa.me/917672017107?text=Hi%20Kalyaan%20Dental%2C%20I%20would%20like%20to%20book%20an%20appointment."
                target="_blank"
                rel="noopener noreferrer"
                className="whatsapp-float"
                title="Chat on WhatsApp"
            >
                <div className="absolute inset-0 rounded-full bg-green-500 pulse-ring"></div>
                <i className="fab fa-whatsapp text-white text-2xl relative z-10"></i>
            </a>
            <a
                href="tel:+917672017107"
                className="call-float"
                title="Call Now"
            >
                <i className="fas fa-phone text-white text-lg relative z-10"></i>
            </a>
        </>
    );
}

function ScrollToTop() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const toggleVisibility = () => setVisible(window.scrollY > 500);
        window.addEventListener('scroll', toggleVisibility);
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    return visible ? (
        <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-24 right-6 z-50 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full shadow-lg border border-gray-200 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all duration-300"
        >
            <i className="fas fa-arrow-up"></i>
        </button>
    ) : null;
}

function LoadingScreen({ onComplete }) {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(timer);
                    setTimeout(onComplete, 300);
                    return 100;
                }
                return prev + 5;
            });
        }, 40);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="fixed inset-0 z-[9999] bg-white flex flex-col items-center justify-center">
            <div className="w-16 h-16 rounded-[20%] flex items-center justify-center overflow-hidden mb-6 animate-bounce bg-transparent">
                <img src="/logo.png" alt="Kalyaan Dental logo" className="w-full h-full object-contain p-2" />
            </div>
            <h2 className="font-poppins font-bold text-2xl text-gray-800 mb-2">Kalyaan Dental</h2>
            <p className="text-gray-500 text-sm mb-8">Loading your smile...</p>
            <div className="w-48 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                <div
                    className="h-full gradient-primary rounded-full transition-all duration-100"
                    style={{ width: `${progress}%` }}
                ></div>
            </div>
        </div>
    );
}

function App() {
    const [loading, setLoading] = useState(true);

    return (
        <>
            {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
            <div className={`transition-opacity duration-500 ${loading ? 'opacity-0' : 'opacity-100'}`}>
                <Navbar />
                <HeroSection />
                <AboutSection />
                <ServicesSection />
                <WhyChooseSection />
                <TestimonialsSection />
                <GallerySection />
                <CTASection />
                <ContactSection />
                <Footer />
                <FloatingButtons />
                <ScrollToTop />
            </div>
        </>
    );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
