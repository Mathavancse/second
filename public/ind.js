const socket = io("http://localhost:3000/todo");

const todoiteminputbox = document.getElementById("todoiteminputbox")
const addbutton =document.getElementById("addbutton")
const showingtodolist =document.getElementById("showingtodolist")


socket.on("update",(todoitems)=>{
    // console.log(todoitems);
    showingtodolist.innerHTML=''
    todoitems.forEach((item)=>{
        const li =document.createElement('li')
        li.innerHTML=item.value
        li.classList='flex gap-5'

        const editbutton = document.createElement('button')
        editbutton.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Zm0 0L19.5 7.125" />
</svg>
`
        li.append(editbutton)

        editbutton.onclick=()=>{
            update_button(item)
        }

        const deletebutton =document.createElement("button")
        deletebutton.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-6">
  <path fill-rule="evenodd" d="M16.5 4.478v.227a48.816 48.816 0 0 1 3.878.512.75.75 0 1 1-.256 1.478l-.209-.035-1.005 13.07a3 3 0 0 1-2.991 2.77H8.084a3 3 0 0 1-2.991-2.77L4.087 6.66l-.209.035a.75.75 0 0 1-.256-1.478A48.567 48.567 0 0 1 7.5 4.705v-.227c0-1.564 1.213-2.9 2.816-2.951a52.662 52.662 0 0 1 3.369 0c1.603.051 2.815 1.387 2.815 2.951Zm-6.136-1.452a51.196 51.196 0 0 1 3.273 0C14.39 3.05 15 3.684 15 4.478v.113a49.488 49.488 0 0 0-6 0v-.113c0-.794.609-1.428 1.364-1.452Zm-.355 5.945a.75.75 0 1 0-1.5.058l.347 9a.75.75 0 1 0 1.499-.058l-.346-9Zm5.48.058a.75.75 0 1 0-1.498-.058l-.347 9a.75.75 0 0 0 1.5.058l.345-9Z" clip-rule="evenodd" />
</svg>
`
        
        li.append(deletebutton)
        deletebutton.onclick=()=>{
            delete_button(item._id)
        }
        showingtodolist.append(li)
    })
    
})

addbutton.onclick=add_button


function add_button(){
    const input  = todoiteminputbox.value
    if(input){
        socket.emit('newitem',input)
        todoiteminputbox.value=''
    }
    
}

function update_button(item){
    debugger
    const newvalue = prompt("update value",item.value)
    
    if(newvalue){
        socket.emit('updateitem',{id:item._id,value:newvalue})
    }
}

function delete_button(id){
    // debugger
    socket.emit('deleteitem',id)
}