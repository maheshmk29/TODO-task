const cl =console.log;

const todoForm = document.getElementById('todoForm');
const todoList = document.getElementById('todoList');
const todoItemControl = document.getElementById('todoItem');
const addTodoBtn = document.getElementById('addTodoBtn');
const updateTodoBtn = document.getElementById('updateTodoBtn');

let todoArr = [
    {
    "todoItem": "JS",
    "todoId": "7d2dd0bb-153c-470c-ac5f-0891087a5b42"
}
]


const uuid = () => {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, character => {
    const random = (Math.random() * 16) | 0;
    const value = character === 'x' ? random : (random & 0x3) | 0x8;
    return value.toString(16);
  });
};

const createList = (arr)=>{
    let result ='';

    arr.forEach(todo =>{
        result += `  <li class="list-group-item d-flex justify-content-between" id= "${todo.todoId}">
                        <strong>${todo.todoItem}</strong>

                        <div>
                            <i class="fa-solid fa-pen-to-square fa-2x" style="color: #74C0FC;" onclick="onEdit(this)"></i>
                            <i class="fa-solid fa-trash fa-2x"  style="color: #ff0000;" onclick="onRemove(this)"></i>
                        </div>
 
                    </li>`
    })

    todoList.innerHTML = result ;
	
	}

createList(todoArr);



let EDIT_ID;
let onEdit = (ele)=>{
    EDIT_ID = ele.closest('li').id;
   cl(EDIT_ID);


   let EDIT_Obj = todoArr.find(todo=>{
     return todo.todoId === EDIT_ID;

   })
   cl(EDIT_Obj);

todoItemControl.value = EDIT_Obj.todoItem;

updateTodoBtn.classList.remove('d-none');
addTodoBtn.classList.add('d-none');

} 

const onRemove = (ele) => {
  Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!"
  }).then((result) => {
	  if (result.isConfirmed) {
      // 1️ Get ID of the selected todo
      let REMOVE_ID = ele.closest('li').id;
      cl(REMOVE_ID);
	  
	  // 2️⃣ Find and remove from array
      let getIndex = todoArr.findIndex(todo => todo.todoId === REMOVE_ID);
      if (getIndex !== -1) {
        todoArr.splice(getIndex, 1);
      }

      // 3️⃣ Remove from UI
      ele.closest('li').remove();

      // 4️⃣ Show delete success message
      Swal.fire({
        title: "Deleted!",
        text: "Your todo has been deleted.",
        icon: "success",
        timer: 1500,
        showConfirmButton: false
      });
    }
  });
};

const onTodoSubmit =(ele)=>{
    cl('click !!!');
    ele.preventDefault();

    let todoObj ={
        todoItem : todoItemControl.value,
        todoId : uuid(),
    }
    cl('todoObj');


    todoForm.reset();
    todoArr.push(todoObj);
    cl(todoArr);

    createList(todoArr);

Swal.fire({
  // position: "top-end",
  icon: "success",
  title: "Your work has been saved",
  showConfirmButton: false,
  timer: 1500
});
}

const onTodoUpdate =(ele)=>{
cl('click!!!')
   ele.preventDefault();
let Update_Id = EDIT_ID ;

let Update_Obj ={
    todoItem : todoItemControl.value,
    todoId : Update_Id,
}

cl(Update_Id);

let getIndex = todoArr.findIndex(todo => {
    return todo.todoId === Update_Id;
})

cl(getIndex);
todoArr[getIndex] = Update_Obj ;

cl(todoArr)

let li = document.getElementById(Update_Id);
li.firstElementChild.textContent = Update_Obj.todoItem;


updateTodoBtn.classList.add('d-none');
addTodoBtn.classList.remove('d-none');


Swal.fire({
  title: "Updated!",
  icon: "success",
  draggable: true
});

  todoForm.reset();
}



todoForm.addEventListener('submit', onTodoSubmit);
updateTodoBtn.addEventListener('click',onTodoUpdate);
