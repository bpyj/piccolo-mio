const storyPages = [

  {
    type:"cover",
    title:"Piccolo Mio and the Missing Blue",
    subtitle:"A little story about finding blue everywhere.",
    image:"https://i.postimg.cc/mgcZQnJJ/Cover.png"
  },

  {
    type:"story",
    image:"https://i.postimg.cc/sf5LqJCs/Page1.jpg",
    text:"Piccolo Mio was a little cat who loved painting the sea, the boats, and the bright sky beside his sunny Italian town."
  },

  {
    type:"story",
    image:"https://i.postimg.cc/brKNZHgM/Page2.jpg",
    text:"One morning, Piccolo squeezed his last drop of blue paint. “Oh no!” he cried. “How can I paint the ocean now?”"
  },

  {
    type:"story",
    image:"https://i.postimg.cc/4x84tgW7/Page3.jpg",
    text:"Piccolo searched every shop in town, but all the blue paint was gone. Mixing colors only made muddy brown puddles."
  },

  {
    type:"story",
    image:"https://i.postimg.cc/pVBwyBGc/Page4.jpg",
    text:"At the seaside, Luca the little seal smiled gently. “Blue is everywhere,” Luca said, pointing at the waves, shadows, and evening sky."
  },

  {
    type:"story",
    image:"https://i.postimg.cc/DyHBzJTL/Page5.jpg",
    text:"Staring at the sea, Piccolo realized blue wasn’t only hidden inside a paint tube. The ocean, the flowers, and even crushed blueberries carried their own shades of blue. He didn’t need store-bought paint to create the colors he loved. Piccolo crushed blueberries and flower petals. Suddenly, beautiful new shades of blue appeared across his paper like tiny pieces of the sea."
  },

  {
    type:"story",
    image:"https://i.postimg.cc/43Bcmqcy/Page6.jpg",
    text:"Soon, Piccolo painted magical oceans with his homemade colors, while cats from everywhere visited to learn beside Luca and the sparkling shore."
  },

  {
    type:"end",
    title:"The End",
    subtitle:"Piccolo Mio and Luca found blue in the world around them."
  }

];

const pageContainer = document.getElementById("pageContainer");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

let currentPage = 0;

function isLandscapeMode(){
  return window.innerWidth >= 700 && window.innerWidth > window.innerHeight;
}

function renderPage(index){

  const page = storyPages[index];
  let html = "";

  if(page.type === "cover"){

    html = `
      <div class="page cover">

        <h1>${page.title}</h1>

        <div class="cover-art">
          <img src="${page.image}" alt="${page.title}">
        </div>

        <p>${page.subtitle}</p>

        <button class="start-btn" onclick="goToNextPage()">
          Start Story
        </button>

      </div>
    `;

  }

  else if(page.type === "story"){

    html = `
      <div class="page">

        <div class="story-layout">

          <div class="image-box">
            <img src="${page.image}" alt="Story illustration">
          </div>

          <div class="story-text">
            ${page.text}
          </div>

        </div>

      </div>
    `;

  }

  else if(page.type === "end"){

    html = `
      <div class="page end">

        <h1>${page.title}</h1>

        <p>${page.subtitle}</p>

        <button class="start-btn" onclick="restartBook()">
          Read Again
        </button>

      </div>
    `;

  }

  pageContainer.innerHTML = html;

  updateButtons(page.type);

}

function updateButtons(pageType){

  const landscape = isLandscapeMode();

  if(pageType === "cover"){

    prevBtn.style.display = "none";

    if(landscape){
      nextBtn.style.display = "inline-flex";
    }else{
      nextBtn.style.display = "none";
    }

    nextBtn.disabled = false;

  }

  else if(pageType === "end"){

    prevBtn.style.display = "inline-flex";
    nextBtn.style.display = "none";
    prevBtn.disabled = false;

  }

  else{

    prevBtn.style.display = "inline-flex";
    nextBtn.style.display = "inline-flex";
    prevBtn.disabled = false;
    nextBtn.disabled = false;

  }

}

function goToNextPage(){

  if(currentPage < storyPages.length - 1){
    currentPage++;
    renderPage(currentPage);
  }

}

function restartBook(){

  currentPage = 0;
  renderPage(currentPage);

}

nextBtn.addEventListener("click", goToNextPage);

prevBtn.addEventListener("click", () => {

  if(currentPage > 0){
    currentPage--;
    renderPage(currentPage);
  }

});

window.addEventListener("resize", () => {
  renderPage(currentPage);
});

window.addEventListener("orientationchange", () => {
  setTimeout(() => {
    renderPage(currentPage);
  }, 300);
});

renderPage(currentPage);