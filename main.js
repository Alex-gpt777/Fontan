// Utility function for smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Quiz Logic
const quizData = [
    {
        question: "1. Что нужно обслуживать?",
        options: ["Бассейн", "Пруд", "Сауну", "Фонтан"]
    },
    {
        question: "2. Тип объекта?",
        options: ["Частный дом", "Коммерция", "Отель"]
    },
    {
        question: "3. Какая проблема сейчас?",
        options: ["Профилактика", "Поломка", "Запуск после зимы"]
    },
    {
        question: "4. Куда прислать расчет?",
        type: "contact"
    }
];

let currentStep = 0;
const quizContainer = document.getElementById('quiz-container');

function renderQuiz() {
    const step = quizData[currentStep];
    if (!step) return;

    let html = `<h3>${step.question}</h3>`;

    if (step.type === 'contact') {
        html += `
            <div style="margin-top: 20px;">
                <input type="text" placeholder="Ваш телефон" style="width: 100%; padding: 15px; border-radius: 10px; border: 1px solid #ddd; margin-bottom: 15px;">
                <button class="btn btn-primary" style="width: 100%" onclick="finishQuiz()">Получить расчет и бонус</button>
            </div>
        `;
    } else {
        html += `<div style="display:grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-top: 20px;">`;
        step.options.forEach(opt => {
            html += `<button class="btn btn-outline" onclick="nextStep()">${opt}</button>`;
        });
        html += `</div>`;
    }

    quizContainer.innerHTML = html;
}

function nextStep() {
    currentStep++;
    renderQuiz();
}

function finishQuiz() {
    quizContainer.innerHTML = `
        <div style="text-align: center; padding: 40px;">
            <div style="font-size: 50px; margin-bottom: 20px;">🎉</div>
            <h3>Спасибо!</h3>
            <p>Мы свяжемся с вами в течение 15 минут. Ваша памятка отправлена в WhatsApp.</p>
        </div>
    `;
}

// Open Modal Mock
function openModal() {
    alert("Форма обратной связи будет открыта здесь");
}

// Portfolio Slider Logic
let currentSlide = 0;
const slider = document.getElementById('slider');
const slides = document.querySelectorAll('.slide');

function updateSlider() {
    slider.style.transform = `translateX(-${currentSlide * 100}%)`;
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    updateSlider();
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    updateSlider();
}

// Scroll Reveal Logic
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

document.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el));

// Initialize components
document.addEventListener('DOMContentLoaded', () => {
    renderQuiz();
    // Auto-slide optional
    // setInterval(nextSlide, 5000);
});
