import type { Access, Where } from "payload";

const adminRoles = new Set(["super-admin", "editor", "moderator"]);

export const isAdminUser = (user: unknown) => {
  if (!user || typeof user !== "object" || !("role" in user)) {
    return false;
  }

  const { role } = user as { role?: string };

  return Boolean(role && adminRoles.has(role));
};

export const adminsOnly: Access = ({ req: { user } }) => isAdminUser(user);

export const publicArtworkRead: Access = ({ req: { user } }) => {
  if (isAdminUser(user)) {
    return true;
  }

  const where: Where = {
    and: [
      {
        approvalStatus: {
          equals: "approved",
        },
      },
      {
        publicationStatus: {
          equals: "published",
        },
      },
    ],
  };

  return where;
};
