document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const mobileMenu = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('.nav-menu');

    mobileMenu.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // 2. Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(5, 5, 8, 0.98)';
            navbar.style.padding = '15px 0';
            navbar.style.boxShadow = '0 10px 30px rgba(0,0,0,0.8)';
        } else {
            navbar.style.background = 'rgba(10, 10, 12, 0.8)';
            navbar.style.padding = '20px 0';
            navbar.style.boxShadow = 'none';
        }
    });

    // 3. Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // 4. Count-Up Animation for Stats
    const counters = document.querySelectorAll('.count-up');
    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const endVal = parseInt(target.getAttribute('data-target'));
                let currentVal = 0;
                // Add + string if the end val is large
                const suffix = target.getAttribute('data-target') > 100 ? '+' : '';
                
                const increment = Math.ceil(endVal / 50); // Divide to control speed
                const timer = setInterval(() => {
                    currentVal += increment;
                    if(currentVal >= endVal) {
                        currentVal = endVal;
                        clearInterval(timer);
                    }
                    target.innerText = currentVal.toLocaleString() + suffix;
                }, 40);
                observer.unobserve(target);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => counterObserver.observe(counter));

    // 5. Inject 30 Premium Feedbacks into Marquee Carousel
    const feedbacks = [
        {name:"Rohan Sharma", loc:"Delhi, India", visa:"Canada Work Permit", msg:"ASB Consultant made my dream of working in Canada a reality. Their team handled everything flawlessly.", img:"https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop"},
        {name:"Priya Patel", loc:"Mumbai, India", visa:"US B1/B2 Visa", msg:"After two rejections, ASB structured my profile flawlessly. The mock interviews were top-notch.", img:"https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop"},
        {name:"Bikash Thapa", loc:"Kathmandu, Nepal", visa:"AU Skilled Visa", msg:"I was completely lost regarding the Australian skills assessment. The consultants guided me step by step.", img:"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop"},
        {name:"Anil Kapoor", loc:"Punjab, India", visa:"UK Tier 2 Visa", msg:"Got my UK sponsorship visa sorted in just 3 weeks! Tremendous support 24/7.", img:"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop"},
        {name:"Sunita Karki", loc:"Pokhara, Nepal", visa:"Canada Express Entry", msg:"I honestly didn't think I had enough points, but ASB found excellent pathways for me.", img:"https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop"},
        {name:"Ravi Desai", loc:"Gujarat, India", visa:"New Zealand Work Permit", msg:"Extremely professional! Never had such a transparent visa tracking process.", img:"https://images.unsplash.com/photo-1552058544-e2eb87c671dd?w=150&h=150&fit=crop"},
        {name:"Deepa Singh", loc:"Bangalore, India", visa:"Schengen Tourist", msg:"The documentation was so perfect that I got a 5-year multiple entry visa instead of months. WOW!", img:"https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop"},
        {name:"Nabin Shrestha", loc:"Lalitpur, Nepal", visa:"USA H1-B Visa", msg:"ASB connected me with legit USA employers. The H1-B filing process was smooth.", img:"https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop"},
        {name:"Sneha Reddy", loc:"Hyderabad, India", visa:"Canada Student Visa", msg:"From application to visa stamping, their premium consultancy is unmatched in Dubai.", img:"https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop"},
        {name:"Rahul Verma", loc:"Chandigarh, India", visa:"Australia PR 189", msg:"My PR subclass 189 was granted. The journey was long but ASB stood by me completely.", img:"https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop"},
        {name:"Pooja Joshi", loc:"Dehradun, India", visa:"UK Study Visa", msg:"Outstanding service! Got my visa earlier than expected.", img:"https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&h=150&fit=crop"},
        {name:"Prashant Magar", loc:"Chitwan, Nepal", visa:"Canada LMIA", msg:"Thanks to ASB for my exact job placement in Toronto. You guys are the best.", img:"https://images.unsplash.com/photo-1507081323647-4d250478b919?w=150&h=150&fit=crop"},
        {name:"Mohit Rana", loc:"Kanpur, India", visa:"Poland Work Visa", msg:"Very fast processing for Schengen work permits. Fully genuine service.", img:"https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?w=150&h=150&fit=crop"},
        {name:"Sita Rai", loc:"Dharan, Nepal", visa:"US F1 Student", msg:"Mock interviews prepared me for everything. Passed on the first try.", img:"https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=150&h=150&fit=crop"},
        {name:"Karan Mehta", loc:"Surat, India", visa:"Business Visa UK", msg:"They handle high-profile cases with sheer excellence and confidentiality.", img:"https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=150&h=150&fit=crop"},
        {name:"Bishal Gurung", loc:"Kathmandu, Nepal", visa:"Aus Subclass 482", msg:"Got sponsored via their network. Now working in Melbourne safely.", img:"https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150&h=150&fit=crop"},
        {name:"Nikita Agarwal", loc:"Kolkata, India", visa:"Schengen Visa", msg:"Applied for France, everything was flawless.", img:"https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&h=150&fit=crop"},
        {name:"Aman Singh", loc:"Lucknow, India", visa:"Canada Work Permit", msg:"100% transparent tracking. I could see my visa status live on their portal.", img:"https://images.unsplash.com/photo-1463453091185-61582044d556?w=150&h=150&fit=crop"},
        {name:"Rina Tamang", loc:"Bhaktapur, Nepal", visa:"UK Care Worker Visa", msg:"ASB is the only place I trust. Totally authentic and helpful staff.", img:"https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop"},
        {name:"Sanjay Bhatia", loc:"New Delhi, India", visa:"US B1/B2 Visa", msg:"Secured a 10-year visa easily. Their profile building is legendary.", img:"https://images.unsplash.com/photo-1504257432389-523431e11211?w=150&h=150&fit=crop"},
        // Add more varied comments
        {name:"Arun Kumar", loc:"Chennai, India", visa:"Aus Student Visa", msg:"Fastest turnaround time ever. Top consultants in the market.", img:"https://images.unsplash.com/photo-1558222218-b7b54eede3f3?w=150&h=150&fit=crop"},
        {name:"Dipendra Shah", loc:"Birgunj, Nepal", visa:"Canada Open Work Permit", msg:"My spouse visa got approved with their meticulous documentation.", img:"https://images.unsplash.com/photo-1485206412256-701ccc5b93ca?w=150&h=150&fit=crop"},
        {name:"Manoj Tiwari", loc:"Jaipur, India", visa:"New Zealand Visa", msg:"Very clear with the fees, no hidden charges. Genuine processing.", img:"https://images.unsplash.com/photo-1456327102063-fb5054efe647?w=150&h=150&fit=crop"},
        {name:"Neha Sharma", loc:"Pune, India", visa:"UK Innovator Visa", msg:"Helped me set up my business plan for the UK. Elite tier consultancy.", img:"https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&h=150&fit=crop"},
        {name:"Sujeev K", loc:"Kerala, India", visa:"Dubai Golden Visa", msg:"As an investor, I needed premium support. ASB delivered flawlessly.", img:"https://images.unsplash.com/photo-1556157382-97eda2d62296?w=150&h=150&fit=crop"},
        {name:"Binod C", loc:"Nepalgunj, Nepal", visa:"Malta Work Permit", msg:"Got my European work permit safely. Thank you ASB Team.", img:"https://images.unsplash.com/photo-1506803682981-6e718a9dd3ee?w=150&h=150&fit=crop"},
        {name:"Riya Kapoor", loc:"Amritsar, India", visa:"USA J1 Visa", msg:"Excellent program matching for the USA. So happy!", img:"https://images.unsplash.com/photo-1544717305-2782549b5136?w=150&h=150&fit=crop"},
        {name:"Amit Yadav", loc:"Gurgaon, India", visa:"Canada Global Talent", msg:"Expedited IT visa processed. Extremely fast and reliable.", img:"https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&h=150&fit=crop"},
        {name:"Gita Poudel", loc:"Butwal, Nepal", visa:"Aus Visitor Visa", msg:"I visited my daughter in Sydney thanks to ASB's quick application handling.", img:"https://images.unsplash.com/photo-1508280756091-9bdd7ef1f463?w=150&h=150&fit=crop"},
        {name:"Vivek S", loc:"Noida, India", visa:"Singapore E-Pass", msg:"Very smooth transition to my new job in SG. Much recommended.", img:"https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=150&h=150&fit=crop"}
    ];

    const container = document.getElementById('feedbacksContainer');
    if(container) {
        let cardsHTML = '';
        feedbacks.forEach(fb => {
             cardsHTML += `
                <div class="testi-card">
                    <div class="quote-icon">"</div>
                    <p class="feedback-text">${fb.msg}</p>
                    <div class="client-info">
                        <img src="${fb.img}" alt="${fb.name}" class="client-img" loading="lazy">
                        <div class="client-details">
                            <h4>${fb.name}</h4>
                            <span>${fb.loc} • ${fb.visa}</span>
                        </div>
                    </div>
                </div>
            `;
        });
        
        // Append twice for seamless infinite scroll
        container.innerHTML = cardsHTML + cardsHTML;
    }

    // 6. Dynamic Prime Destinations
    const destinations = [
        { name: "United States", img: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=800&auto=format&fit=crop", desc: "H1-B & Green Card" },
        { name: "Canada", img: "https://images.unsplash.com/photo-1517935706615-2717063c2225?q=80&w=800&auto=format&fit=crop", desc: "Express Entry & LMIA" },
        { name: "Schengen & UK", img: "https://images.unsplash.com/photo-1513635269975-5969336cd751?q=80&w=800&auto=format&fit=crop", desc: "Tier 2 & Tourist Visas" },
        // Fixed Australian Image (Opera house with better ID)
        { name: "Australia & NZ", img: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?q=80&w=800&auto=format&fit=crop", desc: "Work to Residence" }
    ];

    const destContainer = document.getElementById('destinationsContainer');
    if(destContainer) {
        let destHTML = '';
        destinations.forEach(d => {
            destHTML += `
                <a href="#contact" class="country-card">
                    <img src="${d.img}" alt="${d.name}">
                    <div class="country-overlay">
                        <h3>${d.name}</h3>
                        <p>${d.desc} <i class="fas fa-arrow-right"></i></p>
                    </div>
                </a>
            `;
        });
        destContainer.innerHTML = destHTML;
    }

    // 7. Render Recently Granted Visas (Local Storage + Defaults)
    const grantedVisasContainer = document.getElementById('grantedVisasContainer');
    if(grantedVisasContainer) {
        // Defaults to show if empty
        const defaultVisas = [
            { clientName: "Canada Work Permit (LMIA)", issueDate: "January 2026", passportNum: "Processed in under 45 days", image: "https://images.unsplash.com/photo-1581404178665-27a3a0e107ea?q=80&w=800&auto=format&fit=crop" },
            { clientName: "Australia Subclass 482", issueDate: "February 2026", passportNum: "Full employer sponsorship secured", image: "https://images.unsplash.com/photo-1544605481-9b7e71f4b82d?q=80&w=800&auto=format&fit=crop" },
            { clientName: "UK Standard Visit", issueDate: "March 2026", passportNum: "Approved non-invited applicant", image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=800&auto=format&fit=crop" }
        ];

        let allVisas = JSON.parse(localStorage.getItem('asb_visas') || '[]');
        let approvedVisas = allVisas.filter(v => v.status === 'Approved');

        // Mix custom approved visas with defaults (taking up to 3)
        let displayVisas = [...approvedVisas, ...defaultVisas].slice(0, 3);
        
        let visasHTML = '';
        displayVisas.forEach(v => {
            // Check if it's from local storage (has clientImage) or default
            let clientPhotoHTML = v.clientImage ? `<img src="${v.clientImage}" alt="Client Photo" style="width:40px; height:40px; border-radius:50%; object-fit:cover; border:2px solid var(--gold-primary); position:absolute; top: 15px; left: 15px; z-index: 5; box-shadow: 0 4px 10px rgba(0,0,0,0.5);">` : '';
            
            let desc = v.country ? `${v.country} - Passport: ${v.passportNum}` : v.passportNum;

            visasHTML += `
                <div class="visa-success-card">
                    <div class="stamp">GRANTED<br>2026</div>
                    <div style="position:relative;">
                        ${clientPhotoHTML}
                        <img src="${v.image}" alt="Visa Doc">
                    </div>
                    <div class="visa-success-info">
                        <h4>${v.clientName}</h4>
                        <span class="visa-year">Issued: ${v.issueDate}</span>
                        <p style="margin-top:8px;">${desc}</p>
                    </div>
                </div>
            `;
        });

        grantedVisasContainer.innerHTML = visasHTML;
    }
});
