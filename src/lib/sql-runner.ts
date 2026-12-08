// SQL in the browser for database lessons. The statements run in SQLite through Python's sqlite3
// module, in the same Pyodide worker as Python lessons (python-runner.ts), so nothing is sent to a
// server. Every run starts a fresh in-memory database with foreign keys on and the lesson's setup
// script, then runs the student's SQL statement by statement, like the sqlite3 shell: a result
// prints as rows separated by " | " (EXPLAIN QUERY PLAN as an indented tree), an error prints one
// line and the script goes on. Checks of practice tasks then see `db`, `SQL` (the student's text),
// `ROWS` and `COLUMNS` (the last result), `ERROR` (the first error) and `plan(query)`.

const HARNESS = String.raw`
COLUMNS, ROWS, ERROR = [], [], None


def _cell(value):
    return "NULL" if value is None else str(value)


def _tree(rows):
    depth, lines = {0: -1}, []
    for node, parent, _, detail in rows:
        depth[node] = depth.get(parent, -1) + 1
        lines.append("  " * depth[node] + detail)
    return lines


def plan(query):
    return "\n".join(_tree(db.execute("EXPLAIN QUERY PLAN " + query).fetchall()))


def _statements(text):
    start = 0
    for i, char in enumerate(text):
        if char == ";" and sqlite3.complete_statement(text[start : i + 1]):
            yield text[start : i + 1]
            start = i + 1
    if text[start:].strip():
        yield text[start:]


def _run(text, header):
    global COLUMNS, ROWS, ERROR
    shown = 0
    for statement in _statements(text):
        try:
            cursor = db.execute(statement)
            rows = cursor.fetchall()
        except sqlite3.Error as error:
            ERROR = ERROR or str(error)
            print("Error:", error)
            continue
        if cursor.description is None:
            continue
        if shown and header:
            print()
        shown += 1
        columns = [column[0] for column in cursor.description]
        if columns == ["id", "parent", "notused", "detail"]:
            print("\n".join(_tree(rows)))
            continue
        COLUMNS, ROWS = columns, rows
        if header:
            print(" | ".join(columns))
        for row in rows:
            print(" | ".join(_cell(value) for value in row))
        if header and not rows:
            print("(no rows)")
`;

/**
 * The Python program that runs `sql` on a fresh database prepared by `setup`. `header: false`
 * prints rows only: that is what a student writes when predicting the output.
 */
export function sqlProgram(sql: string, setup = "", options: { header?: boolean } = {}) {
  // JSON string literals are valid Python string literals.
  return [
    "import sqlite3",
    'db = sqlite3.connect(":memory:", isolation_level=None)',
    'db.execute("PRAGMA foreign_keys = ON")',
    `db.executescript(${JSON.stringify(setup)})`,
    `SQL = ${JSON.stringify(sql)}`,
    HARNESS,
    `_run(SQL, ${options.header === false ? "False" : "True"})`,
  ].join("\n");
}
