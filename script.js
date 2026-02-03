// ========== Page Navigation ==========

// Page 1 password
function checkPassword1() {
  const pw = document.getElementById('password1').value;
  if(pw === "12914") { // first password
    document.getElementById('page1').classList.remove('active');
    document.getElementById('page2').classList.add('active');
  } else {
    document.getElementById('msg1').innerText = "Wrong password 😌 Try again!";
  }
}

// Page 2 password
function checkPassword2() {
  const pw2 = document.getElementById('password2').value;
  if(pw2 !== "") { // Placeholder: You can customize password after website creation
    document.getElementById('msg2').innerText = "Unlocked!";
  } else {
    document.getElementById('msg2').innerText = "Wrong password 😌 Try again!";
  }
}

// Valentine prank buttons
function valentineAnswer(ans){
  const prankDiv = document.getElementById('prankDiv');
  if(ans === 'no'){
    prankDiv.innerHTML = '<img src="https://media.giphy.com/media/3o6ZtaO9BZHcOjmErm/giphy.gif" width="150"><p>Noooo! 😭 Try again!</p>';
  } else {
    document.getElementById('page2').classList.remove('active');
    document.getElementById('page3').classList.add('active');
  }
}

// ========== Quiz ==========
function checkQuiz(btn, ans){
  const correctClass = 'correct';
  if(ans === '12914' || ans.includes('custom')){
    // correct answer
    btn.style.background = "#ff99cc";
    const allButtons = btn.parentElement.querySelectorAll('button');
    let allCorrect = true;
    allButtons.forEach(b => {
      if(!b.style.background.includes('#ff99cc') && b.textContent != btn.textContent) {
        allCorrect = false;
      }
    });
    if(allCorrect){
      document.getElementById('quizMsg').innerText = "All correct! 🎉 Click below for your surprise!";
      document.getElementById('finalLink').style.display = "inline-block";
    }
  } else {
    // wrong answer
    document.getElementById('quizMsg').innerText = "Oops! Wrong answer, try again!";
  }
}