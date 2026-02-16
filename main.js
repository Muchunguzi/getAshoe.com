var submitButton = document.querySelector("#submit-button");

function changeColor(){
    submitButton.styles.backgroundColor = "green";
}

$("#submit-button").onClick(function(){
    $("#submit-button").style.color = "red";
})