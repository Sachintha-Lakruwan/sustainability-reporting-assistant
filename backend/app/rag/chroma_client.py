import chromadb

client = chromadb.PersistentClient(
    path="./app/rag/chroma_db"
)

collection = client.get_collection(
    name="slfrs_knowledge"
)