import assert from 'node:assert/strict'
import { test } from 'node:test'
import slugify, { extractRefName } from './slugify.js'

test('branch with underscores', () => {
  assert.equal(slugify('branch_with_underscores'), 'branch-with-underscores')
})

test('branch with periods', () => {
  assert.equal(slugify('branch_with_periods'), 'branch-with-periods')
})

test('branch with non-letter at beginning', () => {
  assert.equal(slugify('_branch'), 'branch')
})

test('branch with non-letter at end', () => {
  assert.equal(slugify('branch_'), 'branch')
})

test('branch with capital letter', () => {
  assert.equal(slugify('Branch'), 'branch')
})

test('branch longer than 63 characters', () => {
  assert.equal(
    slugify('branch-with-name-longer-than-63-characters-xxxxxxxxxx-xxxxxxxxxx-xxxxxxxxxx'),
    'branch-with-name-longer-than-63-characters-xxxxxxxxxx-xxxxxxxxx',
  )
})

test('branch longer than 63 characters that ends with hyphen', () => {
  assert.equal(
    slugify('branch-with-name-longer-than-63-characters-xxxxxxxxxx-xxxxxxxxx-xxxxxxxxxx'),
    'branch-with-name-longer-than-63-characters-xxxxxxxxxx-xxxxxxxxx',
  )
})

test('branch with slashes', () => {
  assert.equal(slugify('feat/JIRA-123'), 'feat-jira-123')
})

test('extractRefName strips refs/heads/ prefix and keeps slashes', () => {
  assert.equal(extractRefName('refs/heads/main'), 'main')
  assert.equal(extractRefName('refs/heads/feat/JIRA-123'), 'feat/JIRA-123')
  assert.equal(extractRefName('refs/heads/releases/v2/hotfix-1'), 'releases/v2/hotfix-1')
  assert.equal(slugify(extractRefName('refs/heads/feat/JIRA-123')), 'feat-jira-123')
})

test('extractRefName strips refs/tags/ prefix and keeps slashes', () => {
  assert.equal(extractRefName('refs/tags/v1.0.0'), 'v1.0.0')
  assert.equal(extractRefName('refs/tags/release/1.0.0'), 'release/1.0.0')
  assert.equal(slugify(extractRefName('refs/tags/release/1.0.0')), 'release-1-0-0')
})

test('extractRefName only strips a leading refs/heads/ or refs/tags/ prefix', () => {
  assert.equal(extractRefName('refs/heads/refs/tags/foo'), 'refs/tags/foo')
  assert.equal(extractRefName('feat/JIRA-123'), 'feat/JIRA-123')
})
