let gnb = document.querySelector('.navbar');
let navLinks = gsap.utils.toArray('.custom-nav ul li .nav-link:not(.nav-link-not)');
let btnContact = $('.btn-contact');
let btnContactTrigger = $('.btn-contact-trigger');
let contactWrap = $('#popupContact');
let pinedList = document.querySelector('.pined-list');
let pinedInner = document.querySelector('.pined-inner');
let pinSections = gsap.utils.toArray('.pin__item');
let pinSectionsTops = pinSections.map(panel => ScrollTrigger.create({trigger: panel, start: "top top"}));
let home = document.querySelector('#home');
let client = document.querySelector('#client');
let quickMenu = document.querySelector('.quick-menu');
let isActive;


document.addEventListener('scroll', () => {
    headerTopPosi();

});


/* ----------- gsap ȯ�漳�� ���� ----------- */
gsap.config({
	trialWarn: false, // ��� ��Ȱ��ȭ
});


/* ----------- scroll parallax ----------- */
pinSections.forEach((panel, i) => {
    ScrollTrigger.create({
        trigger: panel,
        start: () => panel.offsetHeight < window.innerHeight ? "top top" : "bottom bottom",
        pin: true,
        pinSpacing: false,
        // refreshPriority: -1,
    });
});


/* ----------- ���� �� �޴� (�������� ���� ��) ----------- */
btnContact.on('click', function(e) {
    e.preventDefault()


    isActive = btnContact.hasClass('active')


    if (isActive) {
        btnContact.removeClass('active')
        contactWrap.fadeOut(300)
    } else {
        btnContact.addClass('active')
        contactWrap.fadeIn(300)
    }
});
btnContactTrigger.on('click', function() {
    btnContact.trigger('click');
});


/* ----------- history line ani ----------- */
function historyAni () {
    const hisCon = $('.history-list li');
    let hisConHeight;
    const hisLine = $('.history-line');
    hisCon.each(function (i, item) {
        gsap.to(hisLine, {
            scrollTrigger: {
                trigger: item,
                start: "top 40%",
                scrub: true,
                //markers: true, 
                onEnter: function (progress, direction, isActive) {
                    $(item).addClass("on");
                    hisConHeight = hisCon.eq(i).outerHeight(true)
                    hisLine.css("height", hisCon.eq(i).position().top + hisConHeight + "px");
                },
                onLeaveBack: function () {
                    $(item).removeClass("on");
                    hisConHeight = hisCon.eq(i-1).outerHeight(true)
                    if (i) {
                        hisLine.css("height", hisCon.eq(i-1).position().top + hisConHeight + "px");
                    } else {
                        hisLine.css("height", "0px");
                    }
                }
            },
        });
    })
}


/* ----------- ī�� ��� ----------- */
gsap.to(pinedList, {
    x: -pinedList.clientWidth + pinedInner.clientWidth,
    scrollTrigger: {
        trigger: ".services",
        start: "top top",
        end: `+=${pinedList.clientWidth}`,
        pin: true,
        scrub: 0.1,
    }
});


/* ----------- ��� �޴� ----------- */
function headerTopPosi() {
    let nav_UL_LI_A = document.querySelectorAll('.custom-nav ul li a');
    let nav_UL_LI_A_NOT = document.querySelector('.custom-nav ul li a');


    if (!window.pageYOffset > document.querySelector('.custom-nav').offsetTop) {
        nav_UL_LI_A.forEach((el) => {
            el.classList.remove('active');
        });
        nav_UL_LI_A_NOT.classList.add('active');
        gnb.classList.remove('stickyadd');
        home.style.transform = 'translate(0px, 0px)';
        // home.style.filter = 'unset';
        client.style.cssText = `background-color: rgb(39 38 38 / 70%);`;
        quickMenu.style.display = 'none';
    } else {
        gnb.classList.add('stickyadd');
        home.style.transform = 'unset';
        // home.style.filter = 'blur(2px)';
        client.style.cssText = `background-color: rgb(39 38 38 / 100%);`;
        quickMenu.style.display = 'block';
    }
}


