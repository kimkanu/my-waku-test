import { dataView, type Entity } from "@nkzw/fate/server";
import type { UserRow, PostRow } from "../db/schema";

export const userDataView = dataView<UserRow>("users")({
  id: true,
  username: true,
  displayName: true,
  bio: true,
  avatarUrl: true,
});

export type users = Entity<typeof userDataView, "users">;

export const postDataView = dataView<PostRow>("posts")({
  id: true,
  author: userDataView,
  content: true,
});

export type posts = Entity<typeof postDataView, "posts">;

export const Root = {
  viewer: userDataView,
};
