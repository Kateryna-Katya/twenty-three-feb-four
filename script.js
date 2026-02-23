document.addEventListener('DOMContentLoaded', () => {
    // 1. Инициализация AOS
    AOS.init({ duration: 800, once: true });

    // 2. Мобильное меню
    const burger = document.getElementById('burger');
    const menu = document.getElementById('menu');
    const navLinks = document.querySelectorAll('.nav__link');

    burger.addEventListener('click', () => {
        menu.classList.toggle('nav--active');
        burger.classList.toggle('burger--active');
        document.body.style.overflow = menu.classList.contains('nav--active') ? 'hidden' : '';
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            menu.classList.remove('nav--active');
            burger.classList.remove('burger--active');
            document.body.style.overflow = '';
        });
    });

    // 3. Three.js Hero Animation (упрощенная версия для стабильности)
    if (document.getElementById('hero-canvas')) {
        initThreeHero();
    }

    // 4. FAQ Аккордеон
    const faqItems = document.querySelectorAll('.faq__item');
    faqItems.forEach(item => {
        item.querySelector('.faq__trigger').addEventListener('click', () => {
            const isActive = item.classList.contains('faq__item--active');
            faqItems.forEach(i => i.classList.remove('faq__item--active'));
            if (!isActive) item.classList.add('faq__item--active');
        });
    });

    // 5. Валидация телефона (только цифры)
    const phoneInput = document.getElementById('phoneInput');
    phoneInput.addEventListener('input', (e) => {
        e.target.value = e.target.value.replace(/\D/g, '');
    });

    // 6. Математическая капча
    let captchaResult;
    const generateCaptcha = () => {
        const a = Math.floor(Math.random() * 10) + 1;
        const b = Math.floor(Math.random() * 10) + 1;
        captchaResult = a + b;
        document.getElementById('captchaLabel').innerText = `Решите пример: ${a} + ${b} = ?`;
    };
    generateCaptcha();

    // 7. Отправка формы (AJAX имитация)
    const mainForm = document.getElementById('mainForm');
    const formMessage = document.getElementById('formMessage');

    mainForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const userCaptcha = document.getElementById('captchaInput').value;

        if (parseInt(userCaptcha) !== captchaResult) {
            formMessage.innerText = "Неверный ответ капчи!";
            formMessage.className = "form__message error";
            generateCaptcha();
            return;
        }

        formMessage.innerText = "Отправка...";
        formMessage.className = "form__message success";

        // Имитация задержки сервера
        setTimeout(() => {
            formMessage.innerText = "Спасибо! Ваша заявка принята. Мы свяжемся с вами в ближайшее время.";
            mainForm.reset();
            generateCaptcha();
        }, 1500);
    });

    // 8. Cookie Popup
    const cookiePopup = document.getElementById('cookiePopup');
    const acceptBtn = document.getElementById('acceptCookies');

    if (!localStorage.getItem('cookiesAccepted')) {
        setTimeout(() => {
            cookiePopup.classList.add('cookie-popup--active');
        }, 2000);
    }

    acceptBtn.addEventListener('click', () => {
        localStorage.setItem('cookiesAccepted', 'true');
        cookiePopup.classList.remove('cookie-popup--active');
    });
});

function initThreeHero() {
    const container = document.getElementById('hero-canvas');
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const geometry = new THREE.TorusGeometry(10, 3, 16, 100);
    const material = new THREE.PointsMaterial({ color: 0xF5C518, size: 0.05 });
    const points = new THREE.Points(geometry, material);
    scene.add(points);
    camera.position.z = 30;

    function animate() {
        requestAnimationFrame(animate);
        points.rotation.x += 0.002;
        points.rotation.y += 0.002;
        renderer.render(scene, camera);
    }
    animate();
}