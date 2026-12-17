// 註冊 GSAP 外掛
gsap.registerPlugin(ScrollTrigger);
gsap.config({
    nullTargetWarn: false
});

// 處理 carousel 效果
gsap.to("#carousel",{
  scrollTrigger:{
      trigger: "#TOP",
      start: "200px",
      end: "400px",
      scrub: 3, 
      markers: false
      
  },
  scale: 0.7,
  opacity: 0.5,
  duration: 5
});

// 處理 star 效果
let mm = gsap.matchMedia();

mm.add(
    {
        isMobile: "(max-width: 767px)",
        isDesktop: "(min-width: 768px)"
    },
    (context) => {

        let { isMobile } = context.conditions;

        const starImg = document.querySelector("#star img");

        // 手機與桌機使用不同的放大倍率
        const starScale = isMobile ? 1.2 : 1.5;
        const finalScale = starScale * 1.5;

        gsap.fromTo("#star",

            // 起點：畫面左側，距離頂端約 1/3
            {
                x: isMobile
                    ? () => -starImg.getBoundingClientRect().width * 0.7
                    : 0,

                y: isMobile
                    ? 0
                    : () => window.innerHeight / 3
            },

            // 終點：完全飛出右下方
            {
                x: () =>
                    window.innerWidth +
                    starImg.getBoundingClientRect().width * finalScale,

                y: isMobile
                    ? () =>
                    window.innerHeight * 0.75 +
                    starImg.getBoundingClientRect().height * finalScale
                    : () =>
                    window.innerHeight * 0.85 +
                    starImg.getBoundingClientRect().height * finalScale,

                scale: finalScale,
                
                ease: "none",

                scrollTrigger: {
                    trigger: "#Transition",
                    start: "top bottom",
                    end: "bottom 95%",
                    scrub: 2,
                    markers: false,//是否顯示動畫的開始和結束位置
                    invalidateOnRefresh: true,

                }
            }
        );

    }
);



let aboutMM = gsap.matchMedia();

aboutMM.add(
    {
        isMobile: "(max-width: 767px)",
        isDesktop: "(min-width: 768px)"
    },
    (context) => {

        let { isMobile } = context.conditions;

        gsap.from("#designer", {
            scrollTrigger: {
                trigger: "#Transition",

                // 桌機保留原本的觸發位置
                start: isMobile 
                    ? "center 70%" 
                    : "center 10%",

                // 手機使用較短的動畫區間
                end: isMobile
                    ? () => "+=" + window.innerHeight * 1.1
                    : "650px",

                scrub: 2,
                markers: false,
                invalidateOnRefresh: false
            },

            scale: 0.5,
            opacity: 0
        });

    }
);
document.documentElement.classList.remove("gsap-pending");

// 處理 PORTFOLIO 效果
gsap.from("#PORTFOLIO",{
  scrollTrigger:{
    trigger: "#PORTFOLIO",
    end: "top",
    scrub: 2, 
    markers: false
  },
  y:'+=100',
  opacity: 0.3,
});

gsap.from("#CONTACT",{
  scrollTrigger:{
    trigger: "#CONTACT",
    end: "top",
    scrub: 2, 
    markers: false
  },
  y:'+=200',
  opacity: 0,
  duration: 2
});

// 處理 分頁 效果
gsap.from("#AllWork",{
  scale: 0.8,
  opacity: 0,
  duration: 1
});


gsap.from("#animation",{
  scale: 0.8,
  opacity: 0,
  duration: 1
});

//處理 About_Me  效果
gsap.from("#About_Me",{
  scale: 0.8,
  opacity: 0,
  duration: 1
});

// 修正載入時的錨點定位
window.addEventListener("load", () => {

    ScrollTrigger.refresh();

    if (window.location.hash) {

        const target = document.querySelector(window.location.hash);
        const navbar = document.querySelector(".navbar");

        if (target) {
            requestAnimationFrame(() => {

                const navbarHeight = navbar
                    ? navbar.offsetHeight
                    : 0;

                const targetPosition =
                    target.getBoundingClientRect().top +
                    window.scrollY -
                    navbarHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: "auto"
                });

            });
        }
    }

});