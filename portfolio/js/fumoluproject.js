
/* ========================================
   VIDEO SETTINGS
======================================== */

// 如果影片是 30fps，改成 30
// 如果影片是 29.97fps，維持這個設定
const VIDEO_FPS = 24;


// 將時間對齊到最近的一個影片影格
function frameTime(time) {
    return Math.round(time * VIDEO_FPS) / VIDEO_FPS;
}


/* ========================================
   YOKAI DATA
======================================== */

const yokaiData = [

    {
        id: "moshenzi",
        name: "魔神仔",
        image: "images/fumolu/outside/montest.png",
        video: "images/fumolu/inside/montest.mp4",
        description: "是新手教學的敵人，也是第一到第三章節的小怪之一。最常見的也最為大眾所知的妖怪，外表像是青色的猴子，據說會對在山裡迷路的人惡作劇，誘騙人們食用昆蟲植物，是台灣非常具本土特色的妖怪。",
        actions: [
            { name: "出場", startTime: 0, endTime: 2.5 },
            { name: "待機", startTime: 1, endTime: 8.5 },
            { name: "攻擊", startTime: 8.5, endTime: 10 },
            { name: "受傷", startTime: 10, endTime: 11 },
            { name: "死亡", startTime: 11, endTime: 12 }
        ]
    },

    {
        id: "blackdog",
        name: "黑狗精",
        image: "images/fumolu/outside/blackdog.png",
        video: "images/fumolu/inside/blackdog.mp4",
        description: "傳說由台灣土狗骨幻化而成，性格相當頑皮囂張，經常在出現的地區作祟、擾亂民眾生活，甚至趁神明不在時，溜進廟裡​裝神弄鬼、偷吃供品。",
        actions: [
            { name: "出場", startTime: 0, endTime: 2.5 },
            { name: "待機", startTime: 1, endTime: 2.5 },
            { name: "攻擊", startTime: 2.5, endTime: 4 },
            { name: "受傷", startTime: 4, endTime: 5 },
            { name: "死亡", startTime: 5, endTime: 7 }
        ]
    },

    {
        id: "feitou",
        name: "飛顱妖",
        image: "images/fumolu/outside/feitou.png",
        video: "images/fumolu/inside/feitou.mp4",
        description: "來自死者的怨靈，據說，有人不尊重死者的遺體、偷盜頭顱，飛顱妖就會來作祟，並且會進入夢中，帶來災厄和詛咒。",
        actions: [
            { name: "出場", startTime: 0, endTime: 2.5 },
            { name: "待機", startTime: 1, endTime: 3 },
            { name: "攻擊", startTime: 3, endTime: 4.5 },
            { name: "受傷", startTime: 4.5, endTime: 5.5 },
            { name: "死亡", startTime: 5.5, endTime: 7.5 }
        ]
    },

    {
        id: "diniu",
        name: "地牛",
        image: "images/fumolu/outside/diniu.png",
        video: "images/fumolu/inside/diniu.mp4",
        description: "傳說中居於地底、以身承載大地。長時間在沉睡，當牠受到驚擾、身體發癢而翻動身體時，地面便隨之震動，形成地震，稱為「地牛翻身」。早年人們會以呼喊或儀式安撫地牛，祈求天地平靜。",
        actions: [
            { name: "出場", startTime: 0, endTime: 2.5 },
            { name: "待機", startTime: 1, endTime: 3 },
            { name: "攻擊", startTime: 3, endTime: 4.5 },
            { name: "受傷", startTime: 4.5, endTime: 5.5 },
            { name: "死亡", startTime: 5.5, endTime: 8 }
        ]
    },

    {
        id: "tigeraunt",
        name: "虎姑婆",
        image: "images/fumolu/outside/tigeraunt.png",
        video: "images/fumolu/inside/tigeraunt.mp4",
        description: "台灣家喻戶曉的民間傳說妖怪，山上的老虎精化身為老太婆，下山躲到一戶人家門外，趁其大人不在家時，誘騙小孩開門並吃掉。早期父母會以此故事告誡孩子不要輕信陌生人、不要夜晚在外遊蕩，後常被用來哄騙小孩趕快入睡。",
        actions: [
            { name: "出場", startTime: 0, endTime: 2.5 },
            { name: "待機", startTime: 2.5, endTime: 4.5 },
            { name: "攻擊", startTime: 4.5, endTime: 7 },
            { name: "受傷", startTime: 7, endTime: 8 },
            { name: "死亡", startTime: 8, endTime: 10.5 }
        ]
    },

    {
        id: "toad",
        name: "石蟾蜍",
        image: "images/fumolu/outside/toad.png",
        video: "images/fumolu/inside/toad.mp4",
        description: "位於新竹的油羅溪，外表如同巨石。傳聞中有人在蟾蜍石上小便，當晚，蟾蜍石便動了，然而第二天並無動靜，直到第三天，一隻水牛在蟾蜍石附近消失，村民協尋時，蟾蜍石張大嘴，將人一口吞下去。",
        actions: [
            { name: "出場", startTime: 0, endTime: 2.5 },
            { name: "待機", startTime: 2.5, endTime: 4.5 },
            { name: "攻擊", startTime: 4.5, endTime: 6.5 },
            { name: "受傷", startTime: 6.5, endTime: 7.5 },
            { name: "死亡", startTime: 7.5, endTime: 10 }
        ]
    },

    {
        id: "hooksnake",
        name: "鉤蛇",
        image: "images/fumolu/outside/hooksnake.png",
        video: "images/fumolu/inside/hooksnake.mp4",
        description: "傳說棲息於臺灣北部與中部深山的巨型怪蛇，身形蜿蜒如山，力大無窮。牠以長尾纏繞水鹿等大型獵物，待其窒息後一口吞食，曾有鄭經入山時目睹其吞鹿之說。夜深若聞遠方如鐘鼓般的鳴響，便被認為是鉤蛇的夜吼。",
        actions: [
            { name: "待機", startTime: 0, endTime: 2 }
        ]
    },

    {
        id: "parrot",
        name: "鸚哥",
        image: "images/fumolu/outside/parrot.png",
        video: "images/fumolu/inside/parrot.mp4",
        description: "相傳有鸚哥石妖鳥作祟，能吐出彌天毒霧。鄭氏軍隊途經此處，向鸚哥石開砲，擊碎妖怪頭首。雖然鸚哥妖怪斃命，但其石仍有異毒殘留，不可靠近。因邪咒作祟，原本四散的殘存怨念被強行聚集，使其化為異變之形「鸚哥」。其身如石如鳥，振翼時毒霧再現，山谷晝夜昏暗，被視為石妖怨恨凝成的復仇之身。",
        actions: [
            { name: "待機", startTime: 0, endTime: 2 },
            { name: "離場", startTime: 2, endTime: 4 }
        ]
    }

];


