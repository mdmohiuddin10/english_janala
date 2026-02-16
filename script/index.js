const loadLesson = () => {
  fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((res) => res.json())
    .then((data) => disolayLesson(data.data));
};

const loadLevelWord = (id) => {
  const url = `https://openapi.programming-hero.com/api/level/${id}`;
  fetch(url)
    .then((res) => res.json())
    .then((data) => {
        const clickBtn = document.getElementById(`lesson-btn-${id}`)
           console.log("click btn",clickBtn);
        clickBtn.classList.add("active");
     
      displayLevelWord(data.data);
    });
};

const displayLevelWord = (words) => {
  const wordContainer = document.getElementById("word-container");
  wordContainer.innerHTML = "";
  if (words.length == 0) {
    wordContainer.innerHTML = `
       <div class="text-center col-span-full space-y-3">
       <img class="mx-auto" src="./assets/alert-error.png" alt="">
        <p class="text-sky-400 text-2xl font-bold">Select Next Lesson</p>
        <h2>Select any one Lesson</h2>
      </div>`;
    return;
  }

  words.forEach((word) => {

    const card = document.createElement("div");
    card.innerHTML = `
       <div class="bg-white rounded-xl shadow-sm text-center py-10 px-5 space-y-4">
            <h2 class="font-bold text-2xl">${word.word ? word.word : "no word found"}</h2>
            <p class="font-semibold">meaning / pronunciation </p>
            <div class="text-2xl font-medium font-bangla">${word.meaning ? word.meaning : "no meaning found"} 
            / ${word.pronunciation ? word.pronunciation : "no word found"}</div>
            <div class="flex justify-between items-center">
                <button class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80]">
                <i class="fa-solid fa-circle-info"></i></button>
                <button class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80]">
                <i class="fa-solid fa-volume-high"></i></button>
            </div>
        </div>
        
        `;
    wordContainer.append(card);
  });
};

const disolayLesson = (lessons) => {
  // get the continer $ empty
  const levelContainer = document.getElementById("level-container");
  levelContainer.innerHTML = "";
  // get every lesson
  for (let lesson of lessons) {
    const btnDiv = document.createElement("div");
    btnDiv.innerHTML = `
            <button id="lesson-btn-${lesson.level_no}" onClick="loadLevelWord(${lesson.level_no})" class="btn btn-outline btn-primary">
            <i class="fa-solid fa-book-open"></i>Lesson - ${lesson.level_no}</button>
          
    `;
    levelContainer.append(btnDiv);
  }
};

loadLesson();
