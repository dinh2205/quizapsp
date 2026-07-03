// ======================
// DANH SÁCH CÂU HỎI
// ======================

const questions = [

{
question:"Ai được bầu làm Tổng Bí thư trong Đại hội lần thứ VI của Đảng (15/12 - 18/12/1986)?",
answers:[
"Tôn Đức Thắng",
"Phạm Văn Đồng",
"Nguyễn Văn Linh",
"Trường Chinh"
],
correct:2
},

{
question:"Đại hội đại biểu toàn quốc lần thứ VI (12/1986) của Đảng diễn ra trong bối cảnh như thế nào?",
answers:[
"Cuộc cách mạng khoa học - kỹ thuật đang phát triển mạnh, xu thế đối thoại trên thế giới đang dần thay thế xu thế đối đầu.",
"Liên Xô và các nước xã hội chủ nghĩa đều tiến hành cải tổ sự nghiệp xây dựng chủ nghĩa xã hội.",
"Việt Nam đang bị các đế quốc và thế lực thù địch bao vây, cấm vận và ở trong tình trạng khủng hoảng kinh tế - xã hội.",
"Cả A, B và C."
],
correct:3
},

{
question:"Đại hội VI (12/1986) của Đảng đã rút ra mấy bài học quý báu?",
answers:[
"3 bài học quý báu",
"4 bài học quý báu",
"5 bài học quý báu",
"6 bài học quý báu"
],
correct:1
},

{
question:"Nội dung nào KHÔNG THUỘC nhóm chính sách xã hội được đề ra tại Đại hội VI?",
answers:[
"Kế hoạch hóa dân số, giải quyết việc làm cho người lao động.",
"Thực hiện công bằng xã hội, bảo đảm an toàn xã hội.",
"Chăm lo giáo dục, văn hóa, y tế và chính sách bảo trợ xã hội.",
"Phát triển hệ thống y tế tư nhân, mở rộng đầu tư nước ngoài vào lĩnh vực phúc lợi."
],
correct:3
}

];

// ======================

let current = 0;
let score = 0;

// ======================

const question=document.getElementById("question");
const answers=document.getElementById("answers");

const scoreText=document.getElementById("score");

const currentQuestion=document.getElementById("currentQuestion");
const totalQuestion=document.getElementById("totalQuestion");

const progress=document.getElementById("progressBar");

const popup=document.getElementById("giftPopup");

const gifts=document.querySelectorAll(".gift");

const correctSound=document.getElementById("correctSound");
const wrongSound=document.getElementById("wrongSound");
const giftSound=document.getElementById("giftSound");
const finishSound=document.getElementById("finishSound");

totalQuestion.innerText=questions.length;

// ======================
// HIỂN THỊ CÂU HỎI
// ======================

function loadQuestion(){

let q=questions[current];

question.innerHTML=q.question;

answers.innerHTML="";

currentQuestion.innerText=current+1;

progress.style.width=((current+1)/questions.length)*100+"%";

q.answers.forEach((ans,index)=>{

let btn=document.createElement("button");

btn.className="answer fadeIn";

btn.innerHTML=ans;

btn.onclick=()=>checkAnswer(index);

answers.appendChild(btn);

});

}

// ======================
// KIỂM TRA ĐÁP ÁN
// ======================

function checkAnswer(index){

    const buttons = document.querySelectorAll(".answer");

    // Đúng
    if(index === questions[current].correct){

        buttons.forEach(btn => btn.disabled = true);

        buttons[index].classList.add("correct");

        score++;

        scoreText.innerText = score;

        correctSound.play();

        setTimeout(()=>{

            showGift();

        },800);

    }

    // Sai
    else{

        wrongSound.play();

        buttons[index].classList.add("wrong");

        // khóa nút vừa bấm
        buttons[index].disabled = true;

    }

}


// ======================
// HIỆN POPUP QUÀ
// ======================



function showGift(){

popup.classList.remove("hidden");

}

// ======================
// CHỌN QUÀ
// ======================

gifts.forEach(gift=>{

gift.addEventListener("click",()=>{

if(gift.classList.contains("used")) return;

gift.classList.add("used");

giftSound.play();

popup.classList.add("hidden");

setTimeout(()=>{

nextQuestion();

},500);

});

});

// ======================
// CÂU TIẾP
// ======================

function nextQuestion(){

current++;

if(current>=questions.length){

finishGame();

return;

}

loadQuestion();

}

// ======================
// KẾT THÚC
// ======================

function finishGame(){

finishSound.play();

question.innerHTML="🎉 Chúc mừng bạn đã hoàn thành trò chơi!";

answers.innerHTML=`

<div style="text-align:center;width:100%;">

<h2>Bạn trả lời đúng <span style="color:#7CFF7C;">${score}/${questions.length}</span> câu.</h2>

<br>

<button onclick="location.reload()"
style="
padding:15px 35px;
font-size:20px;
border:none;
border-radius:15px;
background:#4CAF50;
color:white;
cursor:pointer;">
🔄 Chơi lại
</button>

</div>

`;

progress.style.width="100%";

}

// ======================

window.onload=function(){

loadQuestion();

};

function playCorrect(){

    const audio = new AudioContext();

    const osc = audio.createOscillator();

    const gain = audio.createGain();

    osc.type = "triangle";

    osc.frequency.value = 700;

    osc.connect(gain);

    gain.connect(audio.destination);

    osc.start();

    gain.gain.exponentialRampToValueAtTime(
        0.0001,
        audio.currentTime + 0.25
    );

    osc.stop(audio.currentTime + 0.25);

}
function playWrong(){

    const audio = new AudioContext();

    const osc = audio.createOscillator();

    const gain = audio.createGain();

    osc.type = "sawtooth";

    osc.frequency.value = 220;

    osc.connect(gain);

    gain.connect(audio.destination);

    osc.start();

    gain.gain.exponentialRampToValueAtTime(
        0.0001,
        audio.currentTime + 0.35
    );

    osc.stop(audio.currentTime + 0.35);

}