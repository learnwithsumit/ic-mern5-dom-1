function generateIncompleteTodo(todoTitle) {
    const listItem = document.createElement("li");
    // listItem.setAttribute("class", "item");
    listItem.classList.add("item");

    const inputItem = document.createElement("input");
    inputItem.setAttribute("type", "checkbox");

    const labelItem = document.createElement("label");
    labelItem.textContent = todoTitle;

    listItem.append(inputItem, labelItem);

    return listItem;
}

function generateCompleteTodo(todoTitle) {
    const listItem = document.createElement("li");
    listItem.classList.add("item");

    const button = document.createElement("button");
    button.classList.add("delete");
    button.innerText = "Delete";
    button.onclick = deleteTask;

    listItem.append(todoTitle, " ", button);

    return listItem;
}

function completeTask(e) {
    const elementToRemove = e.target.parentNode;
    document.getElementById("items").removeChild(elementToRemove);

    const todoTitle = elementToRemove.querySelector("label").textContent;
    const completeTodoElement = generateCompleteTodo(todoTitle);
    document
        .querySelector(".complete-list ul")
        .appendChild(completeTodoElement);
}

function deleteTask(e) {
    const completeListContainer = document.querySelector(".complete-list ul");
    const button = e.target;
    const itemElement = button.parentNode;

    completeListContainer.removeChild(itemElement);
}

const addToDoForm = document.querySelector("form");

addToDoForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const inputBox = document.getElementById("new-task");
    const todoTitle = inputBox.value;
    const inCompleteTodoElement = generateIncompleteTodo(todoTitle);
    inCompleteTodoElement
        .querySelector("input")
        .addEventListener("click", completeTask);

    document.querySelector("#items").appendChild(inCompleteTodoElement);

    // reset
    inputBox.value = "";
    // addToDoForm.reset();
});
