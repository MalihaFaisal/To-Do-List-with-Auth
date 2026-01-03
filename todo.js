import supabase from './authentication files/config.js'

let Name = document.getElementById('name');

async function fetchUserName(params) {
    try {
        const { data , error } = await supabase.auth.getUser()
        console.log(data);

        if (data) {
           let display = Name.innerHTML = data.user.user_metadata.username;
        }
    } catch (error) {
        console.error(error);       
    }
}
fetchUserName();

//todo functionality

let addTaskInp = document.getElementById('addTaskInp');
let priorities = document.getElementsByName('priority');
let addTodoBtn = document.getElementById('addTask');
let ToDoDivs = document.getElementById('ToDoDivs');
let editId = null
let allTasksTab = document.getElementById('allTasks')
let completedTab = document.getElementById('completed')
let priorityTab = document.getElementById('prioTab')
let todotab = document.getElementById('todotab')

allTasksTab.addEventListener('click' , ()=> {
    window.location.href = "allTasks.html"
})
todotab && todotab.addEventListener('click' , ()=> {
    window.location.href = "todo.html"
})


//Data Add

async function addTodo() {
    let selectedPriority;
    console.log(addTaskInp.value);
    
    for (let p of priorities) {
        if (p.checked) {
            selectedPriority = p.value;
        }
    }
    if (editId) {
        console.log(editId);

        
        try {
            const { error } = await supabase
  .from('ToDo')
  .update({
    priority : selectedPriority,
    Task : addTaskInp.value 
 })
  .eq('id', editId)

  if (error) {
    console.log('error in updating--', error);
  } else {
     Swal.fire({
        title: "added",
        text: " data added successfully",
        icon: "success",
      });
      addTaskInp.value = '';
      for (let p of priorities){
        if (p.checked){
            p.checked = false
        }
        allTodos()
        addTodoBtn.innerHTML = 'Add Task';
      }
  }
        }
        catch (er) {
            console.log(er);
            
    }
} else{
    try {
        const { error } = await supabase
  .from('ToDo')
  .insert({ 
    Task: addTaskInp.value,
    priority: selectedPriority
})
    if (error) {
        console.log('error in inserting--', error);
    } else {

        Swal.fire({
        title: "added",
        text: " data added successfully",
        icon: "success",
      });
        addTaskInp.value = '';
        for (let p of priorities){
            if (p.checked) {
                p.checked = false
            }
            allTodos()
        }
    }


    } catch (error) {
        alert('error in adding todo', error);
    }
}
    
}

addTodoBtn.addEventListener('click', addTodo);

//fetch all todos

async function allTodos() {
    try {
        const { data, error } = await supabase
  .from('ToDo')
  .select('*')

  if (data) {
    return showAllTodos(data)
  }
    } catch (error) {
        
    }
}
allTodos();

async function  showAllTodos(Todos) {
    console.log(Todos);

    ToDoDivs.innerHTML = ""
 
    Todos.forEach(todo => {
        ToDoDivs.innerHTML += 

        `<div class="todo-card">
                <h5>${todo.Task}</h5>
                <span>${todo.priority}</span>
                <button>Delete</button>
            </div>`    
    
    
    });

}

window.editTodo = function (id , task, priority ) {
    addTaskInp.value = task;
    priority.forEach((prior) => {
        prior.checked = prior.value ==  onePriority;
    });

    editId = id;
    addTodo.innerHTML = 'Edit Task'
}