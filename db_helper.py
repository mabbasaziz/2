import sqlite3

DB_NAME = "bot_buttons.db"

def init_db():
    """Initializes the database with the buttons table."""
    with sqlite3.connect(DB_NAME) as conn:
        cursor = conn.cursor()
        cursor.execute('''
            CREATE TABLE IF NOT EXISTS buttons (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                text TEXT UNIQUE NOT NULL,
                response TEXT NOT NULL
            )
        ''')
        conn.commit()

def add_button(text, response):
    """Adds a new button. Returns True if successful, False if it already exists."""
    try:
        with sqlite3.connect(DB_NAME) as conn:
            cursor = conn.cursor()
            cursor.execute('INSERT INTO buttons (text, response) VALUES (?, ?)', (text, response))
            conn.commit()
            return True
    except sqlite3.IntegrityError:
        return False

def delete_button(text):
    """Deletes a button by text. Returns True if deleted, False if not found."""
    with sqlite3.connect(DB_NAME) as conn:
        cursor = conn.cursor()
        cursor.execute('DELETE FROM buttons WHERE text = ?', (text,))
        rows_deleted = cursor.rowcount
        conn.commit()
    return rows_deleted > 0

def get_buttons():
    """Returns a list of all buttons (text, response)."""
    with sqlite3.connect(DB_NAME) as conn:
        cursor = conn.cursor()
        cursor.execute('SELECT text, response FROM buttons')
        buttons = cursor.fetchall()
    return buttons

def get_response(text):
    """Gets the response for a specific button text."""
    with sqlite3.connect(DB_NAME) as conn:
        cursor = conn.cursor()
        cursor.execute('SELECT response FROM buttons WHERE text = ?', (text,))
        result = cursor.fetchone()

    if result:
        return result[0]
    return None
