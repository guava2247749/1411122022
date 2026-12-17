const {createApp,ref}  = Vue;

createApp({
    data() {
        return{
            MotionBD:[ ],
            expandedId: null
        };
    },

    methods: {
        // 展開或收合作品
        toggleWork(id) {
        // 點擊目前已展開的作品，就收合
        if (this.expandedId === id) {
            this.expandedId = null;
            return;
        }

        // 展開指定作品
        this.expandedId = id;

        // 等 Vue 更新畫面後再執行捲動
        this.$nextTick(() => {

            // 只在電腦版自動捲動
            if (window.matchMedia("(min-width: 768px)").matches) {

                const target = document.getElementById("motion-" + id);

                if (target) {
                    target.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });
                }

            }
        });
    }
    },

    mounted() {
        fetch("/portfolioMotion-data")
            .then((response) => {
                if (!response.ok) {
                    throw new Error(`HTTP error! Status: ${response.status}`);
                }
                return response.json();
            })
            .then((data) => {
                console.log("Received data:", data); // 檢查返回資料
                this.MotionBD = data; // 將資料分配給 MotionBD
            })
            .catch((error) => {
                console.error("加載數據失敗:", error);
            });
    }
}).mount('.portfolioMotion-data');