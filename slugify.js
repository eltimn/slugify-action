/**
 * A copy of the function gitlab uses to slugify the commit ref (branch or tag name)
 * to set the CI_COMMIT_REF_SLUG variable used to name resources.
 *
 * From https://gitlab.com/gitlab-org/gitlab-foss/-/blob/master/lib/gitlab/utils.rb
 * A slugified version of the string, suitable for inclusion in URLs and
 * domain names. Rules:
 *
 *   * Lowercased
 *   * Anything not matching [a-z0-9-] is replaced with a -
 *   * Maximum length is 63 bytes
 *   * First/Last Character is not a hyphen
 * def slugify(str)
 *   return str.downcase
 *     .gsub(/[^a-z0-9]/, '-')[0..62]
 *     .gsub(/(\A-+|-+\z)/, '')
 * end
 */
const slugify = branch => {
  // convert all non alphanumeric chars to hyphen
  let ret = branch.toLowerCase().replace(/[^a-z0-9]/g, '-')

  // take first 63 chars
  ret = ret.slice(0, 63)

  while (ret.endsWith('-')) {
    ret = ret.slice(0, ret.length - 1)
  }

  while (ret.startsWith('-')) {
    ret = ret.slice(1, ret.length)
  }

  return ret
}

/**
 * Strip the leading refs/heads/ or refs/tags/ prefix from a Git ref
 * while preserving any slashes in the branch or tag name itself.
 */
export const extractRefName = ref => ref.replace(/^refs\/(heads|tags)\//, '')

export default slugify
