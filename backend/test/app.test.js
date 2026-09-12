import test from 'node:test'
import assert from 'node:assert/strict'
import request from 'supertest'
import app from '../src/app.js'

test('health endpoint responds', async () => {
  const response = await request(app).get('/health')
  assert.equal(response.status, 200)
  assert.equal(response.body.success, true)
})

test('admin endpoints reject unauthenticated requests', async () => {
  assert.equal((await request(app).get('/api/admin/orders')).status, 401)
  assert.equal((await request(app).put('/api/pricing').send({})).status, 401)
})

test('unknown endpoint returns a JSON 404', async () => {
  const response = await request(app).get('/not-a-route')
  assert.equal(response.status, 404)
  assert.equal(response.body.success, false)
})
