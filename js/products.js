// ===============================================
// TECH HOUSE - MAHSULOTLAR MA'LUMOTLARI
// ===============================================




const products = [
    {
        id: 'p1',
        name: 'Samsung Mikroto\'lqinli Pech',
        description: '800W, 23L, Smart Sensor',
        price: '1,250,000',
        image: 'https://images.samsung.com/is/image/samsung/p6pim/uz_uz/me81krw-1kbw/gallery/uz-uz-me81krw-1kbw-me81krw-1kbw-375146411?$Q90_1248_936_F_PNG$',
        category: 'kitchen',
        alt: 'Mikroto\'lqinli'
    },
    {
        id: 'p2',
        name: 'Bosch Mikser',
        description: '1000W, 5 tezlik, inox',
        price: '850,000',
        image: 'https://avatars.mds.yandex.net/get-mpic/4303817/img_id1745791733097544309.jpeg/orig',
        category: 'kitchen',
        alt: 'Mikser'
    },
    {
        id: 'p3',
        name: 'Philips Changyutgich',
        description: '2000W, HEPA filtr, 5L',
        price: '1,500,000',
        image: 'https://goods-photos.static1-sima-land.com/items/7136142/11/1600.jpg?v=1673604735',
        category: 'cleaning',
        alt: 'Changyutgich'
    },
    {
        id: 'p4',
        name: 'LG Konditsioner',
        description: '12000 BTU, Inverter, Wi-Fi',
        price: '3,200,000',
        image: 'https://www.lg.com/uz_ru/images/domestic-air-conditioning/md07531157/gallery/medium12.jpg' ,
        category: 'climate',
        alt: 'Konditsioner'
    },
    {
        id: 'p5',
        name: 'Dyson Fen',
        description: '1600W, Ion texnologiya',
        price: '650,000',
        image: 'https://avatars.mds.yandex.net/get-mpic/17024330/2a0000019b91e1a94be89ba799b4eb8f386d/orig',
        category: 'personal',
        alt: 'Fen'
    },
    {
        id: 'p6',
        name: 'Xiaomi Smart Lampochka',
        description: 'Wi-Fi, RGB, 16M rang',
        price: '120,000',
        image: 'https://ir.ozone.ru/s3/multimedia-1-7/wc1000/7628373439.jpg',
        category: 'smart',
        alt: 'Smart Lampochka'
    },
    {
        id: 'p7',
        name: 'Tefal Blender',
        description: '600W, 1.5L, shisha',
        price: '450,000',
        image: 'https://ir.ozone.ru/s3/multimedia-w/6619266788.jpg',
        category: 'kitchen',
        alt: 'Blender'
    },
    {
        id: 'p8',
        name: 'Karcher Bug\'li Tozalagich',
        description: '1500W, 1L, professional',
        price: '1,800,000',
        image: 'https://st.aestatic.net/items-img-10/R/9/D/O/A9544e37ae3ab450dbeff7b27c7b1cf7ch.jpeg_960x960.jpg',
        category: 'cleaning',
        alt: 'Bug\'li tozalagich'
    },
    {
        id: 'p9',
        name: 'REDMOND Multicooker RMC-M92S',
        description: '5L, 16 dastur, Bluetooth',
        price: '899,000',
        image: 'https://ir.ozone.ru/s3/multimedia-1-x/wc1000/7147254633.jpg',
        category: 'kitchen',
        alt: 'Multicooker'
    },
    {
        id: 'p10',
        name: 'Scarlett Blender SC-HB42F35',
        description: '1200W, pogru, 3v1',
        price: '425,000',
        image: 'https://ir.ozone.ru/s3/multimedia-1-5/wc1000/7110605705.jpg',
        category: 'kitchen',
        alt: 'Blender'
    },
    {
        id: 'p11',
        name: 'Kitfort Toster KT-2036',
        description: '2 bo\'lim, 7 daraja, 850W',
        price: '320,000',
        image: 'https://ir.ozone.ru/s3/multimedia-1-l/wc1000/7349580561.jpg',
        category: 'kitchen',
        alt: 'Toaster'
    },
    {
        id: 'p12',
        name: 'Polaris PWK 1725CGLD Choynak',
        description: '1.7L, 2200W, shisha',
        price: '285,000',
        image: 'https://ir.ozone.ru/s3/multimedia-1-f/wc1000/7024614387.jpg',
        category: 'kitchen',
        alt: 'Electric Kettle'
    },
    {
        id: 'p13',
        name: 'Centek CT-1351 Blender',
        description: 'Statsionar, 1.5L, 600W',
        price: '380,000',
        image: 'https://ir.ozone.ru/s3/multimedia-1-e/wc1000/8475222722.jpg',
        category: 'kitchen',
        alt: 'Blender Stationary'
    },
    {
        id: 'p14',
        name: 'Weissgauff Planetar Mikser',
        description: '1300W, 5L chasha, 6 tezlik',
        price: '1,450,000',
        image: 'https://ir.ozone.ru/s3/multimedia-1-6/wc1000/7192519854.jpg',
        category: 'kitchen',
        alt: 'Planetary Mixer'
    },
    {
        id: 'p15',
        name: 'Vitek Kofe mashinasi VT-1514',
        description: '1.5L, avto o\'chirish',
        price: '550,000',
        image: 'https://ir.ozone.ru/s3/multimedia-1-d/wc1000/7488052897.jpg',
        category: 'kitchen',
        alt: 'Coffee Maker'
    },
    {
        id: 'p16',
        name: 'Moulinex Ovqat prosessori',
        description: '800W, 2.4L, 5v1',
        price: '1,120,000',
        image: 'https://ir.ozone.ru/s3/multimedia-1-3/wc1000/8394113919.jpg',
        category: 'kitchen',
        alt: 'Food Processor'
    },

    // SMART CATEGORY - 7 ta
    {
        id: 'p17',
        name: 'Yandex Aqlli rozetka',
        description: 'Wi-Fi, Alisa, 16A',
        price: '189,000',
        image: 'https://ir.ozone.ru/s3/multimedia-1-j/wc1000/7003502371.jpg',
        category: 'smart',
        alt: 'Smart Plug'
    },
    {
        id: 'p18',
        name: 'Aqara Smart Plug',
        description: 'Zigbee, masofadan boshqaruv',
        price: '299,000',
        image: 'https://ir.ozone.ru/s3/multimedia-1-u/wc1000/8840144010.jpg',
        category: 'smart',
        alt: 'Smart Socket'
    },
    {
        id: 'p19',
        name: 'Aqlli LED Lampochka RGB',
        description: 'E27, Wi-Fi, 10W, 16mln rang',
        price: '145,000',
        image: 'https://ir.ozone.ru/s3/multimedia-1-w/wc1000/7662563528.jpg',
        category: 'smart',
        alt: 'Smart Bulb'
    },
    {
        id: 'p20',
        name: 'Xiaomi Harakat Sensori',
        description: 'Zigbee, batareya, aqlli uy',
        price: '225,000',
        image: 'https://ir.ozone.ru/s3/multimedia-1-r/wc1000/7814394279.jpg',
        category: 'smart',
        alt: 'Motion Sensor'
    },
    {
        id: 'p21',
        name: 'Aqara Eshik Sensori',
        description: 'Oyna/eshik, Zigbee',
        price: '199,000',
        image: 'https://ir.ozone.ru/s3/multimedia-1-u/wc1000/8058611802.jpg',
        category: 'smart',
        alt: 'Door Sensor'
    },
    {
        id: 'p22',
        name: 'Aqara Harorat Sensori',
        description: 'Namligi, Zigbee, displey',
        price: '249,000',
        image: 'https://ir.ozone.ru/s3/multimedia-1-8/wc1000/8805867128.jpg',
        category: 'smart',
        alt: 'Temperature Sensor'
    },
    {
        id: 'p23',
        name: 'Tuya Smart WiFi Rozetka',
        description: 'Alisa, 16A, timer',
        price: '125,000',
        image: 'https://ir.ozone.ru/s3/multimedia-u/wc1000/6057690966.jpg',
        category: 'smart',
        alt: 'WiFi Socket'
    },

    // CLEANING CATEGORY - 6 ta
    {
        id: 'p24',
        name: 'Roborock Qrevo S',
        description: 'Robot, Alisa, 7000Pa, oq',
        price: '4,250,000',
        image: 'https://ir.ozone.ru/s3/multimedia-1-1/wc1000/7105788253.jpg',
        category: 'cleaning',
        alt: 'Robot Vacuum'
    },
    {
        id: 'p25',
        name: 'Midea Robot Vakuum VCR M7',
        description: 'LiDAR, 8000Pa, nam/quruq',
        price: '2,890,000',
        image: 'https://ir.ozone.ru/s3/multimedia-1-7/wc1000/7291695247.jpg',
        category: 'cleaning',
        alt: 'Robot Cleaner'
    },
    {
        id: 'p26',
        name: 'GARLYN Changyutgich SR-800',
        description: '2v1, LiDAR, Wi-Fi',
        price: '1,950,000',
        image: 'https://ir.ozone.ru/s3/multimedia-1-f/wc1000/7420507935.jpg',
        category: 'cleaning',
        alt: 'Vacuum Robot'
    },
    {
        id: 'p27',
        name: 'Philips Vakuum FC9352',
        description: 'Quvvatli, 2000W, HEPA13',
        price: '1,320,000',
        image: 'https://ir.ozone.ru/s3/multimedia-1-r/wc1000/7333729119.jpg',
        category: 'cleaning',
        alt: 'Vacuum Cleaner'
    },
    {
        id: 'p28',
        name: 'Xiaomi Mi Vacuum Mop 2',
        description: 'Robot, oq, 2700Pa, RU',
        price: '2,450,000',
        image: 'https://ir.ozone.ru/s3/multimedia-1-6/wc1000/7342304226.jpg',
        category: 'cleaning',
        alt: 'Xiaomi Robot'
    },
    {
        id: 'p29',
        name: 'Polaris Simsiz Changyutgich',
        description: 'PVCS 4200 HandStick, 22V',
        price: '890,000',
        image: 'https://ir.ozone.ru/s3/multimedia-1-j/wc1000/8350158943.jpg',
        category: 'cleaning',
        alt: 'Cordless Vacuum'
    },

    // PERSONAL CATEGORY - 5 ta
    {
        id: 'p30',
        name: 'Philips Elektr Ustara S5587',
        description: 'Shaver, suv o\'tkazmaydigan',
        price: '1,049,000',
        image: 'https://ir.ozone.ru/s3/multimedia-1-k/wc1000/8842631708.jpg',
        category: 'personal',
        alt: 'Electric Shaver'
    },
    {
        id: 'p32',
        name: 'Philips Soch Mashinasi HC7650',
        description: 'Trimmer, 28 uzunlik, titan',
        price: '799,000',
        image: 'https://ir.ozone.ru/s3/multimedia-1-t/wc1000/8793759593.jpg',
        category: 'personal',
        alt: 'Hair Clipper'
    },
    {
        id: 'p33',
        name: 'Xiaomi Enchen Trimmer',
        description: 'Soch mashinasi, simsiz',
        price: '385,000',
        image: 'https://ir.ozone.ru/s3/multimedia-z/wc1000/6041443235.jpg',
        category: 'personal',
        alt: 'Trimmer'
    },
    {
        id: 'p34',
        name: 'Beurer Aqlli Tarozi BF950',
        description: 'Bluetooth, BMI, 8 foydalanuvchi',
        price: '1,250,000',
        image: 'https://ir.ozone.ru/s3/multimedia-z/wc1000/6147608063.jpg',
        category: 'personal',
        alt: 'Smart Scale'
    },

    // CLIMATE CATEGORY - 4 ta
    {
        id: 'p35',
        name: 'Polaris Namlagich PUH 7365',
        description: 'Ultratovush, 5.5L, qora',
        price: '895,000',
        image: 'https://ir.ozone.ru/s3/multimedia-1-p/wc1000/7322874649.jpg',
        category: 'climate',
        alt: 'Humidifier'
    },
    {
        id: 'p36',
        name: 'Xiaomi Havo Tozalagich 4 Pro',
        description: 'HEPA, Wi-Fi, 400m³/h',
        price: '1,850,000',
        image: 'https://ir.ozone.ru/s3/multimedia-6/wc1000/6247306434.jpg',
        category: 'climate',
        alt: 'Air Purifier'
    }
];

