const blogPosts = [
    {
        id: 1,
        title: "School Donation Drive 2025",
        date: "2 Days Ago",
        category: "Education",
        image: "images/activity_1.jpg",
        content: `
            <p>Our recent School Donation Drive was a resounding success, reaching over 500 students in the rural district of Anuradhapura. The initiative aimed to provide essential learning materials to children who have been struggling with a lack of resources.</p>
            <p>Thanks to our generous donors and dedicated volunteers, we distributed backpacks, notebooks, stationery sets, and art supplies. We also provided 50 pairs of shoes to students in need. The joy on the children's faces was truly heartwarming and serves as a powerful reminder of why we do what we do.</p>
            <p>The principal of the local school expressed his gratitude, stating that these supplies would significantly improve the students' ability to participate in daily lessons. We are committed to continuing this support and plan to return next semester with library books and sports equipment.</p>
            <h3>Looking Ahead</h3>
            <p>This event is just the beginning of our "Education for All" campaign. We are aiming to cover 10 more schools in the Northern province by the end of the year. Join us in making a difference!</p>
        `
    },
    {
        id: 2,
        title: "Clean Water for Villages",
        date: "1 Week Ago",
        category: "Health",
        image: "images/activity_2.jpg",
        content: `
            <p>Access to clean drinking water is a fundamental human right, yet many villages still rely on unsafe sources. Last week, Akneeshwaram Foundation inaugurated its 5th water purification plant in a drought-stricken village in Hambantota.</p>
            <p>This new facility uses advanced reverse osmosis technology to filter out harmful contaminants, providing safe drinking water to over 200 families. Before this installation, residents had to walk nearly 5 kilometers daily to fetch water.</p>
            <p>The project was completed in collaboration with local community leaders who will oversee the maintenance of the plant. Ensuring sustainability is key to our approach. We also conducted a workshop on water hygiene and sanitation practices for the villagers.</p>
            <h3>Community Impact</h3>
            <p>"We used to fall sick often because of the well water," said Mrs. Perera, a local resident. "Now our children are healthy, and we have more time for our work." Stories like these drive our mission forward.</p>
        `
    },
    {
        id: 3,
        title: "Winter Cloth Distribution",
        date: "2 Weeks Ago",
        category: "Community",
        image: "images/activity_3.jpg",
        content: `
            <p>As the colder months approach in the hill country, keeping warm becomes a challenge for many underserved families. Our Winter Cloth Distribution drive successfully provided warm clothing and blankets to 300 families in the Nuwara Eliya district.</p>
            <p>Our team trekked through difficult tea estate terrain to reach the most isolated communities. We distributed sweaters, woolen hats, scarves, and heavy blankets. Special care packages were given to the elderly and infants, who are most vulnerable to the cold weather.</p>
            <p>This initiative was supported by a clothing drive held in Colombo last month, where hundreds of citizens donated gently used warm clothes. We are grateful for this bridge of compassion between the city and the estates.</p>
        `
    },
    {
        id: 4,
        title: "Medical Camp Success",
        date: "1 Month Ago",
        category: "Health",
        image: "images/activity_4.jpg",
        content: `
            <p>Our annual mega medical camp concluded successfully last month, treating over 1,200 patients in just two days. A team of 25 volunteer doctors, including specialists in cardiology, optometry, and general medicine, offered their services free of charge.</p>
            <p>We conducted general health check-ups, eye screenings, and diabetes testing. Free spectacles were distributed to 150 elderly patients, instantly improving their quality of life. For many attendees, this was their first medical check-up in years.</p>
            <p>Patients requiring further treatment were referred to the nearest government hospitals with our support. We believe that health is wealth, and we are dedicated to ensuring that poverty is not a barrier to medical care.</p>
        `
    }
];

