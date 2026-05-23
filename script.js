const menuData = [
  { id: 1, category: "hot", name: "اسپرسو تک", price: 25000, desc: "بیداری و انرژی خالص در یک فنجان! با این اسپرسوی خوش‌عطر، روزت رو پرقدرت شروع کن و تمرکزت رو بالا ببر.", image: "images/coffee.jpg" },
  { id: 2, category: "hot", name: "اسپرسو دوبل", price: 25000, desc: "دو برابر انرژی، دو برابر لذت! انتخابی بی‌نظیر برای رفع خستگی عمیق و ساختن یک روز پرانگیزه.", image: "images/spersoduble.jpg" },
  { id: 3, category: "hot", name: "شیر کاکائو", price: 20000, desc: "ترکیب جادویی شیر گرم و کاکائوی خالص؛ یک نوشیدنی آرام‌بخش، نشاط‌آور و سرشار از آنتی‌اکسیدان.", image: "images/cocoa.jpg" },
  { id: 4, category: "hot", name: "نسکافه", price: 22000, desc: "بافت مخملی کف شیر و عطر بی‌نظیر قهوه. یک پیشنهاد عالی برای رفع خستگی عصرگاهی و لذت بردن از لحظات.", image: "images/nescafe.jpg" },
  { id: 5, category: "hot", name: "شیر عسل", price: 15000, desc: "معجون سلامتی و آرامش! سرشار از کلسیم، بهترین انتخاب برای تقویت سیستم ایمنی و تسکین گلو.", image: "images/shirasal.jpg" },
  { id: 6, category: "hot", name: "آمریکانو", price: 18000, desc: "تلخی دلچسب و اصیل! یک چربی‌سوز عالی و انرژی‌بخش ملایم برای کسانی که قهوه را سبک اما موثر دوست دارند.", image: "images/amrica.jpg" },
  { id: 7, category: "hot", name: "چایی", price: 30000, desc: "عطر آرامش‌بخش چای خوش‌رنگ؛ رفع‌کننده خستگی و سرشار از آنتی‌اکسیدان برای گرم کردن دل‌های شما.", image: "images/chahi.jpg" },
  { id: 8, category: "cold", name: "عرق گلاب", price: 30000, desc: "اکسیر طراوت و زیبایی! آرام‌بخش قوی اعصاب، مقوی قلب و نشاط‌آور؛ خنکایی از باغ‌های بهشت.", image: "images/golab.jpg" },
  { id: 9, category: "cold", name: "عرق بیدمشک", price: 30000, desc: "خنکای دلچسب! مقوی قلب، رفع‌کننده تپش قلب و استرس، و بهترین انتخاب برای رفع عطش روزهای گرم.", image: "images/bid.jpg" },
  { id: 10, category: "cold", name: "عرق نعنا", price: 30000, desc: "معجزه گوارش! خنک، خوش‌عطر و هضم‌کننده عالی غذا که حس بی‌نظیر تازگی رو به شما هدیه می‌ده.", image: "images/nana.jpg" },
  { id: 11, category: "cold", name: "عرق کاسنی", price: 30000, desc: "دوست کبد و پوست شما! تصفیه‌کننده خون، رفع‌کننده حرارت بدن و شاداب‌کننده طبیعی پوست صورت.", image: "images/kasni.jpg" },
  { id: 12, category: "cold", name: "عرق گلاب زعفران", price: 30000, desc: "معجون پادشاهان! ترکیب بی‌نظیر شادی‌آور زعفران و آرامش گلاب؛ ضد افسردگی و انرژی‌بخش فوق‌العاده.", image: "images/golabzaferan.jpg" },
  { id: 13, category: "cold", name: "عرق لیمو نعنا", price: 30000, desc: "بمب ویتامین C و تازگی! ترکیبی ترش و خنک برای رفع عطش، تقویت ایمنی و هضم بهتر غذا.", image: "images/limona.jpg" },
  { id: 14, category: "cold", name: "مانجو", price: 30000, desc: "طعم بهشتی استوا! سرشار از ویتامین‌های مفید و طعمی شیرین و جذاب که روزت رو کاملاً می‌سازه.", image: "images/mango.jpg" },
  { id: 14, category: "dessert", name: "به زودی", price: 30000, desc: "به زودی در این بخش دسر اضافه میشود..", image: "images/cacke.jpg" },
];



const categories = [
  { id: "all", name: "همه" },
  { id: "hot", name: "نوشیدنی گرم" },
  { id: "cold", name: "نوشیدنی سرد" },
  { id: "dessert", name: "دسر" },
];

function renderCategories() {
  const container = document.getElementById("categories");
  container.innerHTML = categories
    .map(
      (cat, i) =>
        `<button onclick="filterCategory('${cat.id}')" class="${i === 0 ? "active" : ""}">${cat.name}</button>`
    )
    .join("");
}

function renderMenu(filteredMenu) {
  const container = document.getElementById("menuItems");
  container.innerHTML = filteredMenu
    .map(
      (item) => `
      <div class="menu-card" onclick="toggleDesc(this)">
        <img src="${item.image}" alt="${item.name}" onerror="this.style.display='none'" />
        <div class="menu-card-content">
          <h3>${item.name}</h3>
        </div>
        <div class="card-description">${item.desc}</div>
      </div>`
    )
    .join("");
}

function toggleDesc(card) {
  const wasOpen = card.classList.contains("open");

  // بستن همه کارت‌ها
  document.querySelectorAll(".menu-card.open").forEach((c) => {
    c.classList.remove("open");
  });

  // اگر قبلاً بسته بود، بازش کن
  if (!wasOpen) {
    card.classList.add("open");
  }
}



function filterCategory(cat) {
  document.querySelectorAll("#categories button").forEach((btn) => btn.classList.remove("active"));
  const buttons = document.querySelectorAll("#categories button");
  const index = categories.findIndex((c) => c.id === cat);
  if (buttons[index]) buttons[index].classList.add("active");

  if (cat === "all") {
    renderMenu(menuData);
  } else {
    renderMenu(menuData.filter((item) => item.category === cat));
  }
}

renderCategories();
renderMenu(menuData);