/* ----------- ��� �޴� �ش� �������� ��ũ �̵� ----------- */
navLinks.forEach(link => {
    let navLink_href = document.querySelector(link.getAttribute("href")),


        linkTarget = ScrollTrigger.create({
            trigger: navLink_href,
            start: "top top"
        });


    ScrollTrigger.create({
        trigger: navLink_href,
        start: "top center",
        end: "bottom center",
        refreshPriority: -1, // �ش� �������� ���ΰ�ħ�ϸ� pin ��ġ ����� ���� ���
        onToggle: self => setActive(link)
    });


    link.addEventListener('click', e => {
        e.preventDefault();
        gsap.to(window, {duration: 1, scrollTo: linkTarget.start, overwrite: 'auto'});
    });
});


function setActive(link) {
    navLinks.forEach(el => el.classList.remove('active'));
    link.classList.add('active');
}


/* ----------- �ؽ�Ʈ �Ѹ� ��� ----------- */
function initrllLst(listTag, listIdx) {
    let hgtlst = 0
    let boxlst = $(listTag).find('.text-rolling')
    let boxli = $(boxlst).find('p')
    let isAnimated = true
    let rollTime = 1200
    let delayTime = 800


    hgtlst = $(listTag).find('p').outerHeight();
    $(listTag).css('height', hgtlst * listIdx);


    if (boxli.length === 1) { return }


    function rollingList() {
        boxlst.animate({ 'top': - hgtlst }, rollTime, function() {
            boxlst.append($(listTag).find('p').first().clone());
            boxlst.css('top', '0px');
            $(listTag).find('p').first().remove();
        });
    }


    function checkAnimationStatus() {
        rollingList()


        let intervalId = setInterval(function() {
            if (isAnimated) {
                rollingList()
            }
        }, rollTime + delayTime)
        return intervalId
    }


    $(listTag).on('mouseenter', function() {isAnimated = false})
    $(listTag).on('mouseleave', function() {isAnimated = true})


    var rollingIntervalId = checkAnimationStatus()
}


/* ----------- �ؽ�Ʈ Ÿ�Ժ� ��� ----------- */
// let motionEffect_1 = document.querySelector('.motion-effect-1 .motion-dummy');
// motionEffect_1.innerHTML = motionEffect_1.textContent.replace(/\S/g, '<span class="dummy">$&</span>');
// anime.timeline({
//  loop: false
// }).add({
//  targets: '.motion-effect-1 .motion-line',
//  scaleX: [0, 1],
//  opacity: [0.5, 1],
//  easing: "easeInOutExpo",
//  duration: 2000
// }).add({
//  targets: '.motion-effect-1 .dummy',
//  opacity: [0, 1],
//  translateX: [40, 0],
//  translateZ: 0,
//  scaleX: [0.3, 1],
//  easing: "easeOutExpo",
//  duration: 8000,
//  offset: '-=600',
//  delay: (el, i) => 150 + 25 * i
// }).add({
//  targets: '.motion-effect-1',
//  opacity: 1,
//  duration: 8000,
//  easing: "easeOutExpo",
//  delay: 8000,
// });


/* ----------- �ؽ�Ʈ Ÿ�Ժ� ��� ----------- */
let motionEffect_2 = document.querySelector('.motion-effect-4 .motion-dummy');
motionEffect_2.innerHTML = motionEffect_2.textContent.replace(/\S/g, '<span class="dummy">$&</span>');
anime.timeline({
    loop: false
}).add({
    targets: '.motion-effect-4 .motion-line',
    scaleX: [0, 1],
    opacity: [0.5, 1],
    easing: "easeInOutExpo",
    duration: 2000
}).add({
    targets: '.motion-effect-4 .motion-dummy .dummy',
    scale: [4, 1],
    opacity: [0, 1],
    translateZ: 0,
    easing: "easeOutExpo",
    duration: 2000,
    delay: (el, i) => 70 * i
}).add({
    targets: '.motion-effect-4 .motion-dummy',
    opacity: 1,
    duration: 1000,
    easing: "easeOutExpo",
    delay: 1500
});


