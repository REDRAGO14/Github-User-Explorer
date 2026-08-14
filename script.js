document.addEventListener("DOMContentLoaded", () => {
  let searchForm = document.getElementById("search-form");
  let userNameInput = document.getElementById("username-input");
  let searchButton = document.getElementById("search-button");
  let errorMsgDisplay = document.getElementById("error-message");
  let loadingMsgDisplay = document.getElementById("loading-message");
  let userContainer = document.getElementById("user-container");

  searchButton.addEventListener("click", async (e) => {
    e.preventDefault();
    let userName = userNameInput.value.trim();
    if (!userName) return;

    try {
      let data = await fetchData(userName);
      console.log(data);
      loadingMsgDisplay.style.display = "block"
      
      userContainer.style.display = "block"
      displayData(data);
    } catch (error) {
        showError()
    }finally{
        loadingMsgDisplay.style.display = "none"
    }
  });

  async function fetchData(userName) {
    if(userName == ""){alert("Please enter a GitHub username.")}else{
    let url = `https://api.github.com/users/${userName}`;
    let response = await fetch(url);

    console.log(response);
    if (!response.ok) {
      throw new Error("User Name Didn't Exist");
    }
    return response.json();
}
  }

  function displayData(data){
      
      errorMsgDisplay.style.display = "none"
    userContainer.innerHTML = ""
    
    let div = document.createElement("div")
    div.innerHTML = `
    <img src=${data.avatar_url} alt="" />
    <h1>Name: ${data.login}</h1>
    <p>Bio: ${data.bio}</p>
    <p>Following: ${data.following}</p>
    <p>Followers: ${data.followers}</p>
    <p>Repositories: ${data.public_repos}</p>
    <a href=${data.html_url}>view github profile</a>`

    userContainer.append(div)
  }
  function showError(){
    errorMsgDisplay.style.display = "block"
    errorMsgDisplay.textContent = "User Name Didn't Exist"
  }
});
