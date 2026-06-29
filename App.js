import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [notes, setNotes] = useState([]);
  const [newNoteText, setNewNoteText] = useState('');
  const [deleteId, setDeleteId] = useState('');
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');

  useEffect(() => {
    loadNotes();
  }, []);

  const loadNotes = () => {
    try {
      const savedNotes = localStorage.getItem('notes');
      if (savedNotes) {
        setNotes(JSON.parse(savedNotes));
      } else {
        const initialNotes = [
          {
            id: 1778157426580,
            text: "Купить молоко"
          }
        ];
        setNotes(initialNotes);
        localStorage.setItem('notes', JSON.stringify(initialNotes));
      }
    } catch (error) {
      showMessage('Ошибка загрузки заметок', 'error');
    }
  };

  const saveNotes = (updatedNotes) => {
    try {
      localStorage.setItem('notes', JSON.stringify(updatedNotes));
      setNotes(updatedNotes);
    } catch (error) {
      showMessage('Ошибка сохранения заметок', 'error');
    }
  };

  const showMessage = (text, type = 'success') => {
    setMessage(text);
    setMessageType(type);
    setTimeout(() => {
      setMessage('');
      setMessageType('');
    }, 3000);
  };

  const addNote = () => {
    if (!newNoteText.trim()) {
      showMessage('Пожалуйста, введите текст заметки', 'error');
      return;
    }

    const id = Date.now();
    const newNote = { id, text: newNoteText.trim() };
    const updatedNotes = [...notes, newNote];
    saveNotes(updatedNotes);
    setNewNoteText('');
    showMessage(`Заметка добавлена с ID: ${id}`);
  };

  const removeNote = () => {
    if (!deleteId.trim()) {
      showMessage('Пожалуйста, введите ID для удаления', 'error');
      return;
    }

    const idToDelete = parseInt(deleteId.trim());
    if (isNaN(idToDelete)) {
      showMessage('Неверный формат ID', 'error');
      return;
    }

    const initialLength = notes.length;
    const updatedNotes = notes.filter(note => note.id !== idToDelete);

    if (updatedNotes.length === initialLength) {
      showMessage(`Заметка с ID ${idToDelete} не найдена`, 'error');
      return;
    }

    saveNotes(updatedNotes);
    setDeleteId('');
    showMessage(`Заметка с ID ${idToDelete} удалена`);
  };
  const removeNoteById = (id) => {
    const updatedNotes = notes.filter(note => note.id !== id);
    saveNotes(updatedNotes);
    showMessage(`Заметка с ID ${id} удалена`);
  };

  const handleKeyPress = (e, action) => {
    if (e.key === 'Enter') {
      action();
    }
  };

  return (
    <div className="app">
      <h1>Менеджер заметок</h1>

      {message && (
        <div className={`message ${messageType}`}>
          {message}
        </div>
      )}

      <div className="container">
        {/* Секция добавления заметки */}
        <div className="section add-section">
          <h2>Добавить заметку</h2>
          <div className="input-group">
            <input
              type="text"
              value={newNoteText}
              onChange={(e) => setNewNoteText(e.target.value)}
              onKeyPress={(e) => handleKeyPress(e, addNote)}
              placeholder="Введите текст заметки..."
              className="input-field"
            />
            <button onClick={addNote} className="btn btn-add">
              Добавить
            </button>
          </div>
          <div className="hint">Нажмите Enter для добавления</div>
        </div>

        {/* Секция удаления заметки по ID */}
        <div className="section delete-section">
          <h2>Удалить заметку по ID</h2>
          <div className="input-group">
            <input
              type="text"
              value={deleteId}
              onChange={(e) => setDeleteId(e.target.value)}
              onKeyPress={(e) => handleKeyPress(e, removeNote)}
              placeholder="Введите ID заметки..."
              className="input-field"
            />
            <button onClick={removeNote} className="btn btn-remove">
              Удалить
            </button>
          </div>
          <div className="hint">Нажмите Enter для удаления</div>
        </div>
      </div>

      {/* Список всех заметок */}
      <div className="notes-section">
        <h2>Все заметки ({notes.length})</h2>
        
        {notes.length === 0 ? (
          <div className="empty-state">
            <p>Заметок нет. Добавьте свою первую заметку!</p>
          </div>
        ) : (
          <>
            <div className="notes-grid">
              {notes.map((note) => (
                <div key={note.id} className="note-card">
                  <div className="note-header">
                    <span className="note-id-label">ID:</span>
                    <span className="note-id-value">{note.id}</span>
                    <button
                      onClick={() => removeNoteById(note.id)}
                      className="btn-delete-note"
                      title="Удалить заметку"
                    >
                      ✕
                    </button>
                  </div>
                  <div className="note-text">{note.text}</div>
                  <div className="note-date">
                    {new Date(note.id).toLocaleString('ru-RU')}
                  </div>
                </div>
              ))}
            </div>
            
            <div className="notes-counter">
              Всего заметок: {notes.length}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;