document.addEventListener('DOMContentLoaded', () => {


    const menuItems = [
        { id: 1, name: "24 inch Tv", price: "₹4,999", description: "Perfect for compact spaces - smart viewing made simple.", image: "./tv/8.jpg", category: "coffee" },
        { id: 2, name: "32 inch Tv", price: "₹6,999", description: "HD clarity, sleek design - ideal for every room.", image: "./tv/2.jpg", category: "coffee" },
        { id: 3, name: "32 inch Android Tv", price: "₹8,999", description: "Smart entertainment starts here - stream it all in style.", image: "./tv/3.jpg", category: "coffee" },
        { id: 4, name: "40 inch Android Tv", price: "₹12,499", description: "Bigger screen, bolder picture - elevate your movie nights.", image: "./tv/4.jpg", category: "snacks" },
        { id: 5, name: "43 inch Android Tv", price: "₹14,999", description: "Cinematic experience meets modern style.", image: "./tv/7.jpg", category: "snacks" },
        { id: 6, name: "43 inch Android Voice Tv", price: "₹16,999", description: "Talk to your TV - control everything hands-free!", image: "./tv/6.jpg", category: "desserts" },
        { id: 7, name: "50 inch Android Tv", price: "₹19,999", description: "Experience entertainment on a grand scale.", image: "./tv/5.jpg", category: "desserts" },
        { id: 8, name: "55 inch Android Tv", price: "₹24,999", description: "Ultimate home theatre with stunning visuals.", image: "./tv/1.jpg", category: "snacks" },
    ];

    const menuGrid = document.getElementById('menu-grid');
    const filterButtons = document.querySelectorAll('.btn-filter');
    const specialsContainer = document.getElementById('specials-container');


    function displayMenuItems(items) {
        menuGrid.innerHTML = items.map(item => `
            <div class="menu-card">
                <img src="${item.image}" alt="${item.name}">
                <div class="card-content">
                    <h3>${item.name} <span>${item.price}</span></h3>
                    <p>${item.description}</p>
                </div>
            </div>
        `).join('');
    }


    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            document.querySelector('.btn-filter.active').classList.remove('active');
            button.classList.add('active');

            const category = button.dataset.category;
            const filteredItems = category === 'all' 
                ? menuItems 
                : menuItems.filter(item => item.category === category);
            displayMenuItems(filteredItems);
        });
    });


    function displaySpecials() {
        const shuffled = [...menuItems].sort(() => 0.5 - Math.random());
        const specials = [
    { name: "24 inch TV", price: "₹7,999", description: "3-in-1 Home Entertainment Combo - Wall Mount + 5.1 Home Theater +  Stabilizer.", image: "./tv/t1.jpg" },
    { name: "32 inch Android TV", price: "₹11,999", description: "Watch, Listen, and Enjoy Without Limits!", image: "./tv/t2.jpg" },
    { name: "40 inch Android TV", price: "₹14,999", description: "Tv + The Ultimate 3-in-1 Combo!", image: "./tv/t3.jpg" },
    { name: "43 inch Android TV", price: "₹16,999", description: "Save More, Enjoy More! Complete TV Combo Offer-TV + 5.1 Home Theater + Wall Mount + Stabilizer!", image: "./tv/1.jpg" }
];

        specialsContainer.innerHTML = specials.map(item => `
            <div class="special-card">
                <img src="${item.image}" alt="${item.name}">
                <div class="card-content">
                    <h3>${item.name} <span>${item.price}</span></h3>
                    <p>${item.description}</p>
                </div>
            </div>
        `).join('');
    }


    const bookingForm = document.getElementById('booking-form');
    const formMessage = document.getElementById('form-message');

    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('name').value;
        if (name.trim() === '') {
            formMessage.textContent = 'Please fill out all fields.';
            formMessage.style.color = 'red';
            return;
        }

        formMessage.textContent = `Thank you, ${name}! Your table is booked. We'll send a confirmation email.`;
        formMessage.style.color = 'green';
        bookingForm.reset();
        setTimeout(() => formMessage.textContent = '', 5000);
    });
    

    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 50);
    });


    const hamburger = document.querySelector('.hamburger');
    const navbar = document.querySelector('.navbar');
    hamburger.addEventListener('click', () => {
        navbar.classList.toggle('active');
    });


    const themeToggle = document.querySelector('.theme-toggle');
    const currentTheme = localStorage.getItem('theme');

    if (currentTheme) {
        document.documentElement.setAttribute('data-theme', currentTheme);
    }

    themeToggle.addEventListener('click', () => {
        let theme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
    });
    

    const revealElements = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach(el => observer.observe(el));


    // --- Initial Page Load Calls ---
    displayMenuItems(menuItems);
    displaySpecials();
});
