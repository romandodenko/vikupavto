"use strict"
 
   document.addEventListener("click", function (e) {

   const elementInteractive = e.target;

   if (elementInteractive.closest(".init-tab")) {
     const path = elementInteractive.closest(".init-tab").dataset.path;

     document.querySelectorAll(".content-tab").forEach(function (tabContent) {
       tabContent.classList.remove("active")
     })

     document.querySelector(`[data-target="${path}"]`).classList.add("active")
   }

   if (elementInteractive.closest(".popup__exit")) {
     document.querySelector(".content-tab.active") ? document.querySelector(".content-tab.active").classList.remove("active") : '';
   }

   if (elementInteractive.closest(".popup__close")) {
     document.querySelector(".content-tab.active") ? document.querySelector(".content-tab.active").classList.remove("active") : '';
   }
 })

 const benefitsSlider = document.querySelector(".blockbenefits-slider");

 if (benefitsSlider) {
   const benefitsSWiper = new Swiper(benefitsSlider, {
     observer: true,
     observeParents: true,
     watchOverflow: true,
     slidesPerView: 'auto',
     a11y: {
       enabled: false
     },
     direction: 'horizontal',
     mousewheel: {
       sensitivity: 1,
     },
     pagination: {
       el: '.blockbenefits-slider-pagination',
       clickable: true,
     },
     navigation: {
       nextEl: '.blockbenefits-slider-next',
       prevEl: '.blockbenefits-slider-prev',
     },
     breakpoints: {
       320: {
         slidesPerGroup: 1,
         spaceBetween: 10
       },
       991: {
         spaceBetween: 24
       },
       1221: {
         slidesPerGroup: 2,
         spaceBetween: 40
       }
     },
   });

   document.querySelectorAll(".blockbenefits-slider__slide").forEach(function (e, i) {
     if ((i + 1) < 10) {
       e.querySelector(".blockbenefits-slider__slide-num").innerHTML = "0" + (i + 1);
     } else {
       e.querySelector(".blockbenefits-slider__slide-num").innerHTML = i + 1;
     }
   })
 }

 const whatCards = document.querySelectorAll(".what__card");

 if (whatCards) {
   whatCards.forEach(function (e, i) {
     if ((i + 1) < 10) {
       e.querySelector(".what__num").innerHTML = "0" + (i + 1);
     } else {
       e.querySelector(".what__num").innerHTML = i + 1;
     }
   })
 }

 const historySlider = document.querySelector(".history-slider");

 if (historySlider) {
   const historySwiper = new Swiper(historySlider, {
     observer: true,
     observeParents: true,
     watchOverflow: true,
     slidesPerGroup: 2,
     slidesPerView: 'auto',
     a11y: {
       enabled: false
     },
     direction: 'horizontal',
     mousewheel: {
       sensitivity: 1,
     },
     pagination: {
       el: '.history-slider-pagination',
       clickable: true,
     },
     navigation: {
       nextEl: '.history-slider-next',
       prevEl: '.history-slider-prev',
     },
     breakpoints: {
       320: {
         slidesPerGroup: 1,
         spaceBetween: 10
       },
       991: {
         spaceBetween: 24
       },
       1221: {
         slidesPerGroup: 3,
         spaceBetween: 40
       }
     },
   });
 }

 const reviewsSlider = document.querySelector(".reviews-slider");

 if (reviewsSlider) {
   const reviewsSwiper = new Swiper(reviewsSlider, {
     observer: true,
     observeParents: true,
     watchOverflow: true,
     slidesPerGroup: 2,
     slidesPerView: 'auto',
     a11y: {
       enabled: false
     },
     direction: 'horizontal',
     mousewheel: {
       sensitivity: 1,
     },
     pagination: {
       el: '.reviews-slider-pagination',
       clickable: true,
     },
     navigation: {
       nextEl: '.reviews-slider-next',
       prevEl: '.reviews-slider-prev',
     },
     breakpoints: {
       320: {
         slidesPerGroup: 1,
         spaceBetween: 10
       },
       991: {
         spaceBetween: 24
       },
       1221: {
         slidesPerGroup: 3,
         spaceBetween: 40
       }
     },
   });
 }

 const wablon = document.querySelector(".contacts__wablon");
 const contactsContainer = document.querySelector(".contacts__container");

 if (document.body.clientWidth < 992) {
   if (contactsContainer && wablon) {
     contactsContainer.append(wablon);
   }
 }

 const inputs = document.querySelectorAll(".form__input");

 if (inputs) {
   inputs.forEach(function (e) {
     e.addEventListener("input", function () {
       if (e.value !== '') {
         e.closest('.form__wrapper-input').classList.add("fidlick")
       } else {
         e.closest('.form__wrapper-input').classList.remove("fidlick")
       }
     })
   })
 }

 const selector = document.querySelector("#form_ocen").querySelector("input[type='tel']");
 const selectorVikup = document.querySelector("#form_vikup").querySelector("input[type='tel']");
 const im = new Inputmask("+7(999)999-99-99");
 im.mask(selector);
 im.mask(selectorVikup);

 const validator = new JustValidate('#form_ocen', {});

 validator
   .addField('#ocenka_avto_name', [{
     rule: 'required',
     errorMessage: 'Введите ваше имя',
   }, ])
   .addField('#ocenka_avto_marka', [{
     rule: 'required',
     errorMessage: 'Введите марку автомобиля',
   }, ])
   .addField('#ocenka_avto_phone', [{
       rule: 'required',
       value: true,
       errorMessage: 'Введите ваш телефон',
     },
     {
       rule: 'function',
       validator: function () {
         const phone = selector.inputmask.unmaskedvalue();
         return phone.length === 10;
       },
       errorMessage: 'Введите корректный телефон',
     },
   ])
      .addField('#ocenka_avto_info', [{
     validator: (value) => {  
       const ckeckPoint = document.querySelector("#ocenka_avto_info");
       return Boolean(ckeckPoint.checked == true)
     },
     errorMessage: 'Это поле обязательно',
   }, ])  
   .onSuccess((event) => {
     event.target.classList.add("send");

     const name = document.getElementById('ocenka_avto_name').value;
     const phone = document.getElementById('ocenka_avto_phone').value;
     const marka = document.getElementById('ocenka_avto_marka').value;
     const otkydaSend = document.getElementById('iz_kakoy_formi_ocen').value; 

     const botToken = '8498571965:AAFD0rbmqp7JYWJJzdxW-bEU4XfynuiD6yo';
     const chatId = '7097607843';

     const text = `Из формы: ${otkydaSend}, Имя: ${name}, Телефон: ${phone}, Марка: ${marka}`;

     fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
         method: 'POST',
         headers: {
           'Content-Type': 'application/json'
         },
         body: JSON.stringify({
           chat_id: chatId,
           text: text
         })
       })
       .then(response => response.json())
       .then(data => {
         if (data.ok) {
           event.target.classList.remove("send");
           event.target.classList.add("active");
           setInterval(() => {
             event.target.classList.contains("active") ? event.target.classList.remove("active") : '';
           }, 2000)
           event.target.reset();
         } else {
           event.target.classList.remove("send");
           event.target.classList.add("error");
           setInterval(() => {
             event.target.classList.contains("error") ? event.target.classList.remove("error") : '';
           }, 2000)
         }
       })
       .catch(error => {
         event.target.classList.remove("send");
         event.target.classList.add("error");
         setInterval(() => {
           event.target.classList.contains("error") ? event.target.classList.remove("error") : '';
         }, 2000)
       });
   })

 const validators = new JustValidate('#form_vikup', {});

 validators
   .addField('#vikup_avto_name', [{
     rule: 'required',
     errorMessage: 'Введите ваше имя',
   }, ])
   .addField('#vikup_avto_marka', [{
     rule: 'required',
     errorMessage: 'Введите марку автомобиля',
   }, ])
   .addField('#vikup_avto_phone', [{
       rule: 'required',
       value: true,
       errorMessage: 'Введите ваш телефон',
     },
     {
       rule: 'function',
       validator: function () {
         const phone = selectorVikup.inputmask.unmaskedvalue();
         return phone.length === 10;
       },
       errorMessage: 'Введите корректный телефон',
     },
   ])
   .addField('#vikup_avto_info', [{
     validator: (value) => { 
       const ckeckPoint = document.querySelector("#vikup_avto_info");
       return Boolean(ckeckPoint.checked == true)
     },
     errorMessage: 'Это поле обязательно',
   }, ]) 
   .onSuccess((event) => {
     event.target.classList.add("send");

     const name = document.getElementById('vikup_avto_name').value;
     const phone = document.getElementById('vikup_avto_phone').value;
     const marka = document.getElementById('vikup_avto_marka').value;
     const otkydaSend = document.getElementById('iz_kakoy_formi_vikup').value;

     const botToken = '8498571965:AAFD0rbmqp7JYWJJzdxW-bEU4XfynuiD6yo';
     const chatId = '7097607843';

     const text = `Из формы: ${otkydaSend}, Имя: ${name}, Телефон: ${phone}, Марка: ${marka}`;

     fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
         method: 'POST',
         headers: {
           'Content-Type': 'application/json'
         },
         body: JSON.stringify({
           chat_id: chatId,
           text: text
         })
       })
       .then(response => response.json())
       .then(data => {
         if (data.ok) {
           event.target.classList.remove("send");
           event.target.classList.add("active");
           setInterval(() => {
             event.target.classList.contains("active") ? event.target.classList.remove("active") : '';
           }, 2000)
           event.target.reset();
         } else {
           event.target.classList.remove("send");
           event.target.classList.add("error");
           setInterval(() => {
             event.target.classList.contains("error") ? event.target.classList.remove("error") : '';
           }, 2000)
         }
       })
       .catch(error => {
         event.target.classList.remove("send");
         event.target.classList.add("error");
         setInterval(() => {
           event.target.classList.contains("error") ? event.target.classList.remove("error") : '';
         }, 2000)
       });
   })
 