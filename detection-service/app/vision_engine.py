import cv2
import mediapipe as mp
import numpy as np

mp_face_detection = mp.solutions.face_detection
mp_face_mesh = mp.solutions.face_mesh

face_detection = mp_face_detection.FaceDetection(
    model_selection=0,
    min_detection_confidence=0.7
)

face_mesh = mp_face_mesh.FaceMesh(
    refine_landmarks=True,
    max_num_faces=1
)


model_points = np.array([
    (0.0, 0.0, 0.0),          
    (0.0, -330.0, -65.0),   
    (-225.0, 170.0, -135.0), 
    (225.0, 170.0, -135.0),  
    (-150.0, -150.0, -125.0), 
    (150.0, -150.0, -125.0)  
])

def analyze_frame(frame):
    h, w, _ = frame.shape
    rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)

    detection_results = face_detection.process(rgb)

    face_count = 0
    looking_away = False

    if detection_results.detections:
        face_count = len(detection_results.detections)

    if face_count == 1:
        mesh_results = face_mesh.process(rgb)

        if mesh_results.multi_face_landmarks:
            landmarks = mesh_results.multi_face_landmarks[0]

            image_points = np.array([
                (landmarks.landmark[1].x * w, landmarks.landmark[1].y * h),    
                (landmarks.landmark[199].x * w, landmarks.landmark[199].y * h), 
                (landmarks.landmark[33].x * w, landmarks.landmark[33].y * h),   
                (landmarks.landmark[263].x * w, landmarks.landmark[263].y * h), 
                (landmarks.landmark[61].x * w, landmarks.landmark[61].y * h),   
                (landmarks.landmark[291].x * w, landmarks.landmark[291].y * h)  
            ], dtype="double")

            focal_length = w
            center = (w / 2, h / 2)

            camera_matrix = np.array([
                [focal_length, 0, center[0]],
                [0, focal_length, center[1]],
                [0, 0, 1]
            ], dtype="double")

            dist_coeffs = np.zeros((4, 1))

            success, rotation_vector, translation_vector = cv2.solvePnP(
                model_points,
                image_points,
                camera_matrix,
                dist_coeffs,
                flags=cv2.SOLVEPNP_ITERATIVE
            )

            rmat, _ = cv2.Rodrigues(rotation_vector)
            angles, _, _, _, _, _ = cv2.RQDecomp3x3(rmat)

            pitch = angles[0]
            yaw = angles[1]
            
            if abs(yaw) > 30 or abs(pitch) > 25:
                looking_away = True

    return {
        "face_count": face_count,
        "looking_away": looking_away
    }

