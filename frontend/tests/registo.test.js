import test from 'node:test'
import assert from 'node:assert/strict'
import { calcularIdade, precisaConsentimento, validarRegisto, corpoRegisto } from '../src/utils/registo.js'
import { areas, noticias, agenda } from '../src/pages/Publicas/conteudos.js'
const hoje = '2026-12-15'
const adulto = { nome: ' Sofia Costa ', email: ' SOFIA@X.PT ', password: 'Segura123', confirmacao: 'Segura123', dataNascimento: '2008-12-15', generoId: '1', anoEscolaridadeId: '12', consentimentoParental: false }
test('idade no aniversário e na véspera', () => { assert.equal(calcularIdade('2010-12-15', hoje), 16); assert.equal(calcularIdade('2010-12-16', hoje), 15) })
test('datas inválidas e futuras', () => { for (const data of ['', '2027-01-01', '2010-02-30', '15/12/2010']) assert.equal(calcularIdade(data, hoje), null) })
test('registo válido', () => assert.deepEqual(validarRegisto(adulto, hoje), {}))
test('consentimento entre 13 e 15', () => { const menor = {...adulto, dataNascimento: '2012-01-01'}; assert.ok(validarRegisto(menor, hoje).consentimentoParental); assert.deepEqual(validarRegisto({...menor, consentimentoParental: true}, hoje), {}); assert.equal(precisaConsentimento(16), false); assert.equal(precisaConsentimento(13), true) })
test('idade mínima', () => assert.ok(validarRegisto({...adulto, dataNascimento: '2014-01-01'}, hoje).dataNascimento))
test('campos inválidos', () => { const erros = validarRegisto({...adulto, nome: '', email: 'x', password: 'abc', confirmacao: 'd', anoEscolaridadeId: '', generoId: '99'}, hoje); for (const campo of ['nome','email','password','confirmacao','anoEscolaridadeId','generoId']) assert.ok(erros[campo]) })
test('contrato API: ids numéricos e sem confirmação da password', () => { const corpo = corpoRegisto({...adulto, consentimentoParental: true}, hoje); assert.deepEqual(corpo, {nome:'Sofia Costa',email:'sofia@x.pt',password:'Segura123',dataNascimento:'2008-12-15',generoId:1,anoEscolaridadeId:12,consentimentoParental:false}) })
test('conteúdos públicos têm identificadores únicos e texto', () => { for (const lista of [areas, noticias, agenda]) { assert.ok(lista.length); assert.equal(new Set(lista.map(i => i.id)).size, lista.length); assert.ok(lista.every(i => i.titulo && i.texto)) } })
