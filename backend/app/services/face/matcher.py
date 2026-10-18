from __future__ import annotations

import numpy as np


def cosine_similarity(
    first_embedding: np.ndarray,
    second_embedding: np.ndarray,
) -> float:
    """Calculate cosine similarity between two normalized face embeddings."""

    first = np.asarray(first_embedding, dtype=np.float32)
    second = np.asarray(second_embedding, dtype=np.float32)

    first_norm = np.linalg.norm(first)
    second_norm = np.linalg.norm(second)

    if first_norm == 0 or second_norm == 0:
        raise ValueError("Cannot compare zero-length face embeddings.")

    similarity = np.dot(first, second) / (first_norm * second_norm)

    return float(similarity)