setTimeout(() => {
    anime.timeline({
        loop: true
    }).add({
        targets: '.motion-effect-2 .motion-dummy-1',
        opacity: [0, 1],
        scale: [0.2, 1],
        duration: 800
    }).add({
        targets: '.motion-effect-2 .motion-dummy-1',
        opacity: 0,
        scale: 3,
        duration: 600,
        easing: "easeInExpo",
        delay: 500
    }).add({
        targets: '.motion-effect-2 .motion-dummy-2',
        opacity: [0, 1],
        scale: [0.2, 1],
        duration: 800
    }).add({
        targets: '.motion-effect-2 .motion-dummy-2',
        opacity: 0,
        scale: 3,
        duration: 600,
        easing: "easeInExpo",
        delay: 500
    }).add({
        targets: '.motion-effect-2 .motion-dummy-2-same',
        opacity: [0, 1],
        scale: [0.2, 1],
        duration: 800
    }).add({
        targets: '.motion-effect-2 .motion-dummy-2-same',
        opacity: 0,
        scale: 3,
        duration: 600,
        easing: "easeInExpo",
        delay: 500
    }).add({
        targets: '.motion-effect-3 .motion-dummy',
        scale: [14, 1],
        opacity: [0, 1],
        easing: "easeOutCirc",
        duration: 800,
        delay: (el, i) => 800 * i
    }).add({
        targets: '.motion-effect-3',
        opacity: 0,
        duration: 1000,
        easing: "easeOutExpo",
        delay: 1000
    });
}, 4000);


$(document).ready(function () {
    let mousemoveTimer;


    /* ----------- ���콺 Ŀ�� ȿ�� ----------- */
    document.addEventListener('mousemove',(e) => {
        let cursor = document.querySelector('.cursor');


        if (cursor.classList.contains('stopped')) {
            cursor.classList.remove('stopped');
        }


        TweenMax.to('.cursor', 0.5, {
            'transform': 'translate('+ e.clientX +'px,'+ e.clientY +'px)',
            ease: "Power.easeOut",
        });


        if (mousemoveTimer !== undefined) {
            clearTimeout(mousemoveTimer);
        }
        mousemoveTimer = setTimeout(() => {
            cursor.classList.add('stopped')
        }, 1500);
    });


    /* ----------- �����ϱ� �� ----------- */
    $('.contact-tab button').on('click', function() {
        $('.contact-tab button').removeClass('active');
        $(this).addClass('active');
        
        let dataTarget = $(this).attr('data-rel');


        $('#'+dataTarget).fadeIn().siblings('.contact-tab-info').hide();


        if ($('#'+dataTarget).css('display') === 'block') {
            if (window.daum?.roughmap) kakaoMapCall();
        }


        return false;
    });


    function kakaoMapCall() {
        $('.wrap_map:nth-child(odd), .wrap_controllers').remove();


        new daum.roughmap.Lander({
            "timestamp" : "1707197836419",
            "key" : "2izmh",
        }).render();
    }


    /* ----------- story ���� ----------- */
    if ($('.storyList').length) {
        $('.storyList').slick({
            dots: false,
            infinite: true,
            speed: 300,
            slidesToShow: 1,
            slidesToScroll: 1,
            draggable: true,
            prevArrow: '#story .btnArea .prev',
            nextArrow: '#story .btnArea .next',
            asNavFor: '.storyTxt',
            responsive: [
                {
                    breakpoint: 961,
                    settings: {
                        slidesToShow: 1,
                        slidesToScroll: 1
                    }
                },
            ]
        });
    }
    if ($('.storyTxt').length) {
        $('.storyTxt').slick({
            dots: false,
            infinite: true,
            speed: 300,
            slidesToShow: 1,
            draggable: true,
            fade: true,
            asNavFor: '.storyList',
            arrows: false
        });
    }


    AOS.init();
    historyAni();
    initrllLst($('.text-rolling-wrap'),1);
});



$(document).on('resize', function() {
    historyAni();
});