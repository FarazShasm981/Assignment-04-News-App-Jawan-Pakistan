let userInput = document.getElementById("userSearch");
let getData = document.getElementById("showUi");

let searchNews = async () => {
    let api_URL = `https://newsapi.org/v2/everything?q=${userInput.value}&from=2025-11-18&sortBy=publishedAt&apiKey=93a8e8b5b38943d9bb19e0f1d8c3a1ab`;
  try {
    if (userInput.value === "") {
      alert("Please Enter Something News to Search")
      return;
    }
    console.log(userInput);
    getData.innerHTML = `<div class="spinner-grow text-danger" role="status">
       <span class="visually-hidden">Loading...</span> </div>`;
    const response = await fetch(api_URL);
    const data = await response.json();
    console.log(data);

    if (!data.articles || data.articles.length === 0) {
      getData.innerHTML = `No News To Found`;
      return;
    }
    getNews(data);
  } catch (err) {
    console.log(err);
  }
  
};
let getNews = (data) => {
    getData.innerHTML = "";
    data.articles.map((e)=>{
    getData.innerHTML += `
  <div class="card mb-3 shadow-sm" style="max-width:700px;">
    <div class="row g-0">
      <div class="col-md-4">
        <img src="${e.urlToImage || "https://via.placeholder.com/300"}"
            loading="lazy"
             class="img-fluid rounded-start h-100"
             style="object-fit:cover;padding:10px;"
             alt="News image">
      </div>

      <div class="col-md-8">
        <div class="card-body">
          <h5 class="card-title">${e.title.slice(0, 20)}</h5>
          <p class="card-text">${
            e.description || "No description available"
          }</p>
          <a href="${e.url}" target="_blank" class="btn btn-primary btn-sm">
            Read More
          </a>
        </div>
      </div>
    </div>
  </div>`
  userInput.value = "";
  });
  };
userInput.addEventListener("keyup", (e) => {
  if (e.key === "Enter") {
    searchNews();
  }
});