// Mahsulotlarni render qilish funksiyasi
function renderProducts() {
    const container = document.getElementById('products-container');
    
    if (!container) return;
    
    let html = '';
    
    products.forEach(product => {
        html += `
            <div class="card product-card" data-category="${product.category}">
                <img src="${product.image}" alt="${product.alt}" class="card-img">
                <div class="card-body">
                    <h3 class="card-title">${product.name}</h3>
                    <p class="card-text">${product.description}</p>
                    <div class="card-price">${product.price} so'm</div>
                    <button class="btn btn-primary" style="width: 100%;" onclick="addToCart('${product.id}', '${product.name}', '${product.price}', '${product.image}')">
                        <i class="fas fa-cart-plus"></i> Savatga
                    </button>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// Bosh sahifa uchun - faqat ommabop mahsulotlar (birinchi 4 ta)
function renderFeaturedProducts() {
    const container = document.getElementById('featured-products');
    
    if (!container) return;
    
    let html = '';
    const featuredProducts = products.slice(0, 4); // Faqat birinchi 4 ta
    
    featuredProducts.forEach(product => {
        html += `
            <div class="card product-card" data-category="${product.category}">
                <img src="${product.image}" alt="${product.alt}" class="card-img">
                <div class="card-body">
                    <h3 class="card-title">${product.name}</h3>
                    <p class="card-text">${product.description}</p>
                    <div class="card-price">${product.price} so'm</div>
                    <button class="btn btn-primary" style="width: 100%;" onclick="addToCart('${product.id}', '${product.name}', '${product.price}', '${product.image}')">
                        <i class="fas fa-cart-plus"></i> Savatga Qo'shish
                    </button>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// Sahifa yuklanganda mahsulotlarni render qilish
if (document.getElementById('products-container')) {
    renderProducts();
}

if (document.getElementById('featured-products')) {
    renderFeaturedProducts();
}
