const noteInput = document.getElementById("noteInput");
const addBtn = document.getElementById("addBtn");
const notesContainer = document.getElementById("notesContainer");

function deleteNote(el){
   const noteText =  el.nextElementSibling.innerHTML;
   el.parentElement.remove();

   let notes =  JSON.parse(localStorage.getItem("notes")) ;
   notes = notes.filter(note => note!= noteText);
   localStorage.setItem("notes", JSON.stringify(notes));
}

function createNote(text){
  const note =   document.createElement("div");
  note.className = "note";

  note.innerHTML = 
  `<span className="delete" onClick={deleteNote(this)}>x</span>
  <p>${text}</p>`
  notesContainer.appendChild(note);
}

function saveNote(text){
   const notes =  JSON.parse(localStorage.getItem("notes")) || [];
   notes.push(text);
   localStorage.setItem("notes", JSON.stringify(notes));
}

function addNote(){
  const text =  noteInput.value.trim();
  if(!text){
    return;
  }
  createNote(text);
  saveNote(text);
 noteInput.value = "";
}
function loadNotes(){
    const notes =  JSON.parse(localStorage.getItem("notes")) || [];
    notes.forEach(text => {
        createNote(text);
    })
}

addBtn.addEventListener('click',addNote);
document.addEventListener("DOMContentLoaded", loadNotes);