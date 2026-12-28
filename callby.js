function add(a, b, callback) {
    let result = a + b;
    callback(result);
}

function display(answer) {
    console.log("Addition = " + answer);
}

add(10, 20, display);