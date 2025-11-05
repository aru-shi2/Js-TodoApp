function handleAdd() {
    let todo=document.querySelector("input").value
    console.log(todo)
    
    if(todo.length>0){
    const el=document.createElement("li")
    el.textContent=todo
    let a=el.textContent

    const btnCont=document.createElement("div")

    const btn1=document.createElement("button")
    btn1.innerText="Edit"
    btn1.style.marginRight="10px"
    btn1.style.width="4rem"

    const btn2=document.createElement("button")
    btn2.textContent="Delete"
    btn2.style.width="4rem"

    btnCont.appendChild(btn1);
    btnCont.appendChild(btn2);

    el.appendChild(btnCont)

    document.querySelector("ul").appendChild(el);
    document.querySelector("input").value=""

    btn2.onclick=() => {
      let p=event.target.parentElement;
      let li=p.parentElement
      li.remove()
    }

    btn1.onclick=() => {
      let p=event.target.parentElement;
      let li=p.parentElement
      document.querySelector("input").value=a
      li.remove()
    }
}
}