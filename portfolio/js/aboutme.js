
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
