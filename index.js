function insert(value){
    document.querySelector("#input-data").value += value;
}

function remove(){
    let input = document.querySelector("#input-data");
    input.value = input.value.slice(0,-1);
}

function clearDisplay(){
    document.querySelector("#input-data").value = "";
}

function calculate(){
    let input = document.querySelector("#input-data");

    try {
        let result = eval(input.value);

        if(result == Infinity || result == -Infinity){
            input.value = "Error cannot divide by zero";
        }
        else{
            input.value = result;
        }

    } catch (error) {
        input.value = "Error";
    }
}