import json, os

tabelas = [
    "genders", "schoolyears", "userstates", "roles", "resourcetypes", "resourcestates",
    "quiztypes", "qastates", "contenttypes", "languages",
    "users", "role_user", "parental_consents",
    "healthareas", "news", "activities", "contents",
    "resources", "resourcelevels", "resource_user", "resourcelevel_user",
    "quizzes", "questions", "answers", "quiz_attempts", "attempt_answers", "certificates",
    "resource_translations", "healtharea_translations", "news_translations",
]

os.makedirs("data", exist_ok=True)
for t in tabelas:
    with open(f"data/{t}.json", "w", encoding="utf-8") as f:
        json.dump([], f)