/* ========================================
   TAOIST DATA
======================================== */

// 道士動作時間尚未提供，之後填入實際影片時間
const taoistActionGroups = [

    {
        category: "CHARACTER",
        actions: [
            { name: "待機", startTime: 1.75, endTime: 3.5 },
            { name: "移動", startTime: 3, endTime: 5.5 },
            { name: "衝刺", startTime: 5.5, endTime: 8 },
            { name: "瞬移", startTime: 8, endTime: 10.5 },
            { name: "受傷", startTime: 10.5, endTime: 11.79 }
        ]
    },

    {
        category: "SHIELD",
        actions: [
            { name: "釋放", startTime: 12, endTime: 13.5 },
            { name: "受擊", startTime: 13.5, endTime: 15 },
            { name: "破壞", startTime: 15.15, endTime: 17 }
        ]
    },

    {
        category: "DEBUFF",
        actions: [
            { name: "禁錮", startTime: 17, endTime: 21 },
            { name: "虛弱", startTime: 22, endTime: 24 },
            { name: "流血", startTime: 26, endTime: 28 }
        ]
    },

    {
        category: "ATTACK",
        actions: [
            { name: "火屬", startTime: 29.5, endTime: 32.5 },
            { name: "水屬", startTime: 32.5, endTime: 35.5 },
            { name: "木屬", startTime: 35.5, endTime: 38.5 },
            { name: "冰屬", startTime: 38.5, endTime: 41.5 },
            { name: "雷屬", startTime: 41.5, endTime: 44.5 },
        ]
    }
    
];

const taoistVideoSrc = "images/fumolu/inside/taoist-full.mp4";


/* ========================================
   ELEMENTS
======================================== */

const yokaiGrid = document.getElementById("yokai-grid");

