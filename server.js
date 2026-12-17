var express = require("express");
var server = express();

server.use(express.static(__dirname + "/portfolio"));


var DB = require("nedb-promises");
var profolioIlust = DB.create(__dirname+"/profolioIlust.db");

var DB = require("nedb-promises");
var profolioMotion = DB.create(__dirname+"/profolioMotion.db");

profolioIlust.insert([
])

profolioMotion.insert([
    /*{
        "thumbnailUrl":"images/motion/thumbnail_0001.jpg",
        "videoUrl":"images/motion/video_0001.mp4",
        "alt":"motion_0001",
        "heading":"薯條控",
        "date":"2023-01-01",
        "category":"2D Animation",
        "text":"薯條夢女日常",
    }*/
])

server.get("/portfolioIlust-data", (req,res)=>{
    //DB
    profolioIlust.find({}).then(results=>{
      if(results != null){
           res.send(results);
      }else{
          res.send("Error!");
      }
    })
})

server.get("/portfolioMotion-data", (req,res)=>{
    //DB
    profolioMotion.find({}).then(results=>{
      if(results != null){
           res.send(results);
      }else{
          res.send("Error!");
      }
    })
})



server.listen(80, () => {
    console.log("Server is running at port 80.");
});