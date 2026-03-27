def apply_rules(data):
    status = "OK"
    reasons = []

    face_count = data.get("face_count", 0)
    looking_away = data.get("looking_away", False)
    object_violation = data.get("object_violation", False)

    if face_count == 0:
        reasons.append("no_face")

    if face_count > 1:
        reasons.append("multiple_faces")

    if face_count == 1 and looking_away:
        reasons.append("looking_away")

    if object_violation:
        reasons.append("object_detected")

    status = "VIOLATION" if reasons else "OK"

    return {
        "status": status,
        "reasons": reasons
    }