const yokaiModal = document.getElementById("yokai-modal");
const yokaiVideo = document.getElementById("yokai-video");
const yokaiName = document.getElementById("yokai-name");
const yokaiCategory = document.getElementById("yokai-category");
const yokaiDescription = document.getElementById("yokai-description");
const yokaiActions = document.getElementById("yokai-actions");

const taoistModal = document.getElementById("taoist-modal");
const taoistVideo = document.getElementById("taoist-video");
const taoistActionsBox = document.getElementById("taoist-actions");

let activeVideo = null;
let activeAction = null;


/* ========================================
   PROMOTIONAL VIDEO
======================================== */

const promoSlides = document.querySelectorAll(".promo-slide");
const promoSection = document.getElementById("promo");

let promoIndex = 0;
let promoAutoPlayed = false;


function showPromo(index) {

    promoSlides.forEach((slide, i) => {

        const video = slide.querySelector("video");

        slide.classList.toggle("active", i === index);

        video.pause();

    });

    promoIndex = index;

    const currentVideo =
        promoSlides[promoIndex].querySelector("video");

    // 手動切換時，從頭播放並開啟聲音
    currentVideo.currentTime = 0;
    currentVideo.muted = false;
    currentVideo.volume = 0.5;

    currentVideo.play().catch(() => {});

    document.getElementById("promo-counter").textContent =
        `${String(index + 1).padStart(2, "0")} / ${String(promoSlides.length).padStart(2, "0")}`;

}

document.getElementById("promo-prev").addEventListener("click", () => {

    showPromo(
        (promoIndex - 1 + promoSlides.length) % promoSlides.length
    );

});


document.getElementById("promo-next").addEventListener("click", () => {

    showPromo(
        (promoIndex + 1) % promoSlides.length
    );

});


/* 進入畫面時自動播放一次，預設靜音 */

const promoObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting && !promoAutoPlayed) {

            promoAutoPlayed = true;

            const video =
                promoSlides[promoIndex].querySelector("video");

            video.muted = true;
            video.play().catch(() => {});

        }

    });

}, {
    threshold: 0.4
});


promoObserver.observe(promoSection);


/* ========================================
   YOKAI CARDS
======================================== */

yokaiData.forEach(yokai => {

    const card = document.createElement("button");

    card.type = "button";
    card.className = `yokai-card yokai-${yokai.id}`;

    card.innerHTML = `
        <div class="yokai-image-wrap">
            <img
                class="yokai-image"
                src="${yokai.image}"
                alt="${yokai.name}"
                loading="lazy">
        </div>

        <h3>${yokai.name}</h3>
    `;

    card.addEventListener("click", () => {
        openYokai(yokai);
    });

    yokaiGrid.appendChild(card);

});


/* ========================================
   MODAL
======================================== */

function openModal(modal) {

    modal.classList.add("open");
    document.body.style.overflow = "hidden";

}


function closeModal(modal) {

    modal.classList.remove("open");
    document.body.style.overflow = "";

}


function stopVideo(video) {

    video.pause();
    video.removeAttribute("src");
    video.load();

    if (activeVideo === video) {
        activeVideo = null;
        activeAction = null;
    }

}


/* 點擊背景或關閉按鈕 */

document.querySelectorAll("[data-close]").forEach(button => {

    button.addEventListener("click", () => {

        if (button.dataset.close === "yokai") {
            closeYokai();
        }

        if (button.dataset.close === "taoist") {
            closeTaoist();
        }

    });

});


/* ESC 關閉 */

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        if (yokaiModal.classList.contains("open")) {
            closeYokai();
        }

        if (taoistModal.classList.contains("open")) {
            closeTaoist();
        }

    }

});


/* ========================================
   ACTION BUTTONS
======================================== */

function createActionButtons(actions, container, video) {

    container.innerHTML = "";

    actions.forEach(action => {

        const button = document.createElement("button");

        button.type = "button";
        button.className = "action-btn";
        button.textContent = action.name;

        button.addEventListener("click", () => {

            container.querySelectorAll(".action-btn").forEach(item => {
                item.classList.remove("active");
            });

            button.classList.add("active");

            playAction(action, video);

        });

        container.appendChild(button);

    });

}

