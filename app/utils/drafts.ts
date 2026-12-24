import type { CollectionQueryBuilder } from '@nuxt/content'

// Leave out `published: false` posts, keeping posts that have no `published` field.
// This has to happen in the query: the returned rows show a missing field as false too.
export function withoutDrafts<T>(query: CollectionQueryBuilder<T>) {
  return query.orWhere((group) => group.where('published', 'IS NULL').where('published', '<>', false))
}
