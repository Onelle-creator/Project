const select = document.getElementById("characterSelect");
const image = document.getElementById("characterImage");

select.addEventListener("change", function () {

    const character = select.value;

    if(character === "garfield"){
        image.src = "images/garfield.jpg";
    }

    else if(character === "odie"){
        image.src = "images/odie.jpg";
    }

    else if(character === "arlene"){
        image.src = "images/arlene.jpg";
    }

    else if(character === "scooby"){
        image.src = "images/scooby.png";
    }

    else if(character === "shaggy"){
        image.src = "images/shaggy.jpg";
    }

    else if(character === "fred"){
        image.src = "images/fred.jpg";
    }

});