function createTaoistButtons() {

    taoistActionsBox.innerHTML = "";

    taoistActionGroups.forEach(group => {

        const groupBox = document.createElement("div");
        groupBox.className = "action-group";

        const title = document.createElement("h4");
        title.className = "action-group-title";
        title.textContent = group.category;

        const buttons = document.createElement("div");
        buttons.className = "action-buttons";

        group.actions.forEach(action => {

            const button = document.createElement("button");

            button.type = "button";
            button.className = "action-btn";
            button.textContent = action.name;

            button.addEventListener("click", () => {

                taoistActionsBox
                    .querySelectorAll(".action-btn")
                    .forEach(item => item.classList.remove("active"));

                button.classList.add("active");

                playAction(action, taoistVideo);

            });

            buttons.appendChild(button);

        });

        groupBox.appendChild(title);
        groupBox.appendChild(buttons);

        taoistActionsBox.appendChild(groupBox);

    });

}


/* ========================================
   ACTION PLAYBACK AND LOOP
======================================== */

function playAction(action, video) {

    activeVideo = video;
    activeAction = action;

    video.loop = false;

    const start = frameTime(action.startTime);

    // 等影片完成定位後才播放，避免還沒跳到位置就開始
    video.pause();

    if (video.readyState >= 1) {

        video.currentTime = start;

        video.play().catch(() => {});

    } else {

        video.addEventListener("loadedmetadata", () => {

            video.currentTime = start;
            video.play().catch(() => {});

        }, { once: true });

    }

}


/* 使用影格更新檢查循環位置 */

function checkActionLoop() {

    if (
        activeVideo &&
        activeAction &&
        !activeVideo.paused &&
        !activeVideo.seeking
    ) {

        const end = frameTime(activeAction.endTime);

        if (activeVideo.currentTime >= end - (1 / VIDEO_FPS)) {

            activeVideo.currentTime =
                frameTime(activeAction.startTime);

        }

    }

    requestAnimationFrame(checkActionLoop);

}

requestAnimationFrame(checkActionLoop);


/* 點擊影片畫面：暫停／繼續 */

[yokaiVideo, taoistVideo].forEach(video => {

    video.addEventListener("click", () => {

        if (video.paused) {
            video.play().catch(() => {});
        } else {
            video.pause();
        }

    });

});


/* ========================================
   YOKAI MODAL
======================================== */

function openYokai(yokai) {

    stopVideo(yokaiVideo);
    stopVideo(taoistVideo);

    yokaiCategory.textContent = "YOKAI";
    yokaiName.textContent = yokai.name;
    yokaiDescription.textContent = yokai.description;

    yokaiVideo.src = yokai.video;
    yokaiVideo.loop = true;

    activeVideo = yokaiVideo;
    activeAction = null;

    createActionButtons(
        yokai.actions,
        yokaiActions,
        yokaiVideo
    );

    openModal(yokaiModal);

    // 載入完成後，從頭播放整支影片
    yokaiVideo.addEventListener("loadedmetadata", () => {

        yokaiVideo.currentTime = 0;
        yokaiVideo.play().catch(() => {});

    }, { once: true });

    yokaiVideo.load();
}


function closeYokai() {

    stopVideo(yokaiVideo);
    closeModal(yokaiModal);

}


/* ========================================
   TAOIST MODAL
======================================== */

const taoistPreview = document.getElementById("taoist-preview");

document.getElementById("open-taoist").addEventListener("click", () => {

    stopVideo(yokaiVideo);
    stopVideo(taoistVideo);

    taoistVideo.src = taoistVideoSrc;
    taoistVideo.loop = true;

    taoistVideo.addEventListener("loadedmetadata", () => {
        taoistVideo.currentTime = 0;
        taoistVideo.play().catch(() => {});
    }, { once: true });

    taoistVideo.load();

    activeVideo = taoistVideo;
    activeAction = null;

    createTaoistButtons(
        
        taoistActionGroups,
        taoistActionsBox,
        taoistVideo
    );

    openModal(taoistModal);

});


function closeTaoist() {

    stopVideo(taoistVideo);
    closeModal(taoistModal);

}


/* 道士預覽：進入畫面播放，離開畫面暫停 */

const taoistObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting && !taoistModal.classList.contains("open")) {

            taoistPreview.play().catch(() => {});

        } else {

            taoistPreview.pause();

        }

    });

}, {
    threshold: 0.35
});


taoistObserver.observe(taoistPreview);



/* ========================================
   GAME VISUALS SLIDER
======================================== */

const visualItems = document.querySelectorAll(".visual-item");
const visualPrev = document.getElementById("visual-prev");
const visualNext = document.getElementById("visual-next");

