# PyMongo Database Connector

A small Python MongoDB connection helper built with PyMongo. It reads configuration
from environment variables or a local `.env` file, verifies the server connection
with a ping, and provides the selected database as a context-managed resource.

## Features

- Connects to MongoDB using PyMongo
- Loads settings from environment variables or `.env`
- Performs a MongoDB ping before returning the database
- Supports context-manager-style connection cleanup
- Configurable server-selection timeout

## Requirements

- Python 3.10 or newer
- MongoDB running locally or a reachable MongoDB connection string
- The packages in `requirements.txt`

## Installation

Create and activate a virtual environment, then install dependencies:

```bash
cd pyAppMongoApp
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
```

On Windows, activate the environment with:

```powershell
.venv\Scripts\Activate.ps1
```

## Configuration

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

| Variable | Description | Default |
| --- | --- | --- |
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017` |
| `MONGODB_DB_NAME` | Database name | `login_app` |

Example `.env`:

```dotenv
MONGODB_URI=mongodb://localhost:27017
MONGODB_DB_NAME=mydb
```

Environment variables override constructor arguments only when the constructor
argument is not supplied.

## Usage

Run the module to test the connection and list collections:

```bash
python mongo_connector.py
```

A successful run prints output such as:

```text
Connected to database 'mydb'
Collections: ['users', 'sessions']
```

Use the context manager in application code:

```python
from mongo_connector import MongoConnector

with MongoConnector() as db:
    users = db["users"]
    user = users.find_one({"email": "person@example.com"})
```

The connection closes automatically when the context exits.

You can also provide settings directly:

```python
from mongo_connector import MongoConnector

connector = MongoConnector(
    uri="mongodb://localhost:27017",
    db_name="mydb",
    timeout_ms=5000,
)

try:
    db = connector.db
    print(db.name)
finally:
    connector.close()
```

## Error Handling

Connection failures raise `pymongo.errors.PyMongoError`. The module's command-line
entry point catches this error, prints a connection failure message, and exits with
status code `1`.

## Project Structure

```text
pyAppMongoApp/
├── mongo_connector.py
├── requirements.txt
├── .env.example
├── .gitignore
└── README.md
```
