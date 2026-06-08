# test_retrieval.py

from app.rag.retrieval import retrieve

results = retrieve(
    query="Board oversees sustainability risks",
    section="governance"
)

print(results)