const visualName = document.getElementById("visual-name");
const visualCounter = document.getElementById("visual-counter");

const visualLightbox = document.getElementById("visual-lightbox");
const visualLightboxContent = document.getElementById("visual-lightbox-content");
const visualLightboxClose = document.getElementById("visual-lightbox-close");

const visualTitles = [
    "MOTION POSTER",
    "GAMEPLAY 01",
    "GAMEPLAY 02",
    "CARD SHOP"
];

let visualIndex = 0;

function updateVisualSlider() {

    const total = visualItems.length;

    visualItems.forEach((item, index) => {

        // 先移除所有位置分類
        item.classList.remove(
            "is-active",
            "is-prev",
            "is-next"
        );

        // 目前項目
        if (index === visualIndex) {
            item.classList.add("is-active");
        }

        // 前一個項目
        else if (index === (visualIndex - 1 + total) % total) {
            item.classList.add("is-prev");
        }

        // 下一個項目
        else if (index === (visualIndex + 1) % total) {
            item.classList.add("is-next");
        }

        // 非目前項目的影片停止播放
        const video = item.querySelector("video");

        if (video && index !== visualIndex) {
            video.pause();
        }
    });

    // 目前項目的影片播放
    const currentVideo = visualItems[visualIndex].querySelector("video");

    if (currentVideo) {
        currentVideo.muted = true;
        currentVideo.play().catch(() => {});
    }

    visualName.textContent = visualTitles[visualIndex];

    visualCounter.textContent =
        `${String(visualIndex + 1).padStart(2, "0")} / ${String(visualItems.length).padStart(2, "0")}`;
}

// 切換到上一張
visualPrev.addEventListener("click", () => {
    visualIndex = (visualIndex - 1 + visualItems.length) % visualItems.length;
    updateVisualSlider();
});

// 切換到下一張
visualNext.addEventListener("click", () => {
    visualIndex = (visualIndex + 1) % visualItems.length;
    updateVisualSlider();
});

// 點擊左右預覽，也能切換到該項目
visualItems.forEach((item, index) => {

    item.addEventListener("click", () => {

        if (index !== visualIndex) {
            visualIndex = index;
            updateVisualSlider();
            return;
        }

        openVisualLightbox(item);
    });

});

// 初始化輪播
updateVisualSlider();


/* ========================================
   VISUAL LIGHTBOX
======================================== */

// 開啟放大視窗
function openVisualLightbox(item) {

    visualLightboxContent.innerHTML = "";

    const type = item.dataset.type;
    const originalMedia = item.querySelector(".visual-media");

    let media;

    if (type === "video") {

        media = document.createElement("video");

        media.src = originalMedia.currentSrc || originalMedia.src;
        media.autoplay = true;
        media.loop = true;
        media.muted = true;
        media.playsInline = true;

    } else {

        media = document.createElement("img");

        media.src = originalMedia.src;
        media.alt = originalMedia.alt;

    }

    visualLightboxContent.appendChild(media);

    visualLightbox.classList.add("open");

    if (type === "video") {
        media.play().catch(() => {});
    }
}

// 關閉放大視窗
function closeVisualLightbox() {

    visualLightbox.classList.remove("open");

    const video = visualLightboxContent.querySelector("video");

    if (video) {
        video.pause();
        video.removeAttribute("src");
        video.load();
    }

    visualLightboxContent.innerHTML = "";
}

visualLightboxClose.addEventListener("click", closeVisualLightbox);

// 點擊黑色背景也能關閉
visualLightbox.addEventListener("click", (event) => {

    if (event.target === visualLightbox) {
        closeVisualLightbox();
    }

});

// ESC 關閉
document.addEventListener("keydown", (event) => {

    if (
        event.key === "Escape" &&
        visualLightbox.classList.contains("open")
    ) {
        closeVisualLightbox();
    }

});

/* ========================================
   SECTION SCROLL ANIMATION
======================================== */

gsap.registerPlugin(ScrollTrigger);

gsap.utils.toArray("#promo, #taoist, #yokai, #game-visuals").forEach(section => {

    gsap.from(section, {
        y:'+=150',
        opacity: 0.3,
        duration: 2,
        ease: "power2.out",

        scrollTrigger: {
            trigger: section,
            end: "top",
            scrub: 2, 
            
        }
    });

});
