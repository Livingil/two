import { posts } from "./db.js";

interface Post {
  id: string;
  title: string;
  body: string;
}

type ById = Record<string, Post>;
type AllId = string[];
type Result = { byId: ById; allIds: AllId };

const normalizeData = (unnormalizedData: Post[]): Result => {
  let initialValue: Result = {
    byId: {},
    allIds: [],
  };

  return unnormalizedData.reduce((acc, post) => {
    acc.byId[post.id] = post;
    acc.allIds.push(post.id);
    return acc;
  }, initialValue);
};

console.log(normalizeData(posts), "123");
/**
 * {
 *    byId: {
 *      62e69d5a5458aac0ed320b35: { id: '...', title: '...', body: '...' },
 *      62e69d5a5458aac0ed320b1c: { id: '...', title: '...', body: '...' },
 *      ...
 *    },
 *    allIds: ['62e69d5a5458aac0ed320b35', '62e69d5a5458aac0ed320b1c', ...]
 * }
 */
