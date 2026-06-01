const notesContainer = document.querySelector('.notes-container');
const createBtn = document.querySelector('.create-note-btn');
let notes = document.querySelectorAll('.note');

function showNotes() {
    notesContainer.innerHTML = localStorage.getItem('notes');
}
showNotes()
function updateStorage() {
    localStorage.setItem('notes', notesContainer.innerHTML);
}

createBtn.addEventListener('click', ()=> {
    const inputBox = document.createElement('p');
    const image = document.createElement('img');

    inputBox.classList.add('input-box');
    inputBox.setAttribute('contenteditable', 'true');
    image.src = 'images/delete.png';

    notesContainer.appendChild(inputBox);
    inputBox.appendChild(image);
    updateStorage();
})

notesContainer.addEventListener('click', function(e){
    if ( e.target.tagName === 'IMG'){
        e.target.parentElement.remove();
        updateStorage();

    } else if (e.target.tagName === 'P') {
        notes = document.querySelectorAll('.input-box');
        notes.forEach(nt => {
            nt.onkeyup = function() {
                updateStorage();
            }
        })
    }
})