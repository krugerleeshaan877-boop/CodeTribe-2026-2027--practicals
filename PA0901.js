function calculatemark(){
    if (marks >= 80 && marks <= 100){
        console.log("level 7");
    }else if (marks >= 70 && marks < 80){
        console.log("level 6");
    }else if (marks >= 60 && marks < 68){
        console.log("level 5");
    }else if (marks >= 50 && marks < 60){
        console.log("level 4");
    }else if (marks >= 40 && marks < 50){
        console.log("level 3");
    }
}
calculatemark(85);