 window.onload = () => {
 //Grab the button and input box from html
const addButton = document.getElementById("addMoodBtn");//the pink button you click
const moodInput = document.getElementById("moodInput");//the box where you type your mood
const moodBoard = document.getElementById("moodBoard");//the place where the moodboard shows up

//Listen for clicks on the button
addButton.addEventListener("click", () => {
    const moodText = moodInput.value.trim();//basically whatever you typed is going to js mind without whitespaces
    console.log("moodText:", moodText);

    //if the box is empty do nothing
    if(moodText === "") return;

    //make a new mood card
    const card = document.createElement("div");
    card.className = "moodCard";

    //add mood to the text box
    card.textContent = moodText;

    // make a x button to remove the moodcard
    const removeBtn = document.createElement("button");
    removeBtn.className = "removeBtn";
    removeBtn.textContent = "✖";
    console.log("moodcard:" , moodBoard);

    //when x is clicked the moodcard deletes
    removeBtn.addEventListener("click", () => {
        moodBoard.removeChild(card);
    });

    //stick x button on card
    card.appendChild(removeBtn);
    moodBoard.appendChild(card);

    //clear the input box so new mood can come in 
    moodInput.value = "";
});
 }