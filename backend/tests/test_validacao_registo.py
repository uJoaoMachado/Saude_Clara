from datetime import date

from validation import idade, validar_data_nascimento, validar_password


def test_idade_limite_aniversario():
    hoje = date(2026, 12, 15)
    assert idade(date(2010, 12, 15), hoje) == 16
    assert idade(date(2010, 12, 16), hoje) == 15
    assert idade(date(2013, 12, 15), hoje) == 13


def test_password_regras():
    assert validar_password('Segura123') is None
    assert validar_password('abcdefgh') is not None
    assert validar_password('12345678') is not None
    assert validar_password('abc123') is not None

def test_data_exige_formato_do_formulario():
    for valor in ("20080410", "2008-W15-4", "2023-02-29"):
        assert validar_data_nascimento(valor)[1]
    assert validar_data_nascimento("2008-04-10") == (date(2008, 4, 10), None)
