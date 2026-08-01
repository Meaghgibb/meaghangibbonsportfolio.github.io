function updatepage() {

    let name = document.getElementById("namebox").value;
    let message = document.getElementById("messagebox").value;
    let color = document.getElementById("colormenu").value;

    document.getElementById("greeting").innerHTML = "Hello " + name + "!";
    document.getElementById("message").innerHTML = message;
    document.body.style.backgroundColor = color;
}


function addtodo() {

    let todo = document.getElementById("todobox").value;

    let listitem = document.createElement("li");
    listitem.innerHTML = todo;

    document.getElementById("todolist").appendChild(listitem);
    document.getElementById("todobox").value = "";
}