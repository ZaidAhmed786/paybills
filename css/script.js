const questions = document.querySelectorAll(".faq-question");

questions.forEach(question => {
  question.addEventListener("click", () => {
    const answer = question.nextElementSibling;
    const icon = question.querySelector("i");

    // close others
    document.querySelectorAll(".faq-answer").forEach(item => {
      if (item !== answer) {
        item.style.maxHeight = null;
        item.previousElementSibling.querySelector("i").style.transform = "rotate(0deg)";
      }
    });

    if (answer.style.maxHeight) {
      answer.style.maxHeight = null;
      icon.style.transform = "rotate(0deg)";
    } else {
      answer.style.maxHeight = answer.scrollHeight + "px";
      icon.style.transform = "rotate(180deg)";
    }
  });
});
