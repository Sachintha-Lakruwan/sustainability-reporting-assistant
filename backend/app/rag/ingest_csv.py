# app/rag/ingest_csv.py

from pathlib import Path

import chromadb
import pandas as pd
from sentence_transformers import SentenceTransformer

# Embedding model
model = SentenceTransformer(
    "all-MiniLM-L6-v2"
)

# Chroma database
client = chromadb.PersistentClient(
    path="./app/rag/chroma_db"
)

collection = client.get_or_create_collection(
    name="slfrs_knowledge"
)

# Read spreadsheet
base_dir = Path(__file__).resolve().parents[2]
csv_path = base_dir / "app" / "data" / "slfrs_requirments.csv"
if not csv_path.exists():
    csv_path = base_dir / "app" / "data" / "slfrs_requirements.csv"

df = pd.read_csv(
    csv_path
)

print(df.head())
print("Rows:", len(df))

for _, row in df.iterrows():

    text = row["requirement"]

    embedding = model.encode(
        text
    ).tolist()

    collection.add(
        ids=[row["id"]],
        documents=[text],
        embeddings=[embedding],
        metadatas=[{
            "section": row["section"]
        }]
    )

print("Knowledge base inserted!")