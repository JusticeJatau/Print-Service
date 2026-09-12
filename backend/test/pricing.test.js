import test from 'node:test'
import assert from 'node:assert/strict'
import { calculatePrintPrice, getPriceBreakdown } from '../src/utils/calculatePrice.js'
const pricing = { blackAndWhite: { perPage: 10, doubleSidedDiscount: 0.1 }, color: { perPage: 50, doubleSidedDiscount: 0.1 }, discounts: { bulkOrder: { threshold: 50, discount: 0.15 } } }
test('calculates a normal black and white order', () => assert.equal(calculatePrintPrice(10, 2, 'blackAndWhite', false, pricing), 200))
test('applies double-sided and bulk discounts in order', () => { assert.equal(calculatePrintPrice(50, 1, 'blackAndWhite', true, pricing), 383); assert.equal(getPriceBreakdown(50, 1, 'blackAndWhite', true, pricing).total, 383) })
