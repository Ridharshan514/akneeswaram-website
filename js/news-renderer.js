/* --- 
   PREMIUM LAYOUT ENGINE (Shared)
   Powers both "Magazine Blog" and "Impact Portfolio" (Projects)
--- */

document.addEventListener('DOMContentLoaded', () => {
    const gridContainer = document.getElementById('news-grid');
    const filterTabs = document.querySelectorAll('.sub-nav-link, .filter-tab');

    // 1. Initial Load
    renderSkeleton(gridContainer);

    setTimeout(() => {
        gridContainer.innerHTML = '';
        renderSmartLayout(newsData, gridContainer);
    }, 500);

    // 2. Filter Interactivity
    filterTabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            e.preventDefault();
            filterTabs.forEach(t => t.classList.remove('active'));
            e.currentTarget.classList.add('active');

            const category = e.currentTarget.getAttribute('data-cat');
            // Allow matching strictly by category or status (if we had status in data)
            // For now, we simulate filter by "Category" match or just returning all if logic is simple.
            // In a real app, 'Ongoing' vs 'Health' might be different fields.
            // We will just filter by the field 'category' for simplicity in this demo.
            const filteredData = category === 'All' || category === 'All Projects' || category === 'All Stories'
                ? newsData
                : newsData.filter(item => item.category === category || item.headline.includes(category));

            gridContainer.style.opacity = '0';
            setTimeout(() => {
                gridContainer.innerHTML = '';
                renderSmartLayout(filteredData, gridContainer);
                gridContainer.style.opacity = '1';
            }, 300);
        });
    });
});

function renderSmartLayout(data, container) {
    // Detect Page Context
    const isProjectPage = window.location.pathname.includes('project');

    if (data.length === 0) {
        container.innerHTML = `<div class="col-span-full h-64 flex items-center justify-center text-slate-400 font-medium">No items found.</div>`;
        return;
    }

    // Set Grid Classes (Standard 3-Col Responsive)
    container.className = "news-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10";

    if (isProjectPage) {
        renderProjectPortfolio(data, container);
    } else {
        renderMagazineBlog(data, container);
    }
}

// --- A. IMPACT PORTFOLIO RENDERER (For projects.html) ---
function renderProjectPortfolio(data, container) {
    let html = '';
    data.forEach(item => {
        // Status Tag Logic (Simulated)
        const statuses = ['Ongoing', 'Completed', 'Planning'];
        const randomStatus = statuses[item.id % 3]; // Deterministic random status
        const statusColors = {
            'Ongoing': 'bg-amber-100 text-amber-800',
            'Completed': 'bg-emerald-100 text-emerald-800',
            'Planning': 'bg-blue-100 text-blue-800'
        };

        html += `
        <a href="project-detail.html?id=${item.id}" class="group flex flex-col h-full col-span-1" data-aos="fade-up">
            <article class="h-full flex flex-col bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                
                <!-- 1. Dominant Image (High Visual Impact) -->
                <div class="relative h-72 overflow-hidden">
                    <img src="${item.image}" alt="${item.headline}" 
                        class="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700">
                    
                    <!-- Overlay Gradient -->
                    <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80"></div>

                    <!-- Floating Status Badge (Top Right) -->
                    <div class="absolute top-4 right-4 z-10">
                        <span class="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm ${statusColors[randomStatus]}">
                            ${randomStatus}
                        </span>
                    </div>

                    <!-- Location Tag (Bottom Left of Image) -->
                    <div class="absolute bottom-4 left-4 z-10 flex items-center text-white/90 text-sm font-medium">
                        <svg class="w-4 h-4 mr-1 text-red-500" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd"></path></svg>
                        Sri Lanka
                    </div>
                </div>

                <!-- 2. Portfolio Content -->
                <div class="flex flex-col flex-1 p-6 relative">
                    <!-- Title -->
                    <h3 class="text-xl font-bold text-slate-800 mb-2 font-playfair group-hover:text-[#D92323] transition-colors leading-tight">
                        ${item.headline}
                    </h3>
                    
                    <!-- Subtext -->
                    <p class="text-sm text-slate-500 leading-relaxed line-clamp-2 mb-6">
                        An impactful initiative focused on ${item.category} to bring sustainable change.
                    </p>

                    <!-- Bottom Action Row -->
                    <div class="mt-auto flex items-center justify-between pt-4 border-t border-slate-50">
                        <span class="text-sm font-bold text-slate-400 group-hover:text-slate-800 transition-colors">View Impact</span>
                        <div class="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center group-hover:bg-[#D92323] group-hover:text-white transition-all">
                             <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                        </div>
                    </div>
                </div>
            </article>
        </a>
        `;
    });
    container.innerHTML = html;
}

// --- B. MAGAZINE BLOG RENDERER (For blog.html) ---
function renderMagazineBlog(data, container) {
    let html = '';
    data.forEach(item => {
        html += `
        <a href="blog-detail.html?id=${item.id}" class="group flex flex-col h-full col-span-1" data-aos="fade-up">
            <article class="h-full flex flex-col bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div class="relative w-full aspect-video overflow-hidden bg-slate-100">
                    <img src="${item.image}" alt="${item.headline}" 
                        class="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out">
                    <div class="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors"></div>
                </div>
                <div class="flex flex-col flex-1 p-8">
                    <div class="mb-4">
                        <span class="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide bg-blue-50 text-blue-700 group-hover:bg-blue-100 transition-colors">
                            ${item.category}
                        </span>
                    </div>
                    <h3 class="text-xl font-bold text-slate-900 mb-3 leading-tight font-playfair group-hover:text-blue-900 transition-colors">
                        ${item.headline}
                    </h3>
                    <p class="text-sm text-slate-600 leading-relaxed line-clamp-2 mb-6 flex-1">
                        Read more about this story and our mission.
                    </p>
                    <div class="mt-auto pt-5 border-t border-slate-50 flex items-center justify-between text-sm text-slate-500 font-medium">
                        <div class="flex items-center space-x-2">
                             <span>${item.date}</span>
                             <span class="text-slate-300">•</span>
                             <span>${item.readTime || '5 min'}</span>
                        </div>
                        <div class="text-brandRed opacity-0 group-hover:opacity-100 transform translate-x-[-10px] group-hover:translate-x-0 transition-all duration-300">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                        </div>
                    </div>
                </div>
            </article>
        </a>
        `;
    });
    container.innerHTML = html;
}

function renderSkeleton(container) {
    container.className = "news-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10";
    let html = '';
    for (let i = 0; i < 6; i++) {
        html += `
            <div class="bg-white rounded-2xl border border-slate-100 overflow-hidden h-96 animate-pulse">
                <div class="h-48 bg-slate-200 w-full"></div>
                <div class="p-8 space-y-4">
                    <div class="h-6 bg-slate-200 rounded w-1/4"></div>
                    <div class="h-6 bg-slate-200 rounded w-3/4"></div>
                    <div class="space-y-2">
                        <div class="h-4 bg-slate-200 rounded w-full"></div>
                        <div class="h-4 bg-slate-200 rounded w-2/3"></div>
                    </div>
                </div>
            </div>
        `;
    }
    container.innerHTML = html;
}
