const {createApp,ref}  = Vue;


/*createApp({
    data() {
        return{
            IlustBD:[
                {imageUrl:'images/portfolioCF/illustration_0001.jpg',alt:"illustration_0010",heading:"燕東夏生賀圖",text:"お誕生日おめでとう"},
                {imageUrl:'images/portfolioCF/illustration_0002.jpg',alt:"illustration_0011",heading:"表裏",text:"現實與虛假"},
                {imageUrl:'images/portfolioCF/illustration_0003.jpg',alt:"illustration_0012",heading:"2024萬聖節",text:"吸血鬼和魔女(男)二選一？"},
                {imageUrl:'images/portfolioCF/illustration_0004.jpg',alt:"illustration_0013",heading:"XXX生賀圖",text:"獻給朋友"},
                {imageUrl:'images/portfolioCF/illustration_0005.jpg',alt:"illustration_0014",heading:"紅心芭樂",text:"在現實與虛擬穿梭"},
                {imageUrl:'images/portfolioCF/illustration_0006.jpg',alt:"illustration_0015",heading:"鴆寶",text:"鴆寶我老婆嘿嘿嘿嘿嘿..."},
                {imageUrl:'images/portfolioCF/illustration_0007.jpg',alt:"illustration_0016",heading:"花心的女倫",text:"我也不想暈船啊但他叫我愚民欸..."},
                {imageUrl:'images/portfolioCF/illustration_0008.jpg',alt:"illustration_0017",heading:"IF飯屋集合？",text:"如果他們在西打出現..."},
                {imageUrl:'images/portfolioCF/illustration_0009.jpg',alt:"illustration_0018",heading:"ありがとう　またね",text:"獻給在2022/7/28畢業的黛灰"},

            ]
        }
    }
}).mount("#WorkCF")
*/


createApp({
    data() {
        return {
            IlustBD: [],
            selectedWork: null
        };
    },
    mounted() {
        fetch("/portfolioIlust-data")
            .then((response) => {
                if (!response.ok) {
                    throw new Error(`HTTP error! Status: ${response.status}`);
                }
                return response.json();
            })
            .then((data) => {
                console.log("Received data:", data); // 檢查返回資料
                this.IlustBD = data; // 將資料分配給 IlustBD
            })
            .catch((error) => {
                console.error("加載數據失敗:", error);
            });
    },

    methods: {

        // 開啟作品視窗
        openWork(item) {
            this.selectedWork = item;
            document.body.style.overflow = "hidden";
        },

        // 關閉作品視窗
        closeWork() {
            this.selectedWork = null;
            document.body.style.overflow = "";
        }

    }


}).mount('.portfolioIlust-data');

