from ultralytics import YOLO

model = YOLO("app/models/yolov8n.pt")

def detect_objects(frame):
    results = model(frame)

    detected_items = set()
    object_violation = False
    person_count = 0

    for r in results:
        for box in r.boxes:
            cls_id = int(box.cls[0])
            label = model.names[cls_id]
            conf = float(box.conf[0])

            if conf < 0.5:
                continue

            if label == "person":
                person_count += 1

            if label in ["cell phone", "book", "laptop"]:
                detected_items.add(label)
                object_violation = True

    if person_count > 1:
        object_violation = True
        detected_items.add("multiple_persons")

    return object_violation, list(detected_items)
