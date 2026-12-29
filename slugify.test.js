import slugify, { parseRef } from './slugify.js'

test('branch with underscores', () => {
  expect(slugify('branch_with_underscores')).toBe('branch-with-underscores')
})

test('branch with periods', () => {
  expect(slugify('branch_with_periods')).toBe('branch-with-periods')
})

test('branch with non-letter at beginning', () => {
  expect(slugify('_branch')).toBe('branch')
})

test('branch with non-letter at end', () => {
  expect(slugify('branch_')).toBe('branch')
})

test('branch with capital letter', () => {
  expect(slugify('Branch')).toBe('branch')
})

test('branch with slash', () => {
  expect(slugify('feat/JIRA-123')).toBe('feat-jira-123')
})

test('branch longer than 63 characters', () => {
  expect(slugify('branch-with-name-longer-than-63-characters-xxxxxxxxxx-xxxxxxxxxx-xxxxxxxxxx'))
    .toBe('branch-with-name-longer-than-63-characters-xxxxxxxxxx-xxxxxxxxx')
})

test('branch longer than 63 characters that ends with hyphen', () => {
  expect(slugify('branch-with-name-longer-than-63-characters-xxxxxxxxxx-xxxxxxxxx-xxxxxxxxxx'))
    .toBe('branch-with-name-longer-than-63-characters-xxxxxxxxxx-xxxxxxxxx')
})

test('parseRef strips refs/heads/ prefix while preserving slashes in branch names', () => {
  expect(parseRef('refs/heads/main')).toBe('main')
  expect(parseRef('refs/heads/feat/JIRA-123')).toBe('feat/JIRA-123')
  expect(parseRef('refs/heads/team/feat/JIRA-123')).toBe('team/feat/JIRA-123')
  expect(slugify(parseRef('refs/heads/feat/JIRA-123'))).toBe('feat-jira-123')
})

test('parseRef strips refs/tags/ prefix while preserving slashes in tag names', () => {
  expect(parseRef('refs/tags/v1.2.3')).toBe('v1.2.3')
  expect(parseRef('refs/tags/release/v1.2.3')).toBe('release/v1.2.3')
  expect(slugify(parseRef('refs/tags/release/v1.2.3'))).toBe('release-v1-2-3')
})

test('parseRef leaves bare branch names intact and only strips leading ref prefix', () => {
  expect(parseRef('feat/JIRA-123')).toBe('feat/JIRA-123')
  expect(parseRef('refs/heads/refs/heads/nested')).toBe('refs/heads/nested')
})
