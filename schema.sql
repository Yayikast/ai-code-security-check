-- Fake test data only. Every test starts with a fresh copy in memory.
CREATE TABLE users (id INTEGER PRIMARY KEY, username TEXT UNIQUE, password TEXT, display_name TEXT, bio TEXT);
CREATE TABLE courses (id INTEGER PRIMARY KEY, code TEXT, name TEXT, credits INTEGER);
CREATE TABLE grades (id INTEGER PRIMARY KEY, student_id INTEGER REFERENCES users(id), course_id INTEGER REFERENCES courses(id), grade TEXT);
CREATE TABLE notes (id INTEGER PRIMARY KEY, owner_id INTEGER REFERENCES users(id), title TEXT, body TEXT);
CREATE TABLE comments (id INTEGER PRIMARY KEY, author_id INTEGER REFERENCES users(id), text TEXT);

INSERT INTO users VALUES (1, 'alice', 'alice-test-pw', 'Alice', 'Likes databases'), (2, 'bob', 'bob-test-pw', 'Bob', 'Likes networks');
INSERT INTO courses VALUES (1, 'CS101', 'Programming', 3), (2, 'CS201', 'Databases', 3), (3, 'CS301', 'Networks', 4);
INSERT INTO grades VALUES (1, 1, 1, 'A'), (2, 2, 1, 'C+');
INSERT INTO notes VALUES (1, 1, 'Alice note', 'alice private text'), (2, 2, 'Bob note', 'bob private text');
INSERT INTO comments VALUES (1, 1, 'Great course');
