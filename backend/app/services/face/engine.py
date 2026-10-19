from __future__ import annotations

import cv2
import numpy as np
from insightface.app import FaceAnalysis


class FaceEngine:
    """Face detection and embedding engine powered by InsightFace."""

    def __init__(self) -> None:
        self.app = FaceAnalysis(
            name="buffalo_l",
            providers=["CPUExecutionProvider"],
        )

        self.app.prepare(
            ctx_id=0,
            det_size=(320, 320),
        )

    def extract_embedding(
        self,
        image_bytes: bytes,
    ) -> tuple[np.ndarray, float]:
        """Detect exactly one face and return its normalized embedding."""

        image_array = np.frombuffer(image_bytes, dtype=np.uint8)
        image = cv2.imdecode(image_array, cv2.IMREAD_COLOR)

        if image is None:
            raise ValueError("Unable to decode the uploaded image.")

        faces = self.app.get(image)

        if len(faces) == 0:
            raise ValueError("No face detected in the uploaded image.")

        if len(faces) > 1:
            raise ValueError(
                "Multiple faces detected. Please upload an image containing one face."
            )

        face = faces[0]

        embedding = face.embedding.astype(np.float32)
        norm = np.linalg.norm(embedding)

        if norm == 0:
            raise ValueError("Unable to generate a valid face embedding.")

        embedding = embedding / norm

        return embedding, float(face.det_score)
