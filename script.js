document.addEventListener("DOMContentLoaded", () => {
    const modal = document.querySelector(".tops_modal");
    const openBtn = document.querySelector(".tops_info--btn");
    const openBtn2 = document.querySelector(".treat_container_menu_btns--ylw");
    const closeBtn = document.querySelector(".tops_modal_x");
    const popup = document.querySelector(".tops_popup");
    const closePopup = document.querySelector(".tops_popup_x");
    const submitModal = document.querySelector(".tops_modal_form--btn");

    openBtn.addEventListener("click", () => {
        modal.style.display = "block";
    });

    openBtn2.addEventListener("click", () => {
        modal.style.display = "block";
    });

    closeBtn.addEventListener("click", () => {
        modal.style.display = "none";
    });

    submitModal.addEventListener("click", () => {
        modal.style.display = "none";
        popup.style.display = "block";
    });

    closePopup.addEventListener("click", () => {
        popup.style.display = "none";
    });


    const modal0 = document.querySelector(".loved_modal");
    const openBtn0 = document.querySelector(".loved--btn");
    const closeBtn0 = document.querySelector(".loved_modal_x");

    const submit0 = document.querySelector(".loved_modal_form--btn");
    const popup0 = document.querySelector(".loved_popup");
    const closePopup0 = document.querySelector(".loved_popup_x");

    submit0.addEventListener("click", () => {
        modal0.style.display = "none";
        popup0.style.display = "block";
    });

    closePopup0.addEventListener("click", () => {
        popup0.style.display = "none";
    });

    openBtn0.addEventListener("click", () => {
        modal0.style.display = "block";
    });

    closeBtn0.addEventListener("click", () => {
        modal0.style.display = "none";
    });



    const open01 = document.querySelector(".new--btn");
    const popup01 = document.querySelector(".new_popup");
    const closePopup01 = document.querySelector(".new_popup_x");
    const close2Popup01 = document.querySelector(".new_popup_btns--btn");

    open01.addEventListener("click", () => {
        popup01.style.display = "block";
    });

    close2Popup01.addEventListener("click", () => {
        popup01.style.display = "none";
    });

    closePopup01.addEventListener("click", () => {
        popup01.style.display = "none";
    });



    const scrollDiv = document.querySelector(".treat_container_menu_scroll");

    scrollDiv.addEventListener("click", () => {
        const target = document.querySelector("#target-section"); // твоя секція
        if (target) {
            target.scrollIntoView({ behavior: "smooth" });
        }
    });



    // ==========================
    // СЛАЙДЕР
    // ==========================
    const track = document.querySelector('.slider_carousel_track');
    const dotsContainer = document.querySelector('.slider_dots');

    if (track && dotsContainer) {
        const totalCards = document.querySelectorAll('.slider_carousel_track_card').length;
        const totalDots = totalCards + 1; // 9 як ти просив

        for (let i = 0; i < totalDots; i++) {
            const dot = document.createElement('div');
            dot.classList.add('dot');
            if (i === 0) dot.classList.add('active');
            dotsContainer.appendChild(dot);
        }

        const dots = document.querySelectorAll('.dot');

        function updateDots() {
            const maxScroll = track.scrollWidth - track.clientWidth;
            const scrollPercent = track.scrollLeft / maxScroll;
            const activeIndex = Math.round(scrollPercent * (dots.length - 1));

            dots.forEach((d, i) => d.classList.toggle('active', i === activeIndex));
        }

        track.addEventListener('scroll', updateDots);

        // drag support
        let isDown = false;
        let startX, scrollLeft;

        track.addEventListener('mousedown', (e) => {
            isDown = true;
            track.classList.add('dragging');
            startX = e.pageX - track.offsetLeft;
            scrollLeft = track.scrollLeft;
        });
        track.addEventListener('mouseleave', () => { isDown = false; });
        track.addEventListener('mouseup', () => { isDown = false; });
        track.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - track.offsetLeft;
            const walk = (x - startX);
            track.scrollLeft = scrollLeft - walk;
        });

        // touch support
        track.addEventListener('touchstart', (e) => {
            isDown = true;
            startX = e.touches[0].pageX - track.offsetLeft;
            scrollLeft = track.scrollLeft;
        });
        track.addEventListener('touchend', () => { isDown = false; });
        track.addEventListener('touchmove', (e) => {
            if (!isDown) return;
            const x = e.touches[0].pageX - track.offsetLeft;
            const walk = (x - startX);
            track.scrollLeft = scrollLeft - walk;
        });
    }


    // SLIDER 2

    const lovedTrack = document.querySelector('.loved_carousel_track');
    const lovedDotsContainer = document.querySelector('.loved_dots');
    const lovedCards = document.querySelectorAll('.loved_carousel_track_card');

    if (lovedTrack && lovedDotsContainer) {
        let lovedDown = false;
        let lovedStartX;
        let lovedScrollLeft;

        // drag
        lovedTrack.addEventListener('mousedown', (e) => {
            lovedDown = true;
            lovedStartX = e.pageX - lovedTrack.offsetLeft;
            lovedScrollLeft = lovedTrack.scrollLeft;
        });
        lovedTrack.addEventListener('mouseleave', () => lovedDown = false);
        lovedTrack.addEventListener('mouseup', () => lovedDown = false);
        lovedTrack.addEventListener('mousemove', (e) => {
            if (!lovedDown) return;
            e.preventDefault();
            const x = e.pageX - lovedTrack.offsetLeft;
            const walk = (x - lovedStartX);
            lovedTrack.scrollLeft = lovedScrollLeft - walk;
        });

        // завжди 5 крапочок
        const totalLovedDots = 5;
        lovedDotsContainer.innerHTML = ""; // очистимо, щоб не дублювались

        for (let i = 0; i < totalLovedDots; i++) {
            const dot = document.createElement('div');
            dot.classList.add('dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => {
                const step = (lovedTrack.scrollWidth - lovedTrack.clientWidth) / (totalLovedDots - 1);
                lovedTrack.scrollTo({
                    left: i * step,
                    behavior: 'smooth'
                });
            });
            lovedDotsContainer.appendChild(dot);
        }

        lovedTrack.addEventListener('scroll', () => {
            const step = (lovedTrack.scrollWidth - lovedTrack.clientWidth) / (totalLovedDots - 1);
            const index = Math.round(lovedTrack.scrollLeft / step);
            lovedDotsContainer.querySelectorAll('.dot').forEach((d, i) =>
                d.classList.toggle('active', i === index)
            );
        });
    }


    // BURGER

    const burgerBtn = document.getElementById("burgerBtn");
    const offcanvas = document.getElementById("offcanvas");
    const overlay = document.getElementById("overlay");

    function openMenu() {
        offcanvas.classList.add("open");
        overlay.classList.add("show");
        offcanvas.style.display = "flex"; // показуємо меню
    }

    function closeMenu() {
        offcanvas.classList.remove("open");
        overlay.classList.remove("show");
        setTimeout(() => {
            if (!offcanvas.classList.contains("open")) {
                offcanvas.style.display = "none";
            }
        }, 0); // збігається з CSS
    }

    burgerBtn.addEventListener("click", () => {
        if (offcanvas.classList.contains("open")) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    overlay.addEventListener("click", closeMenu);

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && offcanvas.classList.contains("open")) {
            closeMenu();
        }
    });

});