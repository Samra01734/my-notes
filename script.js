const createBtn = document.getElementById('createNoteBtn');
const notesArea = document.querySelector('.notes-area');

let noteCount = 0;

// Add a new note
createBtn.addEventListener('click', () => {
  noteCount++;
  const noteBox = document.createElement('div');
  noteBox.className = 'note-box';
  noteBox.innerHTML = `
    <button class="delete-btn"><i class="fa-solid fa-trash"></i></button>
    <textarea placeholder="Write your note..."></textarea>
  `;
  notesArea.appendChild(noteBox);
  saveNotes();
});

// Delete note
notesArea.addEventListener('click', e => {
  if (e.target.closest('.delete-btn')) {
    e.target.closest('.note-box').remove();
    saveNotes();
  }
});

// Save notes to localStorage
notesArea.addEventListener('input', saveNotes);

function saveNotes() {
  const notes = Array.from(notesArea.querySelectorAll('textarea')).map(
    t => t.value
  );
  localStorage.setItem('myNotes', JSON.stringify(notes));
}

// Load saved notes
window.addEventListener('load', () => {
  const savedNotes = JSON.parse(localStorage.getItem('myNotes') || '[]');
  savedNotes.forEach(text => {
    const noteBox = document.createElement('div');
    noteBox.className = 'note-box';
    noteBox.innerHTML = `
      <button class="delete-btn"><i class="fa-solid fa-trash"></i></button>
      <textarea placeholder="Write your note...">${text}</textarea>
    `;
    notesArea.appendChild(noteBox);
  });
});
