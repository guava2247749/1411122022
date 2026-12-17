const {createApp,ref}  = Vue;

createApp({
    data() {
        return{
            portfoliojs:[
                {imageUrl:'images/fumolu/fumolu_icon.jpg',Palt:"illustration_title",Plink:"fumoluproject.html",Pheading:"遊戲專案",Ptext:"伏魔綠"},
                {imageUrl:'images/illust/illustration_0002.jpg',Palt:"aillustration_title",Plink:"Illustration.html",Pheading:"插畫創作",Ptext:"日常畫的小廢圖"},
                {imageUrl:'images/animate_title.png',Palt:"animate_title",Plink:"Motion.html",Pheading:"動態與個人作品",Ptext:"自製GIF循環動畫"},
                
            ]
        }
    }
}).mount("#PortfolioCF")