const projects = [
    {
        id: 1,
        title: "Clean Water Initiative",
        category: "Health",
        image: "https://placehold.co/600x400/EEE/333?text=Water",
        content: `
            <p><strong>The Challenge:</strong> In the dry zones of Sri Lanka, Chronic Kidney Disease (CKDu) is rampant due to the consumption of contaminated groundwater. Thousands of families lack access to safe drinking water.</p>
            <p><strong>Our Solution:</strong> The Clean Water Initiative focuses on installing Reverse Osmosis (RO) plants in the most affected villages. Our plants are community-managed, ensuring ownership and long-term sustainability.</p>
            <p><strong>Impact So Far:</strong> We have successfully installed 12 plants, serving over 5,000 beneficiaries daily. We verify water quality monthly and provide training on plant maintenance.</p>
        `
    },
    {
        id: 2,
        title: "Rural School Revamp",
        category: "Education",
        image: "https://placehold.co/600x400/EEE/333?text=School",
        content: `
            <p><strong>The Vision:</strong> Every child deserves a colorful, safe, and inspiring place to learn. Many rural schools suffer from dilapidated buildings and a lack of basic furniture.</p>
            <p><strong>Our Approach:</strong> We identify schools in dire need and perform complete renovations — painting classrooms, fixing roofs, and providing new ergonomic desks and chairs. We also set up "Smart Corners" with computers to bridge the digital divide.</p>
            <p><strong>Progress:</strong> 8 schools have been fully renovated this year, impacting the learning environment of over 2,000 students.</p>
        `
    },
    {
        id: 3,
        title: "Sustainable Farming",
        category: "Livelihood",
        image: "https://placehold.co/600x400/EEE/333?text=Farming",
        content: `
            <p>Empowering farmers with modern, eco-friendly techniques is crucial for food security. Our Sustainable Farming project trains local farmers in organic cultivation, water management, and soil health preservation.</p>
            <p>We provide starter kits containing organic seeds and natural fertilizers. By reducing dependency on chemical inputs, farmers reduce costs and produce healthier food for the community.</p>
        `
    },
    {
        id: 4,
        title: "Mobile Clinics",
        category: "Health",
        image: "https://placehold.co/600x400/EEE/333?text=Medical",
        content: `
            <p>For remote villages, the nearest hospital can be hours away. Our Mobile Clinics bring healthcare directly to the doorstep of these isolated communities.</p>
            <p>Our fully equipped medical van travels to a new village every week, offering general consultations, wound care, and necessary medication free of charge.</p>
        `
    },
    {
        id: 5,
        title: "Women's Micro-Finance",
        category: "Livelihood",
        image: "https://placehold.co/600x400/EEE/333?text=Women",
        content: `
            <p>Financial independence for women uplifts entire families. Our Micro-Finance program offers low-interest loans to women entrepreneurs to start small businesses like sewing, poultry farming, or handicraft making.</p>
            <p>Alongside capital, we provide financial literacy training to ensure they can manage their profits and grow their ventures sustainably.</p>
        `
    },
    {
        id: 6,
        title: "Emergency Relief",
        category: "Relief",
        image: "https://placehold.co/600x400/EEE/333?text=Relief",
        content: `
            <p>Disasters strike without warning. Our Emergency Relief fund is a rapid-response mechanism designed to provide immediate aid—food, clean water, and temporary shelter—to victims of floods, landslides, and other calamities.</p>
            <p>We maintain a stockpile of essential goods and a network of volunteers ready to mobilize within 24 hours of a disaster.</p>
        `
    }
];

function getQueryParam(param) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(param);
}

function loadBlogDetail() {
    const id = parseInt(getQueryParam('id'));
    const post = blogPosts.find(p => p.id === id);

    if (post) {
        document.getElementById('detail-title').textContent = post.title;
        document.getElementById('detail-meta').textContent = `${post.category} • ${post.date}`;
        document.getElementById('detail-img').style.backgroundImage = `url('${post.image}')`;
        document.getElementById('detail-content').innerHTML = post.content;
    } else {
        document.getElementById('detail-content').innerHTML = '<p>Post not found.</p>';
    }
}

function loadProjectDetail() {
    const id = parseInt(getQueryParam('id'));
    const project = projects.find(p => p.id === id);

    if (project) {
        document.getElementById('detail-title').textContent = project.title;
        document.getElementById('detail-category').textContent = project.category;
        document.getElementById('detail-img').style.backgroundImage = `url('${project.image}')`;
        document.getElementById('detail-content').innerHTML = project.content;
    } else {
        document.getElementById('detail-content').innerHTML = '<p>Project not found.</p>';
    }
}
