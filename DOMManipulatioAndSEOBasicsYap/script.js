function changeText() {
    let para = document.getElementById("myParagraph");
    para.textContent = "Basketball keeps me strong and fit, while eGames sharpen my mind and reaction time!";
}

function addListItem() {
    let newItem = document.createElement("li");
    let hobbies = [
        "Playing Basketball",
        "Watching NBA games",
        "Competing in online eSports",
        "Practicing game strategies",
        "Improving teamwork skills",
        "Dancing",
        "Singing",
        "Jogging",
        "Playing Badminton",
        "Playing Pickleball",
        "Hiking",
        "Watching movies"
    ];
    newItem.textContent = hobbies[Math.floor(Math.random() * hobbies.length)];
    document.getElementById("myList").appendChild(newItem);
}

function removeHobby() {
    let list = document.getElementById("myList");
    if (list.lastChild) {
        list.removeChild(list.lastChild);
        alert("A hobby was removed!");
    } else {
        alert("No more hobbies to remove.");
    }
}
let texts = [
    "Basketball keeps me strong and fit, while Video Games sharpen my mind and reaction time!",
    "Playing basketball teaches me teamwork and discipline.",
    "Video Games help me improve focus and strategy.",
    "Both basketball and Video Games make me happy and motivated!"
];

let index = 0;

function changeText() {
    let para = document.getElementById("myParagraph");
    para.textContent = texts[index];

    index = (index + 1) % texts.length;
}
