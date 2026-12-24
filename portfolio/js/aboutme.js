
document.addEventListener("DOMContentLoaded", () => {

    const player = document.querySelector("#aboutVideoPlayer");
    const trigger = document.querySelector("#aboutVideoTrigger");
    const video = document.querySelector("#aboutProfileVideo");

    if (!player || !trigger || !video) return;


    // 點擊縮圖，展開影片
    trigger.addEventListener("click", () => {

        player.classList.add("is-expanded");

        // 等待影片顯示後開始播放
        video.play().catch(error => {
            console.warn("影片播放失敗：", error);
        });

    });

});


    // ========================================
    // 星空背景：產生星點
    // ========================================

    const starfield = document.querySelector("#aboutStarfield");

    if (starfield) {

        const starCount = window.innerWidth <= 767 ? 22 : 36;

        for (let i = 0; i < starCount; i++) {

            const star = document.createElement("span");

            star.classList.add("about-star");

            // 隨機位置與大小
            const x = Math.random() * 100;
            const y = Math.random() * 100;
            const size = Math.random() * 2 + 1;

            // 隨機閃爍速度與延遲
            const duration = Math.random() * 3 + 2;
            const delay = Math.random() * 5;
            const floatDuration = Math.random() * 8 + 6;

            const opacity = Math.random() * 0.45 + 0.3;

            star.style.setProperty("--star-x", `${x}%`);
            star.style.setProperty("--star-y", `${y}%`);
            star.style.setProperty("--star-size", `${size}px`);
            star.style.setProperty("--star-duration", `${duration}s`);
            star.style.setProperty("--star-delay", `${delay}s`);
            star.style.setProperty("--float-duration", `${floatDuration}s`);
            star.style.setProperty("--star-opacity", opacity);

            starfield.appendChild(star);

        }

    }
