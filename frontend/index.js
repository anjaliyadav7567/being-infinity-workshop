var users = [
    {
        "name":"John Doe",
        "gender":"Male",
        "image":"john.png"

    },
    {
        "name":"Jane Doe",
        "gender":"Female",
        "image":"jane.png"
    }
]


var curId=0;

function ToggleUser()  {

    curId = (curId +1) % users.length;
    var userimage = document.getElementById("user-image");
    var username = document.getElementById("user-name");
    var usergender = document.getElementById("user-gender");


    userimage.src=users[curId].image;
    username.innerHTML=users[curId].name;
    usergender.innerHTML=users[curId].gender;
}


function randomUser() {
    fetch("https://randomuser.me/api/")
        .then(function(res) {
            return res.json();
        })
        .then(function(data) {
            var userImage = document.getElementById("user-image");
            var userName = document.getElementById("user-name");
            var userGender = document.getElementById("user-gender");

            userImage.src = data.results[0].picture.large;
            userName.innerHTML =data.results[0].name.first + " " +data.results[0].name.last;
            userGender.innerHTML = data.results[0].gender;
        })
        .catch(function(err) {
            console.log(err);
        });
}
