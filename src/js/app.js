"use strict";

//  Fancybox
if (typeof Fancybox !== "undefined" && Fancybox !== null) {
    Fancybox.bind("[data-fancybox]", {
        dragToClose: false
    });
}

document.addEventListener("DOMContentLoaded", () => {


    document.addEventListener("click", function (e) {

        const target = e.target;

        const header = document.querySelector('.header');
        const body = document.body;

        if (target.closest('.header__menu-toggler')) {
            header?.classList.toggle('header--open-menu');
            body.classList.toggle('lock-menu');
        }

        if (header?.classList.contains('header--open-menu') && !target.closest('.header')) {
            header.classList.remove('header--open-menu');
            body.classList.remove('lock-menu');
        }
    })

    // faq block

    const faqItems = document.querySelectorAll('.faq__item');
    const faqList = document.querySelector('.faq__list');

    if (faqItems.length > 0) {
        const firstItem = faqItems[0];
        const firstAnswer = firstItem.querySelector('.faq__item-answer');

        firstItem.classList.add('faq__item--active');
        if (firstAnswer) {
            firstAnswer.style.display = 'block';
            firstAnswer.style.removeProperty('style');
        }

        for (let i = 1; i < faqItems.length; i++) {
            const answer = faqItems[i].querySelector('.faq__item-answer');
            if (answer) {
                answer.style.display = 'none';
            }
        }
    }

    faqList?.addEventListener('click', (e) => {
        const target = e.target;
        const faqItem = target.closest('.faq__item');

        if (faqItem) {
            const faqAnswer = faqItem.querySelector('.faq__item-answer');
            const isActive = faqItem.classList.contains('faq__item--active');

            if (isActive) {
                faqItem.classList.remove('faq__item--active');
                faqAnswer.slideUp()
            } else {
                faqItems.forEach(item => {
                    if (item.classList.contains('faq__item--active')) {
                        item.classList.remove('faq__item--active');
                        item.querySelector('.faq__item-answer').slideUp();
                    }
                });

                faqItem.classList.add('faq__item--active');
                faqAnswer.slideDown()
            }
        }
    });



    // floating labels
    document.querySelectorAll('.form__field > .form__control')?.forEach(function (control) {
        function checkValue() {
            if (control.value.length > 0) {
                control.classList.add('_input');
            } else {
                control.classList.remove('_input');
            }
        }

        ['input', 'blur', 'focus', 'change', 'keyup', 'mouseup'].forEach(function (eventName) {
            control.addEventListener(eventName, checkValue);
        });

        checkValue();

        control.addEventListener('animationstart', function (e) {
            if (e.animationName === 'onAutoFillStart' || e.animationName === 'onAutoFillCancel') {
                control.classList.add('_input');
            }
        });
    });


    // sliders

    if (document.querySelector('.reviews__slider')) {
        new Swiper('.reviews__slider', {

            spaceBetween: 20,
            navigation: {
                nextEl: ".reviews__next",
                prevEl: '.reviews__prev'
            },
            pagination: {
                el: '.reviews__pagination',
                clickable: true
            },
            breakpoints: {
                575.98: {
                    slidesPerView: 2,
                },
                991.98: {
                    slidesPerView: 3,
                }
            }
        })
    }



});

HTMLElement.prototype.slideToggle = function (duration, callback) {
    if (this.clientHeight === 0) {
        _s(this, duration, callback, true);
    } else {
        _s(this, duration, callback);
    }
};

HTMLElement.prototype.slideUp = function (duration, callback) {
    _s(this, duration, callback);
};

HTMLElement.prototype.slideDown = function (duration, callback) {
    _s(this, duration, callback, true);
};

function _s(el, duration, callback, isDown) {
    if (typeof duration === 'undefined') duration = 400;
    if (typeof isDown === 'undefined') isDown = false;

    el.style.overflow = "hidden";
    if (isDown) el.style.display = "block";

    const elStyles = window.getComputedStyle(el);

    const elHeight = parseFloat(elStyles.getPropertyValue('height'));
    const elPaddingTop = parseFloat(elStyles.getPropertyValue('padding-top'));
    const elPaddingBottom = parseFloat(elStyles.getPropertyValue('padding-bottom'));
    const elMarginTop = parseFloat(elStyles.getPropertyValue('margin-top'));
    const elMarginBottom = parseFloat(elStyles.getPropertyValue('margin-bottom'));

    const stepHeight = elHeight / duration;
    const stepPaddingTop = elPaddingTop / duration;
    const stepPaddingBottom = elPaddingBottom / duration;
    const stepMarginTop = elMarginTop / duration;
    const stepMarginBottom = elMarginBottom / duration;

    let start;

    function step(timestamp) {
        if (start === undefined) start = timestamp;

        const elapsed = timestamp - start;

        if (isDown) {
            el.style.height = `${stepHeight * elapsed}px`;
            el.style.paddingTop = `${stepPaddingTop * elapsed}px`;
            el.style.paddingBottom = `${stepPaddingBottom * elapsed}px`;
            el.style.marginTop = `${stepMarginTop * elapsed}px`;
            el.style.marginBottom = `${stepMarginBottom * elapsed}px`;
        } else {
            el.style.height = `${elHeight - stepHeight * elapsed}px`;
            el.style.paddingTop = `${elPaddingTop - stepPaddingTop * elapsed}px`;
            el.style.paddingBottom = `${elPaddingBottom - stepPaddingBottom * elapsed}px`;
            el.style.marginTop = `${elMarginTop - stepMarginTop * elapsed}px`;
            el.style.marginBottom = `${elMarginBottom - stepMarginBottom * elapsed}px`;
        }

        if (elapsed >= duration) {
            el.style.height = "";
            el.style.paddingTop = "";
            el.style.paddingBottom = "";
            el.style.marginTop = "";
            el.style.marginBottom = "";
            el.style.overflow = "";
            if (!isDown) el.style.display = "none";
            if (typeof callback === "function") callback();
        } else {
            window.requestAnimationFrame(step);
        }
    }

    window.requestAnimationFrame(step);
}