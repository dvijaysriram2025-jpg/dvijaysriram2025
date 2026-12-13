let navbar = document.querySelector('.header .navbar');
document.querySelector('#menu-btn').onclick = () =>{
    navbar.classList.add('active');
}
document.querySelector('#nav-close').onclick = () =>{
    navbar.classList.remove('active');
}


//----------- Toggle Search Form Updated----------------//
const searchBtn = document.getElementById('search-btn');
const closeSearch = document.getElementById('close-search');
const searchForm = document.querySelector('.search-form');

searchBtn.addEventListener('click', () => {
    searchForm.classList.add('active');
});

closeSearch.addEventListener('click', () => {
    searchForm.classList.remove('active');
});

window.onscroll=()=>{
    navbar.classList.remove('active');
    if(window.scrollY>0){
        document.querySelector('.header').classList.add('active');
    }else{
        document.querySelector('.header').classList.remove('active');
    }
};
window.onload=()=>{
    if(window.scrollY>0){
        document.querySelector('.header').classList.add('active');
    }else{
        document.querySelector('.header').classList.remove('active');
    }
    updateSeasonalBanner();
};

function updateSeasonalBanner() {
    const banner = document.getElementById('seasonal-banner');
    if (!banner) return;

    const title = document.getElementById('seasonal-banner-title');
    const text = document.getElementById('seasonal-banner-text');
    const month = new Date().getMonth() + 1;

    let notice = {
        title: 'South India Temple & Heritage Season',
        text: 'View our temple tours, heritage trips, and seasonal family packages.',
        link: '#more-packages'
    };

    if (month >= 11 || month <= 1) {
        notice = {
            title: 'Sabarimala Season Is Active',
            text: 'Click to view the Sabarimala Ayyappa pilgrimage route and package.',
            link: '#sabarimala'
        };
    } else if (month >= 3 && month <= 5) {
        notice = {
            title: 'Summer Hill Station Season',
            text: 'Explore our Ooty, Kodaikanal, Coorg, and Chikmagalur tour packages.',
            link: '#more-packages'
        };
    } else if (month >= 6 && month <= 9) {
        notice = {
            title: 'Monsoon Kerala Season',
            text: 'Discover Kerala backwaters, houseboats, Munnar, and Vagamon trips.',
            link: '#packages'
        };
    }

    banner.href = notice.link;
    title.textContent = notice.title;
    text.textContent = notice.text;
}

updateSeasonalBanner();

