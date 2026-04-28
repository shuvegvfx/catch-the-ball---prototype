var container = document.querySelector("#container");
var hero = document.querySelector("#hero");
var balls = document.querySelector("#balls");
var scoreNum = document.querySelector("#scorenum")
var scoreText = document.querySelector("#score")
var data1 = document.querySelector("#data1")
var data2 = document.querySelector("#data2")




// made this to count and show x, y positions so we can easily collide and use collision function
var ballSpeed = 100
var ballMoveDistance = -100
var heroMoved = 0
var randomNum = 6
var scoreCounter = 0
var ballLeftToRightPosition = 0;
var srandom = 0


var spawnMapping = [0, 40, 80, 120, 160, 200, 240, 280, 320, 360, 400, 440, 480, 520, 550]


scoreNum.innerHTML = scoreCounter;

// this will drop balls
function dropBalls() {
    setInterval(() => {
        if (ballMoveDistance < 560) {
            ballLeftToRightPosition = spawnMapping[srandom];
            balls.style.left = ballLeftToRightPosition + "px";
            balls.style.top = ballMoveDistance + "px";
            ballMoveDistance += 10;
            data1.innerHTML = ballLeftToRightPosition;
            if(ballMoveDistance>500){
                balls.style.backgroundColor = "wheat"
                if(ballLeftToRightPosition===heroMoved || ballLeftToRightPosition===heroMoved+20 || ballLeftToRightPosition===heroMoved-20 || ballLeftToRightPosition===heroMoved+10 || ballLeftToRightPosition===heroMoved-10){
                hero.style.backgroundColor = "orange"
                    if(ballMoveDistance>550){
                        scoreCounter += 1;
                        scoreNum.innerHTML = scoreCounter;}
                }
            } else{
                hero.style.backgroundColor = "black"
            }
        }
        else{
            balls.style.backgroundColor = "yellow"
            ballMoveDistance = -100;
            srandom = Math.floor(Math.random()*spawnMapping.length)
        }
        
    }, ballSpeed)
}


function moveRight() {
    addEventListener("keydown", () => {
        
        if (event.key === "ArrowRight" && heroMoved <= 530) {
            heroMoved += 10;
            hero.style.left = heroMoved + "px";
            data2.innerHTML = heroMoved;
            removeEventListener(moveRight)
        }
    })

}

function moveLeft() {
    addEventListener("keydown", () => {
        if (event.key === "ArrowLeft" && heroMoved >= 10) {
            heroMoved -= 10;
            hero.style.left = heroMoved + "px";
            data2.innerHTML = heroMoved;
            removeEventListener(moveLeft)
        }
    })
}

dropBalls();
moveLeft();
moveRight();