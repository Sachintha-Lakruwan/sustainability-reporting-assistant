from app.rag.chroma_client import collection
from app.rag.embeddings import model

def retrieve(query, section=None):

    query_embedding = model.encode(
        query
    ).tolist()

    if section:
        results = collection.query(
            query_embeddings=[query_embedding],
            where={"section": section},
            n_results=5
        )
    else:
        results = collection.query(
            query_embeddings=[query_embedding],
            n_results=5
        )

    return results