import { loadMoreData } from "./utils";

test("loading more posts preserves existing posts and assigns unique IDs", () => {
  const existingPosts = [
    { id: 2, author: "a", text: "first", when: new Date(), likeCount: 0 },
    { id: 9, author: "b", text: "second", when: new Date(), likeCount: 0 },
  ];
  localStorage.setItem("posts", JSON.stringify(existingPosts));

  const posts = loadMoreData();

  expect(posts.map((post) => post.id)).toEqual([2, 9, 10, 11, 12]);
  expect(JSON.parse(localStorage.getItem("posts") ?? "[]")).toHaveLength(5);
});
