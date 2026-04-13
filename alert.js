/* 
Created by: Steve Chipman | http://slayeroffice.com/
Modified for Grade Checker assignment
*/

var ALERT_TITLE = "Grade Checker";
var ALERT_BUTTON_TEXT = "Exit";

if (document.getElementById) {
  window.alert = function(txt) {
    createCustomAlert(txt);
  };
}

window.onload = function() {
  var form = document.getElementById("gradeForm");
  if (form) {
    form.onsubmit = checkGrade;
  }
};

function createCustomAlert(txt) {
  var d = document;

  if (d.getElementById("modalContainer")) return;

  var mObj = d.body.appendChild(d.createElement("div"));
  mObj.id = "modalContainer";
  mObj.style.height = document.documentElement.scrollHeight + "px";

  var alertObj = mObj.appendChild(d.createElement("div"));
  alertObj.id = "alertBox";
  alertObj.style.top = "120px";
  alertObj.style.left = Math.max((window.innerWidth - 340) / 2, 20) + "px";

  var h1 = alertObj.appendChild(d.createElement("h1"));
  h1.appendChild(d.createTextNode(ALERT_TITLE));

  var msg = alertObj.appendChild(d.createElement("p"));
  msg.innerHTML = txt;

  var btn = alertObj.appendChild(d.createElement("a"));
  btn.id = "closeBtn";
  btn.appendChild(d.createTextNode(ALERT_BUTTON_TEXT));
  btn.href = "#";
  btn.onclick = function() {
    removeCustomAlert();
    return false;
  };
}

function removeCustomAlert() {
  var modal = document.getElementById("modalContainer");
  if (modal) {
    document.body.removeChild(modal);
  }
}

function checkGrade(event) {
  if (event) {
    event.preventDefault();
  }

  var gradeInput = document.getElementById("grade");
  var grade = Number(gradeInput.value);
  var message = "";

  if (gradeInput.value === "" || isNaN(grade) || grade < 0 || grade > 100) {
    alert("Please enter a valid grade between 0 and 100.");
    return false;
  }

  if (grade >= 90) {
    message = "Congratulations you received an A " + grade;
  } else if (grade >= 80) {
    message = "Nice job B " + grade;
  } else if (grade >= 70) {
    message = "You got a C " + grade;
  } else if (grade >= 60) {
    message = "Grade D " + grade;
  } else {
    message = "F, you failed " + grade;
  }

  alert(message);
  return false;
}