//============================
// DỮ LIỆU CÂU HỎI
//============================

const questions = [

{
question:"Có bao nhiêu con mèo?",
image:"./img/meo1.png",
answers:[4,1,2],
correct:1
},

{
question:"Có bao nhiêu con gà?",
image:"./img/ga3.png",
answers:[3,1,5],
correct:3
},



{
question:"Có bao nhiêu con cá?",
image:"./img/ca2.png",
answers:[2,3,5],
correct:2
},

{
question:"Có bao nhiêu quả táo?",
image:"./img/tao7.png",
answers:[5,6,7],
correct:7
},

{
question:"Có bao nhiêu quả chuối?",
image:"./img/chuoi6.png",
answers:[5,6,7],
correct:6
},

{
question:"Có bao nhiêu cây kem?",
image:"./img/kem4.png",
answers:[3,4,6],
correct:4
},


{
question:"Có bao nhiêu khủng long?",
image:"./img/khunglong5.png",
answers:[4,5,8],
correct:5
},

{
question:"Có bao nhiêu ngôi sao?",
image:"./img/sao8.png",
answers:[8,6,9],
correct:8
}

];

//============================
// BIẾN
//============================

let currentQuestion = 0;
let score = 0;
const soundCorrect = new Audio("./sound/dung.mp3");
const soundWrong = new Audio("./sound/sai.mp3");
//============================
// LẤY CÁC THÀNH PHẦN HTML
//============================

const picture = document.getElementById("picture");

const question = document.getElementById("question");

const btn1 = document.getElementById("btn1");

const btn2 = document.getElementById("btn2");

const btn3 = document.getElementById("btn3");

const scoreText = document.getElementById("score");

const questionNumber = document.getElementById("questionNumber");

const progressBar = document.getElementById("progressBar");

const popup = document.getElementById("popup");

const popupText = document.getElementById("popupText");

const emoji = document.getElementById("emoji");

const nextButton = document.getElementById("nextButton");
//============================
// HIỂN THỊ CÂU HỎI
//============================

function loadQuestion(){

let q = questions[currentQuestion];

question.innerHTML = q.question;

picture.src = q.image;

btn1.innerHTML = q.answers[0];

btn2.innerHTML = q.answers[1];

btn3.innerHTML = q.answers[2];

questionNumber.innerHTML =
"Câu " + (currentQuestion+1) + " / " + questions.length;

progressBar.style.width =
((currentQuestion+1)/questions.length*100)+"%";

}
// Hiển thị câu hỏi đầu tiên
loadQuestion();
//============================
// KIỂM TRA ĐÁP ÁN
//============================

btn1.onclick = function () {
    checkAnswer(questions[currentQuestion].answers[0]);
}

btn2.onclick = function () {
    checkAnswer(questions[currentQuestion].answers[1]);
}

btn3.onclick = function () {
    checkAnswer(questions[currentQuestion].answers[2]);
}
function checkAnswer(answer){

    if(answer == questions[currentQuestion].correct){

        score++;

        scoreText.innerHTML = "⭐ Điểm: " + score;

        soundCorrect.currentTime = 0;
        soundCorrect.play();

        emoji.innerHTML = "😊";
        popupText.innerHTML = "Giỏi lắm!";

    }else{

        soundWrong.currentTime = 0;
        soundWrong.play();

        emoji.innerHTML = "😢";
        popupText.innerHTML = "Chưa đúng đâu, con thử lại nhé!";

    }

    popup.style.display = "flex";

}
//============================
// NÚT CÂU TIẾP THEO
//============================

nextButton.onclick = function () {

    popup.style.display = "none";

    // Nếu đang ở màn hình kết thúc thì không làm gì
    if(currentQuestion >= questions.length){
        return;
    }

    currentQuestion++;

    if(currentQuestion >= questions.length){

        emoji.innerHTML = "🏆";

        popupText.innerHTML =
        "🎉 Chúc mừng!<br><br>Bé đạt <b>" + score + "/10</b> điểm.";

        popup.style.display = "flex";

        nextButton.innerHTML = "🔄 Chơi lại";

        nextButton.onclick = function(){

            popup.style.display = "none";

            currentQuestion = 0;
            score = 0;

            scoreText.innerHTML = "⭐ Điểm: 0";

            nextButton.innerHTML = "➡ Câu tiếp theo";

            // Khôi phục nút mặc định
            nextButton.onclick = nextQuestion;

            loadQuestion();

        };

        return;
    }

    loadQuestion();

}

// Hàm chuyển câu
function nextQuestion(){

    popup.style.display = "none";

    currentQuestion++;

    if(currentQuestion >= questions.length){

        emoji.innerHTML = "🏆";

        popupText.innerHTML =
        "🎉 Chúc mừng!<br><br>Bé đạt <b>" + score + "/10</b> điểm.";

        popup.style.display = "flex";

        nextButton.innerHTML = "🔄 Chơi lại";

        nextButton.onclick = function(){

            popup.style.display = "none";

            currentQuestion = 0;
            score = 0;

            scoreText.innerHTML = "⭐ Điểm: 0";

            nextButton.innerHTML = "➡ Câu tiếp theo";

            nextButton.onclick = nextQuestion;

            loadQuestion();

        };

        return;
    }

    loadQuestion();

}

// Gán nút lần đầu
nextButton.onclick = nextQuestion;