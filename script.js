function handleAdd() {
    let todo=document.querySelector("input").value
    console.log(todo)
    
    let el=document.createElement("li")
    el.innerHTML=todo
    let add=document.querySelector("ul").appendChild(el)
    todo=""
}