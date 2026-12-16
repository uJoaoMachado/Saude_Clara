"""B016 — Dados de exemplo (hardcoded) para demonstração e testes.

Contas de teste (palavras-passe só para ambiente de desenvolvimento):
  ana@saudeclara.pt, marta@saudeclara.pt, tiago@saudeclara.pt -> Saude123!
  manager@saudeclara.pt                                       -> Manager123!
  admin@saudeclara.pt                                         -> Admin123!
  rui@ (Pendente), ines@ (Inativo), bruno@ (Bloqueado)        -> Saude123!
"""
from werkzeug.security import generate_password_hash

GENDERS = [(1, "Feminino"), (2, "Masculino"), (3, "Outro"), (4, "Prefiro não dizer")]
SCHOOLYEARS = [(y, f"{y}.º ano") for y in range(7, 13)]
USERSTATES = [(1, "Pendente"), (2, "Ativo"), (3, "Inativo"), (4, "Bloqueado")]
ROLES = [(1, "Administrador"), (2, "Manager"), (3, "Utilizador Registado")]
RESOURCESTATES = [(1, "Rascunho"), (2, "Ativo"), (3, "Inativo")]

# (nome, email, password, nascimento, género, ano, estado, perfil)
USERS = [
    ("Administrador", "admin@saudeclara.pt", "Admin123!", "1985-03-12", 4, None, "Ativo", "Administrador"),
    ("Manager ALFAS", "manager@saudeclara.pt", "Manager123!", "1988-07-02", 4, None, "Ativo", "Manager"),
    ("Ana Ribeiro", "ana@saudeclara.pt", "Saude123!", "2010-05-14", 1, 9, "Ativo", "Utilizador Registado"),
    ("Marta Sousa", "marta@saudeclara.pt", "Saude123!", "2009-11-03", 1, 10, "Ativo", "Utilizador Registado"),
    ("Tiago Lopes", "tiago@saudeclara.pt", "Saude123!", "2008-01-27", 2, 11, "Ativo", "Utilizador Registado"),
    ("Rui Faria", "rui@saudeclara.pt", "Saude123!", "2011-09-09", 2, 8, "Pendente", "Utilizador Registado"),
    ("Inês Matos", "ines@saudeclara.pt", "Saude123!", "2007-02-20", 1, 12, "Inativo", "Utilizador Registado"),
    ("Bruno Pinto", "bruno@saudeclara.pt", "Saude123!", "2010-12-01", 2, 9, "Bloqueado", "Utilizador Registado"),
]

# (título, descrição, estado)
RESOURCES = [
    ("Alimentação equilibrada", "Como ler rótulos e montar um prato saudável.", "Ativo"),
    ("Sono e rendimento escolar", "Porque dormir bem ajuda a aprender.", "Ativo"),
    ("Saúde mental: primeiros passos", "Reconhecer sinais de stress e ansiedade.", "Ativo"),
    ("Atividade física no dia a dia", "Pequenos hábitos que fazem diferença.", "Rascunho"),
    ("Redes sociais e bem-estar", "Uso saudável do telemóvel.", "Inativo"),
]

# (utilizador, recurso, concluído?)  — índices por email / título
ENROLLMENTS = [
    ("ana@saudeclara.pt", "Alimentação equilibrada", True),
    ("ana@saudeclara.pt", "Sono e rendimento escolar", False),
    ("marta@saudeclara.pt", "Alimentação equilibrada", True),
    ("marta@saudeclara.pt", "Saúde mental: primeiros passos", True),
    ("tiago@saudeclara.pt", "Sono e rendimento escolar", False),
]

QUESTIONS = {
    "inicial": [
        "Sei distinguir informação de saúde fiável de informação falsa.",
        "Sei onde procurar ajuda quando tenho dúvidas sobre a minha saúde.",
        "Consigo explicar a importância de uma alimentação equilibrada.",
    ],
    "final": [
        "Sei distinguir informação de saúde fiável de informação falsa.",
        "Sei onde procurar ajuda quando tenho dúvidas sobre a minha saúde.",
        "Consigo explicar a importância de uma alimentação equilibrada.",
    ],
}

# respostas (1-5) por utilizador: inicial e final
ANSWERS = {
    "ana@saudeclara.pt": {"inicial": [2, 3, 2], "final": [4, 4, 4]},
    "marta@saudeclara.pt": {"inicial": [3, 2, 3], "final": [4, 5, 4]},
}


def seed(conn):
    cur = conn.cursor()
    cur.executemany("INSERT INTO genders VALUES (?, ?)", GENDERS)
    cur.executemany("INSERT INTO schoolyears VALUES (?, ?)", SCHOOLYEARS)
    cur.executemany("INSERT INTO userstates VALUES (?, ?)", USERSTATES)
    cur.executemany("INSERT INTO roles VALUES (?, ?)", ROLES)
    cur.executemany("INSERT INTO resourcestates VALUES (?, ?)", RESOURCESTATES)

    state_id = {nome: i for i, nome in USERSTATES}
    role_id = {nome: i for i, nome in ROLES}
    rstate_id = {nome: i for i, nome in RESOURCESTATES}

    uid = {}
    for nome, email, pw, nasc, g, ano, estado, perfil in USERS:
        cur.execute(
            "INSERT INTO users (name, email, password_hash, birth_date, gender_id, schoolyear_id, userstate_id)"
            " VALUES (?, ?, ?, ?, ?, ?, ?)",
            (nome, email, generate_password_hash(pw), nasc, g, ano, state_id[estado]),
        )
        uid[email] = cur.lastrowid
        cur.execute("INSERT INTO role_user VALUES (?, ?)", (uid[email], role_id[perfil]))

    rid = {}
    for titulo, desc, estado in RESOURCES:
        cur.execute(
            "INSERT INTO resources (title, description, resourcestate_id) VALUES (?, ?, ?)",
            (titulo, desc, rstate_id[estado]),
        )
        rid[titulo] = cur.lastrowid
    for email, titulo, done in ENROLLMENTS:
        cur.execute(
            "INSERT INTO resource_user (user_id, resource_id, completed_at) VALUES (?, ?, ?)",
            (uid[email], rid[titulo], "2026-12-01 10:00:00" if done else None),
        )

    qid = {}
    for kind, textos in QUESTIONS.items():
        cur.execute("INSERT INTO questionnaires (title, kind) VALUES (?, ?)",
                    (f"Questionário {kind}", kind))
        qn = cur.lastrowid
        qid[kind] = []
        for t in textos:
            cur.execute("INSERT INTO questions (questionnaire_id, text) VALUES (?, ?)", (qn, t))
            qid[kind].append(cur.lastrowid)
    for email, por_tipo in ANSWERS.items():
        for kind, valores in por_tipo.items():
            for q, v in zip(qid[kind], valores):
                cur.execute("INSERT INTO answers VALUES (?, ?, ?)", (uid[email], q, v))
    conn.commit()

