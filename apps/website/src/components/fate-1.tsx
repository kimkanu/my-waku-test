"use client";

import { useRequest, useView, view } from "react-fate";
import type { Users } from "../server/views";

export const UserView = view<Users>()({
  id: true,
  username: true,
  displayName: true,
});

export const Fate1 = () => {
  const { viewer } = useRequest({ viewer: { view: UserView } });
  const user = useView(UserView, viewer);

  if (!user) {
    return <p>No viewer.</p>;
  }

  return (
    <p>
      Signed in as {user.displayName} (@{user.username})
    </p>
  );
};
