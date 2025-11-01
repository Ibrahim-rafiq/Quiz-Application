let quesArray = [
  {
    num: 1,
    question: "HTML stands for?",
    options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyperlinks Text Markup", "None of these"],
    answer: "Hyper Text Markup Language",
  },
  {
    num: 2,
    question: "Which type of JavaScript language is?",
    options: ["Object-Oriented", "Object-Based", "Assembly", "High Level"],
    answer: "Object-Based",
  },
  {
    num: 3,
    question: "The 'function' and 'var' are known as?",
    options: ["Keywords", "Data types", "Declaration statements", "Prototypes"],
    answer: "Declaration statements",
  },
];

let userName = document.getElementById("inp_name");
let userEmail = document.getElementById("inp_email");
let userRoll = document.getElementById("inp_roll");
let userInst = document.getElementById("inp_inst");
let part1 = document.querySelector(".part1");
let part2 = document.querySelector(".part2");
let part3 = document.querySelector(".part3");
let part4 = document.querySelector(".part4");

let Ques = document.getElementById("ques");
let Opt = document.getElementById("opt");
let totalQ = document.querySelector(".ttlq");
let numb = document.querySelector(".numb");

let counter = 0;
let correct = 0;

function startNow() {
  if (!userName.value || !userEmail.value || !userRoll.value || !userInst.value) {
    alert("Please fill all fields");
    return;
  }

  part1.style.display = "none";
  part2.style.display = "block";

  document.getElementById("para-name").innerText = userName.value;
  document.getElementById("para-email").innerText = userEmail.value;
  document.getElementById("para-roll").innerText = userRoll.value;
  document.getElementById("para-inst").innerText = userInst.value;

  totalQ.innerText = quesArray.length;
}





function startQuiz(){
  part2.style.display = "none";
  part3.style.display = "block";
  showQuestion();
}

function showQuestion() {
  let q = quesArray[counter];
  numb.innerText = counter + 1;
  Ques.innerText = q.question;
  Opt.innerHTML = "";
  q.options.forEach((opt)=>{
    let li = document.createElement('li');
    li.innerHTML = `<label><input type="radio" value="${opt}" name="answer">${opt}</label>`;
    Opt.appendChild(li);
  })
}

function nextQuestion() {
  let selected = document.querySelector('input[name="answer"]:checked');
  if (!selected) {
    alert("first select the answer");
    return;
  }

  let userAns = selected.value;

  if (userAns === quesArray[counter].answer) {
    correct++;
  }

  counter++;

  if (counter < quesArray.length) {
    showQuestion();
  } else {
    showResult();
  }
}


function showResult() {
  part3.style.display = "none";
  part4.style.display = "block";

  let total = quesArray.length;
  let wrong = total - correct;
  let percentage = ((correct / total) * 100).toFixed(2);

  document.getElementById("res-name").innerText = userName.value;
  document.getElementById("res-email").innerText = userEmail.value;
  document.getElementById("res-roll").innerText = userRoll.value;
  document.getElementById("res-inst").innerText = userInst.value;

  document.getElementById("ttl").innerText = total;
  document.getElementById("ra").innerText = correct;
  document.getElementById("wa").innerText = wrong;
  document.getElementById("perc").innerText = percentage;

  let remark = document.querySelector(".define");
  if (percentage >= 70) remark.innerText = "Excellent! 🎉";
  else if (percentage >= 40) remark.innerText = "Good effort 👍";
  else remark.innerText = "Better luck next time 😔";
}