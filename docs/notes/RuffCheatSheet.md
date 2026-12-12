# Ruff Cheat Sheet

Ruff checks Python code for lint errors and formats it consistently. Linting and formatting are separate commands.

## 1. Start in the backend folder

In PowerShell:

```powershell
cd C:\repos\ledger-flow\backend
.\.venv\Scripts\Activate.ps1
```

The commands below assume this working directory. `.` means the current folder, including its subfolders.

Check that Ruff is installed for the active Python interpreter:

```powershell
python -m ruff --version
```

If it is missing:

```powershell
python -m pip install ruff
```

## 2. Check code without changing it

```powershell
# Report lint errors.
python -m ruff check .

# Check formatting without rewriting files.
python -m ruff format --check .
```

Both checks return a nonzero exit code when issues remain, making them useful in CI.

## 3. Fix lint errors and format code

```powershell
# Apply available safe lint fixes.
python -m ruff check --fix .

# Rewrite files using Ruff's formatter.
python -m ruff format .
```

Some lint errors need manual changes. Review the resulting changes with `git diff`.

## 4. Check a specific folder or file

```powershell
python -m ruff check src
python -m ruff check tests
python -m ruff check src/ledger_flow/features/invoices/delete_invoice_handler.py
python -m ruff format src/ledger_flow/features/invoices/delete_invoice_handler.py
```

## 5. Sort imports

The formatter does not sort imports. Enable the `I` lint rules for this run and apply their fixes:

```powershell
python -m ruff check --extend-select I --fix .
python -m ruff format .
```

`--extend-select I` adds import rules to the enabled rules for that command.

## 6. Preview changes and get help

```powershell
# Preview lint fixes without applying them.
python -m ruff check --diff .

# Preview formatting changes without applying them.
python -m ruff format --diff .

# Explain a rule, such as F401 (unused import).
python -m ruff rule F401

python -m ruff check --help
python -m ruff format --help
```

## 7. Everyday workflow

```powershell
python -m ruff check --fix .
python -m ruff format .
python -m ruff check .
python -m ruff format --check .
```

Sources: [Ruff linter documentation](https://docs.astral.sh/ruff/linter/) and [Ruff formatter documentation](https://docs.astral.sh/ruff/formatter/).
