import test from 'node:test';
import assert from 'node:assert/strict';
import { CalcError, evaluateExpression, formatCalcResult } from './calc.ts';

test('priorités, parenthèses et moins unaire', () => {
  assert.equal(evaluateExpression('2+3*4'), 14);
  assert.equal(evaluateExpression('(2+3)*4'), 20);
  assert.equal(evaluateExpression('-2^2'), -4);
  assert.equal(evaluateExpression('2^3^2'), 512);
  assert.equal(evaluateExpression('24+18−9'), 33);
});

test('virgule décimale, fractions, pourcentage et multiplication implicite', () => {
  assert.equal(evaluateExpression('62,25/2'), 31.125);
  assert.equal(evaluateExpression('3/4'), 0.75);
  assert.equal(evaluateExpression('20%'), 0.2);
  assert.equal(evaluateExpression('2(3+4)'), 14);
});

test('fonctions, factorielle, combinaisons, arrangements', () => {
  assert.equal(evaluateExpression('sqrt(16)'), 4);
  assert.equal(evaluateExpression('5!'), 120);
  assert.equal(evaluateExpression('C(5;2)'), 10);
  assert.equal(evaluateExpression('A(5;2)'), 20);
  assert.ok(Math.abs(evaluateExpression('ln(e)') - 1) < 1e-12);
  assert.equal(evaluateExpression('log2(32)'), 5);
  assert.equal(evaluateExpression('ans*2', 21), 42);
});

test('erreurs : division par zéro, syntaxe, caractères interdits', () => {
  assert.throws(() => evaluateExpression('1/0'), CalcError);
  assert.throws(() => evaluateExpression('2+'), CalcError);
  assert.throws(() => evaluateExpression('2+*3'), CalcError);
  assert.throws(() => evaluateExpression('process.exit()'), CalcError);
  assert.throws(() => evaluateExpression(''), CalcError);
});

test('formatCalcResult : séparateur français', () => {
  assert.equal(formatCalcResult(0.75), '0,75');
  assert.equal(formatCalcResult(33), '33');
  assert.equal(formatCalcResult(1 / 3), '0,3333333333');
});
