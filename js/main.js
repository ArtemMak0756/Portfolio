const btnDarkMode = document.querySelector(".dark-mode-btn");

if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ) {
    btnDarkMode.classList.add("dark-mode-btn--active");
	document.body.classList.add("dark");
}

if (localStorage.getItem('darkMode') === 'dark') {
    btnDarkMode.classList.add("dark-mode-btn--active");
    document.body.classList.add("dark");
} else if (localStorage.getItem("darkMode") === "light") {
    btnDarkMode.classList.remove("dark-mode-btn--active");
    document.body.classList.remove("dark");
}

window
    .matchMedia("(prefers-color-scheme: dark)")
    .addEventListener("change", (event) => {
        const newColorScheme = event.matches ? "dark" : "light";

        if (newColorScheme === "dark") {
			btnDarkMode.classList.add("dark-mode-btn--active");
			document.body.classList.add("dark");
			localStorage.setItem("darkMode", "dark");
		} else {
			btnDarkMode.classList.remove("dark-mode-btn--active");
			document.body.classList.remove("dark");
			localStorage.setItem("darkMode", "light");
		}
    });

btnDarkMode.onclick = function () {
    btnDarkMode.classList.toggle("dark-mode-btn--active");
    const isDark = document.body.classList.toggle("dark");

    if (isDark) {
        localStorage.setItem("darkMode", "dark");
    } else {
        localStorage.setItem("darkMode", "light");
    }
};




////////////////////////// ModalContent///////////////////////////////////

// const modal = document.getElementById("myModal");
// const openModalButton = document.getElementById("openModal");
// const closeModalButton = document.querySelector(".close");
//
// // Проверка: если уже открывали — убираем кнопку, не даём открыть модалку
// if (localStorage.getItem('modalOpened') === 'true') {
//     openModalButton.style.display = 'none';
// }
//
// // Открытие модального окна при нажатии на кнопку
// openModalButton.onclick = function() {
//     modal.style.display = "flex";
// }
//
// // Закрытие модального окна при нажатии на кнопку закрытия
// closeModalButton.onclick = function() {
//     modal.style.display = "none";
//     localStorage.setItem('modalOpened', 'true'); // Сохраняем флаг
//     openModalButton.style.display = 'none'; // Кнопку убираем
// }
//
// // Закрытие по клику вне модального окна
// window.onclick = function(event) {
//     if (event.target === modal) {
//         modal.style.display = "none";
//         localStorage.setItem('modalOpened', 'true'); // Сохраняем флаг на всякий случай
//         openModalButton.style.display = 'none'; // Кнопку убираем
//     }
// }



document.getElementById('openModalBtn').onclick = function() {
    document.getElementById('myModal').style.display = 'flex';
}

document.querySelector('.close').onclick = function() {
    document.getElementById('myModal').style.display = 'none';
}

window.onclick = function(event) {
    const modal = document.getElementById('myModal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
}
////////////////////////// Scroll ///////////////////////////////////

if (ScrollTrigger.isTouch !== 1) {
    gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

    ScrollSmoother.create({
        wrapper: '.wrapper',
        content: '.content',
        smooth: 1.2,
        effects: true
    });
}



