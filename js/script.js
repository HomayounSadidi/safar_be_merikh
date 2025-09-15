console.log('فایل جاوا اسکریپت با موفقیت اجرا شد!');

// ==========================================================
// متغیرهای سراسری که در چندین تابع استفاده می‌شوند
// ==========================================================
const themeButton = document.getElementById('theme-toggler');
const body = document.body;
const themeKey = 'user-theme';


// ==========================================================
// توابعی که از قبل داشتیم
// ==========================================================

// تابع جلسه ششم برای تغییر تیتر (بدون تغییر)
function changeTitle() {
  console.log('دکمه کلیک شد و تابع changeTitle اجرا شد.');
  const titleElement = document.getElementById('main-title');
  titleElement.innerHTML = "جادو انجام شد! ✨";
  titleElement.style.color = '#ffaf42';
}

// ==========================================================
// بخش جدید: منطق کامل حالت شب (Dark Mode) با localStorage
// ==========================================================

// این تابع نسخه کامل شده تابع قبلی شماست
function toggleTheme() {
  body.classList.toggle('dark-mode');

  // وضعیت را چک کرده و در localStorage ذخیره می‌کنیم
  if (body.classList.contains('dark-mode')) {
    localStorage.setItem(themeKey, 'dark');
    if (themeButton) themeButton.innerHTML = "تغییر به حالت روشن ☀️";
  } else {
    localStorage.setItem(themeKey, 'light');
    if (themeButton) themeButton.innerHTML = "تغییر به حالت تاریک 🌙";
  }
}

// تابعی که هنگام بارگذاری صفحه، تم ذخیره شده را اعمال می‌کند
function applySavedTheme() {
  const savedTheme = localStorage.getItem(themeKey);

  if (savedTheme === 'dark') {
    body.classList.add('dark-mode');
    if (themeButton) themeButton.innerHTML = "تغییر به حالت روشن ☀️";
  } else {
    if (themeButton) themeButton.innerHTML = "تغییر به حالت تاریک 🌙";
  }
}

// ==========================================================
// بخش جدید: منطق اعتبارسنجی فرم تماس
// ==========================================================

const contactForm = document.getElementById('contactForm');

// فقط زمانی این کد را اجرا کن که فرم در صفحه باشد
if (contactForm) {
  contactForm.addEventListener('submit', function(event) {
    event.preventDefault(); // جلوی رفرش شدن صفحه را می‌گیریم

    const nameInput = document.getElementById('nameInput');
    const messageInput = document.getElementById('messageInput');
    const errorMessage = document.getElementById('errorMessage');

    if (nameInput.value.trim() === '' || messageInput.value.trim() === '') {
      errorMessage.textContent = 'لطفاً تمام فیلدها را پر کنید!';
      errorMessage.style.color = 'red';
    } else {
      errorMessage.textContent = 'پیام شما با موفقیت ارسال شد! (شبیه‌سازی شده)';
      errorMessage.style.color = 'green';
      contactForm.reset(); // فرم را خالی می‌کند
    }
  });
}


// ==========================================================
// اجرای توابع و اتصال رویدادها
// ==========================================================

// به محض اینکه صفحه لود شد، حافظه را برای تم چک می‌کنیم
applySavedTheme();

// به دکمه تغییر تم گوش می‌دهیم (اگر در صفحه وجود داشته باشد)
if (themeButton) {
    themeButton.addEventListener('click', toggleTheme);
}