from __future__ import annotations

from app.services.face.engine import FaceEngine
from app.services.face.matcher import cosine_similarity


class FaceVerifier:
    """Compare a query face against a reference face."""

    def __init__(self) -> None:
        self.engine = FaceEngine()

    def verify(
        self,
        reference_image: bytes,
        query_image: bytes,
    ) -> dict:
        reference_embedding, reference_detection_score = (
            self.engine.extract_embedding(reference_image)
        )

        query_embedding, query_detection_score = (
            self.engine.extract_embedding(query_image)
        )

        similarity = cosine_similarity(
            reference_embedding,
            query_embedding,
        )

        return {
            "similarity": similarity,
            "reference_detection_score": reference_detection_score,
            "query_detection_score": query_detection_score,
        }
